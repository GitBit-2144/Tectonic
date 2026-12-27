use tectonic_core::{self, CompileResult, NativeEngineInfo};

#[tauri::command]
fn get_workspace_dir() -> String {
    tectonic_core::default_workspace_dir().display().to_string()
}

#[tauri::command]
fn save_workspace_json(payload: String) -> Result<(), String> {
    tectonic_core::save_workspace_json(&tectonic_core::default_workspace_dir(), &payload)
}

#[tauri::command]
fn load_workspace_json() -> Result<Option<String>, String> {
    tectonic_core::load_workspace_json(&tectonic_core::default_workspace_dir())
}

#[tauri::command]
fn save_project_file(project_id: String, rel_path: String, content: String) -> Result<String, String> {
    let p = tectonic_core::save_project_file(
        &tectonic_core::default_workspace_dir(),
        &project_id,
        &rel_path,
        &content,
    )?;
    Ok(p.display().to_string())
}

#[tauri::command]
fn detect_tex_engines() -> Vec<NativeEngineInfo> {
    tectonic_core::detect_tex_engines()
}

#[tauri::command]
fn compile_project_tex(project_id: String, main_file: String, engine: String) -> CompileResult {
    tectonic_core::compile_project_tex(
        &tectonic_core::default_workspace_dir(),
        &project_id,
        &main_file,
        &engine,
    )
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_workspace_dir,
            save_workspace_json,
            load_workspace_json,
            save_project_file,
            detect_tex_engines,
            compile_project_tex,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Tectonic");
}
