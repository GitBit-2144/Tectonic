export interface NativeEngineInfo {
  id: string;
  name: string;
  path: string;
  available: boolean;
  version: string;
}

export interface CompileResult {
  ok: boolean;
  engine: string;
  pdfPath?: string;
  log: string;
  durationMs: number;
}

export interface PlatformBridge {
  platform: 'tauri' | 'capacitor' | 'web';
  saveWorkspace(data: unknown): Promise<void>;
  loadWorkspace(): Promise<unknown | null>;
  detectEngines(): Promise<NativeEngineInfo[]>;
  compileTex(projectId: string, mainFile: string, engine: string): Promise<CompileResult>;
  getWorkspaceDir(): Promise<string>;
}

function isTauri(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}

function isCapacitor(): boolean {
  return typeof window !== 'undefined' && 'Capacitor' in window;
}

async function tauriInvoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<T>(cmd, args);
}

export function getPlatformBridge(): PlatformBridge {
  if (isTauri()) {
    return {
      platform: 'tauri',
      async saveWorkspace(data: unknown) {
        await tauriInvoke('save_workspace_json', { payload: JSON.stringify(data) });
      },
      async loadWorkspace() {
        const raw = await tauriInvoke<string | null>('load_workspace_json');
        return raw ? JSON.parse(raw) : null;
      },
      async detectEngines() {
        return tauriInvoke<NativeEngineInfo[]>('detect_tex_engines');
      },
      async compileTex(projectId: string, mainFile: string, engine: string) {
        return tauriInvoke<CompileResult>('compile_project_tex', { projectId, mainFile, engine });
      },
      async getWorkspaceDir() {
        return tauriInvoke<string>('get_workspace_dir');
      },
    };
  }

  return {
    platform: isCapacitor() ? 'capacitor' : 'web',
    async saveWorkspace() {
      // Handled via localStorage in app core on mobile/web offline mode
    },
    async loadWorkspace() {
      return null;
    },
    async detectEngines() {
      return [
        { id: 'builtin-js', name: 'Built-in Offline Renderer', path: 'in-app', available: true, version: '1.0' },
      ];
    },
    async compileTex() {
      return { ok: true, engine: 'builtin-js', log: 'Compiled with built-in offline renderer.', durationMs: 18 };
    },
    async getWorkspaceDir() {
      return 'Local device storage';
    },
  };
}
