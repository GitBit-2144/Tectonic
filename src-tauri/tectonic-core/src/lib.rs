use serde::{Deserialize, Serialize};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::time::Instant;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct NativeEngineInfo {
    pub id: String,
    pub name: String,
    pub path: String,
    pub available: bool,
    pub version: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CompileResult {
    pub ok: bool,
    pub engine: String,
    #[serde(rename = "pdfPath")]
    pub pdf_path: Option<String>,
    pub log: String,
    #[serde(rename = "durationMs")]
    pub duration_ms: u64,
}

/// Returns the default local Tectonic workspace folder inside the user's Documents/home dir.
pub fn default_workspace_dir() -> PathBuf {
    let base = std::env::var_os("HOME")
        .or_else(|| std::env::var_os("USERPROFILE"))
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("."));
    base.join("Documents").join("Tectonic")
}

/// Ensures the workspace directory exists and writes workspace JSON atomically.
pub fn save_workspace_json(workspace_dir: &Path, payload: &str) -> Result<(), String> {
    fs::create_dir_all(workspace_dir).map_err(|e| format!("create_dir failed: {e}"))?;
    let target = workspace_dir.join("workspace.json");
    let tmp = workspace_dir.join("workspace.json.tmp");
    fs::write(&tmp, payload.as_bytes()).map_err(|e| format!("write tmp failed: {e}"))?;
    fs::rename(&tmp, &target).map_err(|e| format!("rename failed: {e}"))?;
    Ok(())
}

/// Reads the persisted workspace JSON if present.
pub fn load_workspace_json(workspace_dir: &Path) -> Result<Option<String>, String> {
    let target = workspace_dir.join("workspace.json");
    if !target.exists() {
        return Ok(None);
    }
    let text = fs::read_to_string(&target).map_err(|e| format!("read failed: {e}"))?;
    Ok(Some(text))
}

/// Detects locally installed TeX binaries safely without touching the network.
pub fn detect_tex_engines() -> Vec<NativeEngineInfo> {
    let candidates = [
        ("tectonic", "Tectonic CLI", "tectonic"),
        ("pdflatex", "pdfLaTeX (TeX Live / MiKTeX)", "pdflatex"),
        ("xelatex", "XeLaTeX", "xelatex"),
        ("lualatex", "LuaLaTeX", "lualatex"),
        ("latexmk", "Latexmk", "latexmk"),
    ];

    let mut out = vec![NativeEngineInfo {
        id: "builtin-js".into(),
        name: "Built-in Offline Renderer".into(),
        path: "in-app".into(),
        available: true,
        version: "1.0".into(),
    }];

    for (id, label, bin) in candidates {
        match probe_binary(bin) {
            Some((path, version)) => out.push(NativeEngineInfo {
                id: id.into(),
                name: label.into(),
                path,
                available: true,
                version,
            }),
            None => out.push(NativeEngineInfo {
                id: id.into(),
                name: label.into(),
                path: String::new(),
                available: false,
                version: String::new(),
            }),
        }
    }
    out
}

fn probe_binary(bin: &str) -> Option<(String, String)> {
    let output = Command::new(bin).arg("--version").output().ok()?;
    if !output.status.success() {
        return None;
    }
    let first_line = String::from_utf8_lossy(&output.stdout)
        .lines()
        .next()
        .unwrap_or("detected")
        .trim()
        .to_string();
    Some((bin.to_string(), first_line))
}

/// Writes a project's `.tex`/`.bib` file safely under `<workspace>/projects/<id>/<rel_path>`.
/// Prevents path traversal outside the project folder.
pub fn save_project_file(
    workspace_dir: &Path,
    project_id: &str,
    rel_path: &str,
    content: &str,
) -> Result<PathBuf, String> {
    if project_id.contains("..") || project_id.contains('/') || project_id.contains('\\') {
        return Err("Invalid project ID".into());
    }
    if rel_path.contains("..") {
        return Err("Path traversal is not allowed".into());
    }
    let dest = workspace_dir
        .join("projects")
        .join(project_id)
        .join(rel_path);
    if let Some(parent) = dest.parent() {
        fs::create_dir_all(parent).map_err(|e| format!("create parent failed: {e}"))?;
    }
    fs::write(&dest, content.as_bytes()).map_err(|e| format!("write file failed: {e}"))?;
    Ok(dest)
}

/// Compiles a project `.tex` file using the requested local TeX engine CLI.
pub fn compile_project_tex(
    workspace_dir: &Path,
    project_id: &str,
    main_file: &str,
    engine: &str,
) -> CompileResult {
    let started = Instant::now();
    let proj_dir = workspace_dir.join("projects").join(project_id);
    let tex_path = proj_dir.join(main_file);

    if !tex_path.exists() {
        return CompileResult {
            ok: false,
            engine: engine.into(),
            pdf_path: None,
            log: format!("Source file not found: {}", tex_path.display()),
            duration_ms: started.elapsed().as_millis() as u64,
        };
    }

    let engine_lower = engine.to_lowercase();
    let cmd_res = if engine_lower.contains("tectonic") {
        Command::new("tectonic")
            .arg("--keep-logs")
            .arg("--outdir")
            .arg(&proj_dir)
            .arg(&tex_path)
            .output()
    } else if engine_lower.contains("xelatex") {
        Command::new("xelatex")
            .arg("-interaction=nonstopmode")
            .arg("-output-directory")
            .arg(&proj_dir)
            .arg(&tex_path)
            .output()
    } else if engine_lower.contains("lualatex") {
        Command::new("lualatex")
            .arg("-interaction=nonstopmode")
            .arg("-output-directory")
            .arg(&proj_dir)
            .arg(&tex_path)
            .output()
    } else {
        Command::new("pdflatex")
            .arg("-interaction=nonstopmode")
            .arg("-output-directory")
            .arg(&proj_dir)
            .arg(&tex_path)
            .output()
    };

    let duration_ms = started.elapsed().as_millis() as u64;
    match cmd_res {
        Ok(out) => {
            let log = format!(
                "{}\n{}",
                String::from_utf8_lossy(&out.stdout),
                String::from_utf8_lossy(&out.stderr)
            )
            .trim()
            .to_string();
            let pdf_candidate = tex_path.with_extension("pdf");
            let pdf_path = if pdf_candidate.exists() {
                Some(pdf_candidate.display().to_string())
            } else {
                None
            };
            CompileResult {
                ok: out.status.success(),
                engine: engine.into(),
                pdf_path,
                log,
                duration_ms,
            }
        }
        Err(e) => CompileResult {
            ok: false,
            engine: engine.into(),
            pdf_path: None,
            log: format!("Engine '{engine}' not available on PATH: {e}. Using built-in offline renderer instead."),
            duration_ms,
        },
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn temp_ws(label: &str) -> PathBuf {
        let nanos = SystemTime::now().duration_since(UNIX_EPOCH).unwrap().as_nanos();
        std::env::temp_dir().join(format!("tectonic_test_{label}_{nanos}"))
    }

    #[test]
    fn workspace_roundtrip_atomic() {
        let ws = temp_ws("ws");
        save_workspace_json(&ws, r#"{"projects":[{"id":"p1"}]}"#).unwrap();
        let loaded = load_workspace_json(&ws).unwrap().expect("workspace exists");
        assert!(loaded.contains("\"p1\""));
        let _ = fs::remove_dir_all(&ws);
    }

    #[test]
    fn save_project_file_blocks_traversal() {
        let ws = temp_ws("trav");
        assert!(save_project_file(&ws, "../bad", "main.tex", "x").is_err());
        assert!(save_project_file(&ws, "ok", "../../escape.tex", "x").is_err());
        let saved = save_project_file(&ws, "proj1", "sections/intro.tex", "\\section{Intro}").unwrap();
        assert!(saved.exists());
        let _ = fs::remove_dir_all(&ws);
    }

    #[test]
    fn detect_engines_includes_builtin() {
        let engines = detect_tex_engines();
        assert!(!engines.is_empty());
        assert_eq!(engines[0].id, "builtin-js");
        assert!(engines[0].available);
    }

    #[test]
    fn compile_missing_file_reports_error() {
        let ws = temp_ws("miss");
        let res = compile_project_tex(&ws, "proj-none", "main.tex", "tectonic");
        assert!(!res.ok);
        assert!(res.log.contains("not found"));
    }
}
