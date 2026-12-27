// @ts-nocheck
import { getPlatformBridge, type NativeEngineInfo } from '../core/bridge';

export function bootTectonic() {
  const bridge = getPlatformBridge();
  (window as any).__tectonicPlatform = bridge.platform;

    'use strict';

    /* =====================================================================
       1. ICONS (Earthly minimal inline SVGs)
       ===================================================================== */
    const ICONS = {
      // Custom Tectonic strata brand mark
      brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M3 16l9 4 9-4"/><path d="M3 12l9 4 9-4"/><path d="M12 4l9 4-9 4-9-4 9-4z"/></svg>',
      home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      grad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
      code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
      fileTex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 17H8"/><path d="M16 13h-2"/></svg>',
      image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
      book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
      search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
      list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
      grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
      history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',
      settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
      pkg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
      play: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
      plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
      download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
      upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
      star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      starFill: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
      template: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
      check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12"/></svg>',
      alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
      xCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>',
      chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="m15 18-6-6 6-6"/></svg>',
      chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="m6 9 6 6 6-6"/></svg>',
      up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="m18 15-6-6-6 6"/></svg>',
      down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="m6 9 6 6 6-6"/></svg>',
      maximize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
      minimize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>',
      command: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/></svg>',
      table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>',
      sigma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M18 7V4H6l6 8-6 8h12v-3"/></svg>',
      git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>',
      copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
      outline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M3 6h18"/><path d="M7 12h14"/><path d="M11 18h10"/></svg>',
      offline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      sidebar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>',
      sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-14.07 7.07-1.41 1.41m14.14-14.14-1.41 1.41"/></svg>',
      moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
      eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
      arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
      quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
    };

    /* =====================================================================
       2. EARTHLY INLINE SVG DIAGRAMS (100% offline data URIs)
       ===================================================================== */
    const svgToDataUrl = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

    const ARCH_SVG = svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 198" width="560" height="198">
      <rect width="560" height="198" fill="#FAF6EE" rx="8" stroke="#E3D8C5"/>
      <defs>
        <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#5C5042"/>
        </marker>
      </defs>
      <rect x="24" y="64" width="104" height="70" rx="6" fill="#E0EAE0" stroke="#3A5A42" stroke-width="1.8"/>
      <text x="76" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#233829">Input</text>
      <text x="76" y="113" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#3A5A42">Embeddings</text>
      <line x1="128" y1="99" x2="162" y2="99" stroke="#5C5042" stroke-width="1.6" marker-end="url(#ar)"/>
      <rect x="166" y="42" width="118" height="114" rx="6" fill="#F2DFD5" stroke="#B46042" stroke-width="1.8"/>
      <text x="225" y="75" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#6E3522">Multi-Head</text>
      <text x="225" y="93" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#6E3522">Attention</text>
      <rect x="184" y="107" width="82" height="30" rx="4" fill="#FAF0E9" stroke="#D18E73"/>
      <text x="225" y="126" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#8C4830">Q, K, V</text>
      <line x1="284" y1="99" x2="318" y2="99" stroke="#5C5042" stroke-width="1.6" marker-end="url(#ar)"/>
      <rect x="322" y="64" width="102" height="70" rx="6" fill="#F5EAD2" stroke="#9F7021" stroke-width="1.8"/>
      <text x="373" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#5E4110">Feed-Forward</text>
      <text x="373" y="113" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#8A611C">MLP + Norm</text>
      <line x1="424" y1="99" x2="454" y2="99" stroke="#5C5042" stroke-width="1.6" marker-end="url(#ar)"/>
      <rect x="458" y="64" width="78" height="70" rx="6" fill="#E8DFCE" stroke="#6C5F50" stroke-width="1.8"/>
      <text x="497" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#2A231C">Output</text>
      <text x="497" y="113" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#5C5042">Logits</text>
      <path d="M 146 99 C 146 18, 302 18, 302 99" fill="none" stroke="#6C5F50" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#ar)"/>
      <text x="225" y="29" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#5C5042">Residual skip path</text>
      <text x="280" y="182" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#6C5F50">Encoder Block (stacked N = 12 layers)</text>
    </svg>`);

    const SCALING_SVG = svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 198" width="520" height="198">
      <rect width="520" height="198" fill="#FAF6EE" rx="8" stroke="#E3D8C5"/>
      <line x1="60" y1="24" x2="60" y2="160" stroke="#5C5042" stroke-width="1.5"/>
      <line x1="60" y1="160" x2="480" y2="160" stroke="#5C5042" stroke-width="1.5"/>
      <line x1="60" y1="62" x2="480" y2="62" stroke="#E3D8C5" stroke-dasharray="3 3"/>
      <line x1="60" y1="100" x2="480" y2="100" stroke="#E3D8C5" stroke-dasharray="3 3"/>
      <line x1="60" y1="136" x2="480" y2="136" stroke="#E3D8C5" stroke-dasharray="3 3"/>
      <path d="M 75 40 Q 170 88, 270 115 T 465 142" fill="none" stroke="#3A5A42" stroke-width="2.6"/>
      <path d="M 75 56 Q 170 110, 270 130 T 465 149" fill="none" stroke="#B46042" stroke-width="2.2" stroke-dasharray="6 3"/>
      <circle cx="130" cy="66" r="3.5" fill="#3A5A42"/>
      <circle cx="220" cy="102" r="3.5" fill="#3A5A42"/>
      <circle cx="320" cy="125" r="3.5" fill="#3A5A42"/>
      <circle cx="430" cy="139" r="3.5" fill="#3A5A42"/>
      <rect x="330" y="28" width="142" height="44" rx="5" fill="#FCF9F3" stroke="#D4C8B3"/>
      <line x1="342" y1="43" x2="366" y2="43" stroke="#3A5A42" stroke-width="2.5"/>
      <text x="373" y="47" font-family="Georgia,serif" font-size="11" fill="#2A231C">Sparse (ours)</text>
      <line x1="342" y1="60" x2="366" y2="60" stroke="#B46042" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="373" y="64" font-family="Georgia,serif" font-size="11" fill="#2A231C">Baseline</text>
      <text x="270" y="184" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#5C5042">Compute Budget (FLOPs, log scale)</text>
      <text x="22" y="94" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#5C5042" transform="rotate(-90 22 94)">Test Loss</text>
    </svg>`);

    const THESIS_SVG = svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 164" width="500" height="164">
      <rect width="500" height="164" fill="#FAF6EE" rx="8" stroke="#E3D8C5"/>
      <rect x="34" y="44" width="90" height="62" rx="6" fill="#E0EAE0" stroke="#3A5A42" stroke-width="1.6"/>
      <text x="79" y="73" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="#233829">Local Node</text>
      <text x="79" y="89" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#3A5A42">CRDT Log</text>
      <rect x="204" y="44" width="92" height="62" rx="6" fill="#F2DFD5" stroke="#B46042" stroke-width="1.6"/>
      <text x="250" y="73" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="#6E3522">Merge Core</text>
      <text x="250" y="89" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#8C4830">Merkle DAG</text>
      <rect x="376" y="44" width="90" height="62" rx="6" fill="#F5EAD2" stroke="#9F7021" stroke-width="1.6"/>
      <text x="421" y="73" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="#5E4110">Peer Disk</text>
      <text x="421" y="89" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#8A611C">Snapshot</text>
      <line x1="124" y1="75" x2="204" y2="75" stroke="#5C5042" stroke-width="1.5"/>
      <line x1="296" y1="75" x2="376" y2="75" stroke="#5C5042" stroke-width="1.5"/>
      <text x="250" y="137" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#5C5042">Offline-First Synchronization Pipeline</text>
    </svg>`);

    /* =====================================================================
       3. TEMPLATES, LESSONS, CHEAT SHEET, PACKAGES & SEED PROJECTS
       ===================================================================== */
    const TEMPLATES = [
      {
        id: 'tpl-ieee',
        name: 'Research Paper (IEEE)',
        category: 'Papers',
        desc: 'Structured academic paper with abstract, equations, figure, table, and bibliography.',
        tags: ['research', 'paper'],
        files: {
          'main.tex': `\\documentclass[conference]{IEEEtran}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{booktabs}

\\title{Efficient Sparse Attention for Long-Context Reasoning}
\\author{A. Sharma, R. Patel}
\\date{December 2026}

\\begin{document}
\\maketitle

\\begin{abstract}
Standard self-attention scales quadratically with sequence length $n$, creating memory bottlenecks on long technical documents. We present a block-sparse formulation that preserves accuracy while cutting peak memory by $3.4\\times$.
\\end{abstract}

\\section{Introduction}
Transformer models have transformed scientific modeling and code synthesis \\cite{vaswani2017}. Computing dense attention across tens of thousands of tokens remains costly on local hardware.

\\section{Method}
Given queries $Q$, keys $K$, and values $V$, the scaled dot-product attention is:

\\begin{equation}
\\label{eq:attn}
\\mathrm{Attention}(Q, K, V) = \\mathrm{softmax}\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V
\\end{equation}

\\begin{figure}[ht]
\\centering
\\includegraphics[width=0.9\\linewidth]{figures/arch.svg}
\\caption{Block-sparse encoder architecture with residual connections.}
\\label{fig:arch}
\\end{figure}

\\section{Results}

\\begin{table}[ht]
\\centering
\\caption{Benchmark on 16k-token scientific corpus.}
\\label{tab:bench}
\\begin{tabular}{lcc}
\\toprule
Model & Perplexity & Peak VRAM \\\\
\\midrule
Dense Baseline & 14.8 & 38.2 GB \\\\
Sliding Window & 15.1 & 12.6 GB \\\\
Sparse (Ours) & 14.6 & 11.2 GB \\\\
\\bottomrule
\\end{tabular}
\\end{table}

\\bibliographystyle{IEEEtran}
\\bibliography{refs}
\\end{document}`,
          'refs.bib': `@article{vaswani2017,\n  author = {Vaswani, Ashish and Shazeer, Noam and Parmar, Niki},\n  title = {Attention Is All You Need},\n  journal = {NeurIPS},\n  year = {2017}\n}`,
        },
        assets: { 'figures/arch.svg': ARCH_SVG },
      },
      {
        id: 'tpl-essay',
        name: 'Simple Article / Essay',
        category: 'Beginner',
        desc: 'Zero-intimidation clean document perfect for writing without knowing LaTeX.',
        tags: ['beginner', 'notes'],
        files: {
          'main.tex': `\\documentclass[11pt]{article}
\\usepackage{amsmath, graphicx}

\\title{My First Tectonic Document}
\\author{Your Name}
\\date{December 2026}

\\begin{document}
\\maketitle

\\section{Getting Started}
Welcome to Tectonic! Write naturally in Write mode — add headings, bullet lists, tables, and math without memorizing a single backslash.

\\begin{itemize}
\\item Click any text card to edit directly.
\\item Switch to Learn mode to see the LaTeX written behind the scenes.
\\item Switch to Code mode whenever you want full manual control.
\\end{itemize}

\\section{Adding a Quick Formula}
Here is Einstein's famous relation written using the visual equation builder:

\\begin{equation}
E = mc^2
\\end{equation}

\\end{document}`,
          'refs.bib': '',
        },
        assets: {},
      },
      {
        id: 'tpl-thesis',
        name: 'Thesis / Dissertation',
        category: 'Thesis',
        desc: 'Multi-file dissertation skeleton with table of contents, definitions, theorems, and proofs.',
        tags: ['thesis', 'academic'],
        files: {
          'main.tex': `\\documentclass[12pt]{report}
\\usepackage{amsmath, amssymb, graphicx}

\\title{Conflict-Free Editing in Local-First Systems}
\\author{Priya Nair}
\\date{Spring 2027}

\\begin{document}
\\maketitle
\\tableofcontents

\\chapter{Introduction}
Modern collaborative tools depend heavily on remote servers. This thesis explores offline-first architectures where writers keep plain files on disk.

\\input{sections/theory.tex}

\\chapter{Conclusion}
Plain-file storage paired with causal merge logs delivers reliability on air-gapped networks \\cite{shapiro2011}.

\\bibliography{refs}
\\end{document}`,
          'sections/theory.tex': `\\chapter{Theoretical Foundations}

\\begin{definition}
A state-based CRDT forms a join-semilattice $(S, \\sqcup)$ whose merge operator is commutative, associative, and idempotent.
\\end{definition}

\\begin{theorem}
Every pair of replicas observing the same causal history converges identically: $s_1 \\sqcup s_2 = s_2 \\sqcup s_1$.
\\end{theorem}

\\begin{proof}
Immediate from commutativity and idempotence of the least upper bound $\\sqcup$.
\\end{proof}`,
          'refs.bib': `@article{shapiro2011,\n  author = {Shapiro, Marc and Preguica, Nuno and Baquero, Carlos},\n  title = {Conflict-Free Replicated Data Types},\n  journal = {SSS},\n  year = {2011}\n}`,
        },
        assets: { 'figures/pipeline.svg': THESIS_SVG },
      },
      {
        id: 'tpl-beamer',
        name: 'Presentation Slides (Beamer)',
        category: 'Slides',
        desc: 'Clean 16:9 lecture and talk slides rendered live in earthly forest tones.',
        tags: ['slides', 'presentation'],
        files: {
          'main.tex': `\\documentclass{beamer}
\\title{Eigenvalues and Spectral Decomposition}
\\author{Dr. M. Verma}
\\date{Lecture 07}

\\begin{document}

\\begin{frame}{Eigenvalues and Spectral Decomposition}
Course: Linear Algebra II — Symmetric matrices, diagonalization, and PCA.

\\begin{itemize}
\\item Intuition behind invariant directions
\\item Computing eigenvalues via $\\det(A - \\lambda I) = 0$
\\item Real-world applications in compression
\\end{itemize}
\\end{frame}

\\begin{frame}{The Core Eigenvalue Equation}
For a square matrix $A \\in \\mathbb{R}^{n \\times n}$ and nonzero vector $v$:

\\begin{equation}
A v = \\lambda v
\\end{equation}

\\begin{enumerate}
\\item $\\lambda$ is the eigenvalue (scaling factor).
\\item $v$ is the eigenvector (preserved direction).
\\item Symmetric matrices always have real eigenvalues.
\\end{enumerate}
\\end{frame}

\\end{document}`,
          'refs.bib': '',
        },
        assets: {},
      },
      {
        id: 'tpl-cv',
        name: 'Clean Resume / CV',
        category: 'Resumes',
        desc: 'Crisp single-page engineering or academic CV ready to print as PDF.',
        tags: ['resume', 'career'],
        files: {
          'main.tex': `\\documentclass[11pt]{article}
\\usepackage{hyperref}

\\title{Ananya Rao}
\\author{Systems Engineer | Bengaluru, India | ananya@example.org}
\\date{github.com/ananyarao}

\\begin{document}
\\maketitle

\\section{Summary}
Software engineer focused on developer tooling, compilers, and offline-first desktop applications in Rust and TypeScript.

\\section{Experience}
\\textbf{Senior Software Engineer — Atlas Labs} (2024 -- Present)

\\begin{itemize}
\\item Built a local-first document compiler cutting build times by 62\\%.
\\item Designed incremental caching and bidirectional SyncTeX indexing.
\\end{itemize}

\\section{Education}
B.Tech in Computer Science — IIIT Hyderabad (2017 -- 2021)

\\section{Skills}
Rust, TypeScript, C++, Python, React, LaTeX, SQLite, Linux, Git.
\\end{document}`,
          'refs.bib': '',
        },
        assets: {},
      },
      {
        id: 'tpl-notes',
        name: 'Math & Physics Study Sheet',
        category: 'Beginner',
        desc: 'Formulas, integrals, and matrices organized clearly for study notes.',
        tags: ['notes', 'study'],
        files: {
          'main.tex': `\\documentclass{article}
\\usepackage{amsmath, amssymb}

\\title{Quantum Mechanics — Quick Reference}
\\author{Study Notes}
\\date{Semester IV}

\\begin{document}
\\maketitle

\\section{Schrodinger Equation}
Time-dependent evolution of a quantum state $\\psi(x,t)$:

\\begin{equation}
i \\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H} \\psi = \\left(-\\frac{\\hbar^2}{2m} \\nabla^2 + V(x)\\right) \\psi
\\end{equation}

\\section{Pauli Spin Matrices}

\\begin{equation}
\\sigma_x = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}, \\quad \\sigma_y = \\begin{pmatrix} 0 & -i \\\\ i & 0 \\end{pmatrix}
\\end{equation}

\\section{Normalization Condition}

\\begin{equation}
\\int_{-\\infty}^{\\infty} |\\psi(x)|^2 \\, dx = 1
\\end{equation}
\\end{document}`,
          'refs.bib': '',
        },
        assets: {},
      },
    ];

    const LEARN_LESSONS = [
      {
        id: 'lsn-1',
        level: 'Lesson 1 • 2 min',
        title: 'Document Structure & Headings',
        summary: 'Learn how LaTeX builds titles, numbered sections, and chapters automatically.',
        why: 'Instead of manually bolding and numbering headings, you simply declare their role — LaTeX handles typography and Table of Contents numbering for you.',
        tex: `\\title{Field Notes on Soil Moisture}\n\\author{Maya Lin}\n\\date{December 2026}\n\n\\section{Observation}\nMorning dew increased topsoil saturation.\n\n\\subsection{Sensor Readings}\nThree clay beds were sampled.`,
        tips: [
          ['\\title{...}', 'Sets the main document heading shown by \\maketitle.'],
          ['\\section{...}', 'Creates a numbered major heading (1, 2, 3…).'],
          ['\\subsection{...}', 'Creates a nested subheading (1.1, 1.2…).'],
        ],
      },
      {
        id: 'lsn-2',
        level: 'Lesson 2 • 2 min',
        title: 'Bold, Italic & Lists',
        summary: 'Format everyday prose and create clean bullet or numbered lists.',
        why: 'Emphasis commands keep your text semantic and readable even in plain source files.',
        tex: `Write \\textbf{important terms} in bold and \\textit{species names} in italics.\n\n\\begin{itemize}\n\\item First field sample\n\\item Second field sample\n\\end{itemize}\n\n\\begin{enumerate}\n\\item Collect sample\n\\item Record mass\n\\end{enumerate}`,
        tips: [
          ['\\textbf{...}', 'Makes the enclosed words bold.'],
          ['\\textit{...}', 'Makes the enclosed words italic.'],
          ['\\begin{itemize}', 'Starts a bullet list; each line begins with \\item.'],
          ['\\begin{enumerate}', 'Starts an automatically numbered list (1, 2, 3…).'],
        ],
      },
      {
        id: 'lsn-3',
        level: 'Lesson 3 • 3 min',
        title: 'Your First Math Equation',
        summary: 'Typeset fractions, roots, powers, and sums cleanly without clicking through menus.',
        why: 'Math in LaTeX reads like spoken English: "frac a over b", "sqrt x", "sum from i=1 to n".',
        tex: `Inline math sits inside dollar signs: $a^2 + b^2 = c^2$.\n\n\\begin{equation}\nx = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n\\end{equation}\n\n\\begin{equation}\n\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}\n\\end{equation}`,
        tips: [
          ['$...$', 'Wraps a small formula right inside a sentence.'],
          ['\\frac{top}{bottom}', 'Creates a stacked fraction.'],
          ['\\sqrt{x}', 'Draws a square root bar over everything inside braces.'],
          ['x^{2} and x_{i}', 'Caret ^ raises to superscript; underscore _ lowers to subscript.'],
        ],
      },
      {
        id: 'lsn-4',
        level: 'Lesson 4 • 3 min',
        title: 'Tables Made Simple',
        summary: 'Understand how & separates columns and \\\\ starts a new row.',
        why: 'Once you see the grid rhythm (& across, \\\\ down), tables are effortless to read and update.',
        tex: `\\begin{table}[ht]\n\\centering\n\\caption{Quarterly Harvest (kg)}\n\\begin{tabular}{lcc}\n\\toprule\nCrop & Spring & Autumn \\\\\n\\midrule\nWheat & 42 & 58 \\\\\nMillet & 31 & 49 \\\\\n\\bottomrule\n\\end{tabular}\n\\end{table}`,
        tips: [
          ['{lcc}', 'Column alignments: left, center, center.'],
          ['&', 'Moves to the next column in a row.'],
          ['\\\\', 'Ends the current table row and starts the next.'],
          ['\\toprule / \\midrule', 'Crisp publication-style horizontal rules (booktabs).'],
        ],
      },
      {
        id: 'lsn-5',
        level: 'Lesson 5 • 2 min',
        title: 'Figures & Automatic Citations',
        summary: 'Insert images with auto-numbering and cite papers using simple keys.',
        why: 'Never manually renumber "Figure 4" or "[12]" again — move blocks around and LaTeX updates every number.',
        tex: `As shown in classic work \\cite{vaswani2017}, clean diagrams clarify ideas.\n\n\\begin{figure}[ht]\n\\centering\n\\includegraphics[width=0.9\\linewidth]{figures/arch.svg}\n\\caption{System overview diagram.}\n\\end{figure}`,
        tips: [
          ['\\cite{key}', 'Inserts [1] and adds the entry to References automatically.'],
          ['\\includegraphics', 'Embeds an image from your project folder.'],
          ['\\caption{...}', 'Adds an automatically numbered "Figure 1:" caption.'],
        ],
      },
    ];

    const CHEAT_SHEET = [
      { goal: 'Heading / Section', tex: '\\section{Title}', preview: '1. Title', cat: 'Structure', note: 'Major numbered heading' },
      { goal: 'Subheading', tex: '\\subsection{Title}', preview: '1.1 Title', cat: 'Structure', note: 'Nested under section' },
      { goal: 'Bold text', tex: '\\textbf{bold}', preview: '<strong>bold</strong>', cat: 'Text', note: 'Shortcut: Ctrl/Cmd + B' },
      { goal: 'Italic text', tex: '\\textit{italic}', preview: '<em>italic</em>', cat: 'Text', note: 'Shortcut: Ctrl/Cmd + I' },
      { goal: 'Bullet list', tex: '\\begin{itemize}\n\\item One\n\\item Two\n\\end{itemize}', preview: '• One  • Two', cat: 'Lists', note: 'Unordered list' },
      { goal: 'Fraction', tex: '\\frac{a}{b}', previewHtml: '<span class="tex-math"><span class="m-frac"><span class="m-num">a</span><span class="m-den">b</span></span></span>', cat: 'Math', note: 'Top divided by bottom' },
      { goal: 'Square root', tex: '\\sqrt{x+1}', previewHtml: '<span class="tex-math"><span class="m-sqrt"><span class="m-sqrt-sign">√</span><span class="m-sqrt-body">x+1</span></span></span>', cat: 'Math', note: 'Radical symbol' },
      { goal: 'Summation', tex: '\\sum_{i=1}^{n} x_i', previewHtml: '<span class="tex-math"><span class="m-bigop"><span class="m-lim-top">n</span><span class="m-op-sym">∑</span><span class="m-lim-bot">i=1</span></span>x<sub class="m-sub">i</sub></span>', cat: 'Math', note: 'Sigma sum with limits' },
      { goal: 'Integral', tex: '\\int_{a}^{b} f(x)\\,dx', previewHtml: '<span class="tex-math"><span class="m-bigop"><span class="m-lim-top">b</span><span class="m-op-sym">∫</span><span class="m-lim-bot">a</span></span>f(x) dx</span>', cat: 'Math', note: 'Definite integral' },
      { goal: 'Matrix', tex: '\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}', previewHtml: '<span class="tex-math"><span class="m-matrix m-delim-p"><table><tr><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td></tr></table></span></span>', cat: 'Math', note: '2×2 parentheses matrix' },
      { goal: 'Citation', tex: '\\cite{vaswani2017}', preview: '[1]', cat: 'Refs', note: 'Pulls from refs.bib' },
      { goal: 'Greek alpha / theta', tex: '\\alpha, \\theta, \\pi', preview: 'α, θ, π', cat: 'Math', note: 'Type backslash + name' },
    ];

    const MATH_CHIPS = [
      { label: 'a/b', tex: '\\frac{a}{b}', tip: 'Fraction' },
      { label: '√x', tex: '\\sqrt{x}', tip: 'Square root' },
      { label: 'x²', tex: 'x^{2}', tip: 'Power' },
      { label: 'xᵢ', tex: 'x_{i}', tip: 'Subscript' },
      { label: '∑', tex: '\\sum_{i=1}^{n}', tip: 'Sum' },
      { label: '∫', tex: '\\int_{a}^{b}', tip: 'Integral' },
      { label: 'α', tex: '\\alpha', tip: 'alpha' },
      { label: 'β', tex: '\\beta', tip: 'beta' },
      { label: 'θ', tex: '\\theta', tip: 'theta' },
      { label: 'π', tex: '\\pi', tip: 'pi' },
      { label: 'σ', tex: '\\sigma', tip: 'sigma' },
      { label: 'λ', tex: '\\lambda', tip: 'lambda' },
      { label: '≤', tex: '\\le', tip: 'less or equal' },
      { label: '≥', tex: '\\ge', tip: 'greater or equal' },
      { label: '≠', tex: '\\neq', tip: 'not equal' },
      { label: '→', tex: '\\to', tip: 'arrow' },
      { label: '∞', tex: '\\infty', tip: 'infinity' },
      { label: '±', tex: '\\pm', tip: 'plus/minus' },
      { label: '[Matrix]', tex: '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}', tip: '2×2 Matrix' },
    ];

    const DEFAULT_PACKAGES = [
      { name: 'amsmath', version: '2.17q', size: '1.4 MB', desc: 'Equations, matrices, aligned math.', cached: true },
      { name: 'amssymb', version: '3.01', size: '0.8 MB', desc: 'Extra math symbols and relations.', cached: true },
      { name: 'graphicx', version: '1.2e', size: '0.6 MB', desc: 'Insert PNG, PDF, JPEG, and SVG images.', cached: true },
      { name: 'booktabs', version: '1.61803', size: '0.2 MB', desc: 'Clean horizontal rules for tables.', cached: true },
      { name: 'hyperref', version: '7.01h', size: '1.1 MB', desc: 'Clickable links & bookmarks in PDF.', cached: true },
      { name: 'geometry', version: '5.9', size: '0.3 MB', desc: 'Comfortable page margins & paper size.', cached: true },
      { name: 'beamer', version: '3.71', size: '3.8 MB', desc: 'Slide decks & presentations.', cached: true },
      { name: 'biblatex', version: '3.20', size: '2.9 MB', desc: 'Citations in IEEE, APA, or MLA style.', cached: true },
      { name: 'tikz', version: '3.1.10', size: '5.4 MB', desc: 'Vector diagrams drawn with code.', cached: false },
      { name: 'siunitx', version: '3.3.14', size: '0.9 MB', desc: 'Scientific units & aligned decimals.', cached: false },
    ];

    const AUTOCOMPLETE_CMDS = [
      { label: '\\section{}', insert: '\\section{', desc: 'Numbered heading' },
      { label: '\\subsection{}', insert: '\\subsection{', desc: 'Subheading' },
      { label: '\\textbf{}', insert: '\\textbf{', desc: 'Bold text' },
      { label: '\\textit{}', insert: '\\textit{', desc: 'Italic text' },
      { label: '\\cite{}', insert: '\\cite{', desc: 'Cite a source' },
      { label: '\\ref{}', insert: '\\ref{', desc: 'Reference label' },
      { label: '\\frac{}{}', insert: '\\frac{a}{b}', desc: 'Fraction' },
      { label: '\\sqrt{}', insert: '\\sqrt{x}', desc: 'Square root' },
      { label: '\\sum_{i=1}^{n}', insert: '\\sum_{i=1}^{n}', desc: 'Summation' },
      { label: '\\int_{a}^{b}', insert: '\\int_{a}^{b}', desc: 'Integral' },
      { label: '\\begin{equation}', insert: '\\begin{equation}\n  \n\\end{equation}', desc: 'Math equation' },
      { label: '\\begin{itemize}', insert: '\\begin{itemize}\n  \\item \n\\end{itemize}', desc: 'Bullet list' },
      { label: '\\begin{figure}', insert: '\\begin{figure}[ht]\n  \\centering\n  \\includegraphics[width=0.9\\linewidth]{figures/arch.svg}\n  \\caption{Caption}\n\\end{figure}', desc: 'Figure with caption' },
      { label: '\\begin{table}', insert: '\\begin{table}[ht]\n  \\centering\n  \\caption{Caption}\n  \\begin{tabular}{lcc}\n    \\toprule\n    A & B & C \\\\\n    \\midrule\n    1 & 2 & 3 \\\\\n    \\bottomrule\n  \\end{tabular}\n\\end{table}', desc: 'Clean table' },
    ];

    function buildSeedProjects() {
      const now = Date.now();
      return [
        {
          id: 'proj-ieee',
          title: 'Sparse Attention Paper',
          tags: ['research', 'paper'],
          starred: true,
          mainFile: 'main.tex',
          updatedAt: now - 1000 * 60 * 3,
          files: {
            'main.tex': `\\documentclass[conference]{IEEEtran}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{booktabs}

\\title{Efficient Sparse Attention for Long-Context Documentation}
\\author{A. Sharma, R. Patel}
\\date{December 2026}

\\begin{document}
\\maketitle

\\begin{abstract}
Standard self-attention scales quadratically with sequence length $n$, creating memory bottlenecks when reading long papers. We introduce a local-plus-landmark sparse design that cuts peak memory by $3.4\\times$ on everyday laptops.
\\end{abstract}

\\section{Introduction}
Transformer architectures power modern scientific modeling and documentation \\cite{vaswani2017, kaplan2020}. Running dense attention over entire theses remains slow offline.

\\section{Method}
Each query attends to a local window plus a small set of global landmark keys:

\\begin{equation}
\\label{eq:attn}
\\mathrm{Attention}(Q, K, V) = \\mathrm{softmax}\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V
\\end{equation}

\\begin{figure}[ht]
\\centering
\\includegraphics[width=0.92\\linewidth]{figures/arch.svg}
\\caption{Encoder block showing multi-head attention, residual path, and feed-forward layer.}
\\label{fig:arch}
\\end{figure}

\\section{Results}
Table~\\ref{tab:bench} summarizes validation perplexity and memory usage across attention variants.

\\begin{figure}[ht]
\\centering
\\includegraphics[width=0.92\\linewidth]{figures/scaling.svg}
\\caption{Test loss vs compute budget comparing sparse attention against the baseline.}
\\label{fig:scaling}
\\end{figure}

\\begin{table}[ht]
\\centering
\\caption{Benchmark on 16k-token scientific documentation corpus.}
\\label{tab:bench}
\\begin{tabular}{lccc}
\\toprule
Variant & Perplexity & Peak VRAM & Latency \\\\
\\midrule
Dense Baseline & 14.8 & 38.2 GB & 412 ms \\\\
Sliding Window & 15.1 & 12.6 GB & 138 ms \\\\
Sparse (Ours) & 14.6 & 11.2 GB & 124 ms \\\\
\\bottomrule
\\end{tabular}
\\end{table}

\\begin{itemize}
\\item Runs 100\\% offline on local laptops.
\\item Deterministic caching keeps rebuilds instant.
\\item Compatible with standard checkpoints \\cite{dao2022}.
\\end{itemize}

\\bibliographystyle{IEEEtran}
\\bibliography{refs}
\\end{document}`,
            'refs.bib': `@article{vaswani2017,
  author = {Vaswani, Ashish and Shazeer, Noam and Parmar, Niki},
  title = {Attention Is All You Need},
  journal = {NeurIPS},
  year = {2017}
}

@article{kaplan2020,
  author = {Kaplan, Jared and McCandlish, Sam and Henighan, Tom},
  title = {Scaling Laws for Neural Language Models},
  journal = {arXiv preprint arXiv:2001.08361},
  year = {2020}
}

@inproceedings{dao2022,
  author = {Dao, Tri and Fu, Daniel Y. and Ermon, Stefano},
  title = {FlashAttention: Fast and Memory-Efficient Exact Attention},
  booktitle = {NeurIPS},
  year = {2022}
}`,
          },
          assets: { 'figures/arch.svg': ARCH_SVG, 'figures/scaling.svg': SCALING_SVG },
          notes: [{ id: 'n1', file: 'main.tex', line: 12, text: 'Verify the 3.4x memory figure before final PDF export.', resolved: false, at: '2h ago' }],
          snapshots: [
            {
              id: 'snap-1',
              label: 'Before adding Table 1 & scaling plot',
              at: '2026-12-26 19:20',
              file: 'main.tex',
              content: `\\documentclass[conference]{IEEEtran}\n\\usepackage{amsmath}\n\n\\title{Sparse Attention Paper}\n\\author{A. Sharma}\n\\date{December 2026}\n\n\\begin{document}\n\\maketitle\n\n\\section{Introduction}\nFirst draft exploring local-plus-landmark attention.\n\\end{document}`,
            },
          ],
        },
        {
          id: 'proj-essay',
          title: 'My First Tectonic Document',
          tags: ['beginner', 'notes'],
          starred: true,
          mainFile: 'main.tex',
          updatedAt: now - 1000 * 60 * 35,
          files: JSON.parse(JSON.stringify(TEMPLATES.find(t => t.id === 'tpl-essay').files)),
          assets: {},
          notes: [],
          snapshots: [],
        },
        {
          id: 'proj-thesis',
          title: 'BSc Thesis — Local-First Sync',
          tags: ['thesis', 'academic'],
          starred: false,
          mainFile: 'main.tex',
          updatedAt: now - 1000 * 60 * 60 * 14,
          files: JSON.parse(JSON.stringify(TEMPLATES.find(t => t.id === 'tpl-thesis').files)),
          assets: { 'figures/pipeline.svg': THESIS_SVG },
          notes: [],
          snapshots: [],
        },
        {
          id: 'proj-beamer',
          title: 'Linear Algebra Slides',
          tags: ['slides', 'presentation'],
          starred: false,
          mainFile: 'main.tex',
          updatedAt: now - 1000 * 60 * 60 * 44,
          files: JSON.parse(JSON.stringify(TEMPLATES.find(t => t.id === 'tpl-beamer').files)),
          assets: {},
          notes: [],
          snapshots: [],
        },
      ];
    }

    /* =====================================================================
       4. STATE & PERSISTENCE
       ===================================================================== */
    const STORAGE_KEY = 'tectonic_app_v3';
    const DEFAULT_SETTINGS = {
      theme: 'warm', // warm | light | dark
      defaultMode: 'write', // write | learn | code
      engine: 'Tectonic Engine (Built-in)',
      autoCompile: true,
      compileDelay: 800,
      paperStyle: 'paper-white', // paper-white | paper-sepia | paper-night
      editorFontSize: 13,
      showLineNumbers: true,
      synctexEnabled: true,
      citationStyle: 'IEEE',
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          if (p && Array.isArray(p.projects) && p.projects.length) {
            return { projects: p.projects, settings: { ...DEFAULT_SETTINGS, ...(p.settings || {}) }, packages: p.packages || DEFAULT_PACKAGES };
          }
        }
      } catch (e) {}
      return { projects: buildSeedProjects(), settings: { ...DEFAULT_SETTINGS }, packages: JSON.parse(JSON.stringify(DEFAULT_PACKAGES)) };
    }

    const saved = loadState();
    const state = {
      page: 'dashboard', // dashboard | templates | editor | learn | history | bib | toolchain | settings
      dashFilter: 'all',
      dashView: 'grid',
      dashSearch: '',
      tplCategory: 'All',
      projects: saved.projects,
      settings: saved.settings,
      packages: saved.packages,

      activeProjectId: saved.projects[0]?.id || null,
      activeFile: saved.projects[0]?.mainFile || 'main.tex',
      openTabs: [saved.projects[0]?.mainFile || 'main.tex'],

      // Editor modes: write (no LaTeX) | learn (visual + live annotated LaTeX) | code (full LaTeX)
      editorMode: saved.settings.defaultMode || 'write',
      blocks: [], // active file parsed block model
      peekBlockIds: {}, // per-block "See LaTeX" toggle in Write mode

      leftRailTab: 'files',
      leftPanelOpen: true,
      zenMode: false,
      pdfMaximized: false,
      mobilePane: 'editor',
      logsOpen: false,
      logsTab: 'friendly',
      pdfZoom: 100,
      splitPct: 52,

      cursorLine: 1,
      cursorCol: 1,
      autocomplete: null,
      compileStatus: 'ok',
      compileTimeMs: 0,
      lastCompiledHtml: '',
      lastLogText: '',
      lastDiagnostics: [],
      wordCount: 0,
      isBeamer: false,

      // Learn Hub
      activeLessonId: LEARN_LESSONS[0].id,
      lessonCode: LEARN_LESSONS[0].tex,
      cheatSearch: '',
      playgroundTex: '\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',

      // History & Bib
      historyTab: 'snapshots',
      selectedSnapId: null,
      bibTab: 'entries',
      bibSearch: '',
      gitCommits: [
        { hash: 'c7a12f4', msg: 'Refine table and figure captions', at: '2h ago' },
        { hash: '9e30b8d', msg: 'Initial paper draft created in Write mode', at: 'Yesterday' },
      ],
    };

    function saveState() {
      bridge.saveWorkspace({
        projects: state.projects,
        settings: state.settings,
        packages: state.packages,
      }).catch(() => {});
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ projects: state.projects, settings: state.settings, packages: state.packages })); } catch (e) {}
    }

    const activeProject = () => state.projects.find(p => p.id === state.activeProjectId) || state.projects[0];
    const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const uid = () => 'b-' + Math.random().toString(36).slice(2, 9);

    function normalizeTheme(t) {
      if (t === 'parchment') return 'warm';
      if (t === 'woodland') return 'dark';
      return (t === 'light' || t === 'dark' || t === 'warm') ? t : 'warm';
    }

    function applyTheme() {
      const shell = document.getElementById('tectonic-shell');
      if (!shell) return;
      const t = normalizeTheme(state.settings.theme);
      state.settings.theme = t;
      shell.className = `tectonic-app theme-${t}`;
    }

    function setTheme(next) {
      const t = normalizeTheme(next);
      state.settings.theme = t;
      if (t === 'dark') state.settings.paperStyle = 'paper-night';
      else if (state.settings.paperStyle === 'paper-night') state.settings.paperStyle = 'paper-white';
      saveState();
      render();
    }

    function renderThemeSwitch(compact = false) {
      const cur = normalizeTheme(state.settings.theme);
      const opts = [['warm', 'Warm'], ['light', 'Light'], ['dark', 'Dark']];
      return `
        <div class="inline-flex items-center rounded-lg p-0.5 ${compact ? '' : 'w-full'}" style="background:var(--t-card);border:1px solid var(--t-border)" role="group" aria-label="Color mode">
          ${opts.map(([val, lbl]) => `
            <button type="button" data-set-theme="${val}" class="${compact ? 'px-2 py-1' : 'flex-1 py-1'} rounded-md text-xs font-medium transition-colors ${cur === val ? 't-pill-sage' : 't-btn-ghost'}" ${cur === val ? 'aria-pressed="true"' : 'aria-pressed="false"'}>${lbl}</button>
          `).join('')}
        </div>
      `;
    }

    function toast(msg, type = 'info') {
      const root = document.getElementById('toast-root');
      const el = document.createElement('div');
      const dot = type === 'success' ? 'var(--t-primary)' : type === 'error' ? 'var(--t-err)' : type === 'warning' ? 'var(--t-ochre)' : 'var(--t-accent)';
      el.className = 'pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-lg shadow-lg text-xs transition-all duration-200';
      el.style.cssText = 'background:var(--t-card-elev);border:1px solid var(--t-border);color:var(--t-fg)';
      el.innerHTML = `<span class="w-2 h-2 rounded-full shrink-0" style="background:${dot}"></span><span>${esc(msg)}</span>`;
      root.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; setTimeout(() => el.remove(), 220); }, 2600);
    }

    function timeAgo(ts) {
      const d = Math.max(1, Math.floor((Date.now() - ts) / 1000));
      if (d < 60) return 'Just now';
      if (d < 3600) return `${Math.floor(d / 60)}m ago`;
      if (d < 86400) return `${Math.floor(d / 3600)}h ago`;
      return `${Math.floor(d / 86400)}d ago`;
    }

    function downloadText(filename, content, mime = 'text/plain;charset=utf-8') {
      const url = URL.createObjectURL(new Blob([content], { type: mime }));
      const a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 500);
    }

    function countWordsTeX(tex) {
      const m = tex.match(/\\begin\{document\}([\s\S]*?)\\end\{document\}/);
      let s = (m ? m[1] : tex).replace(/%.*$/gm, '').replace(/\\[a-zA-Z]+\*?(?:\[[^\]]*\])?/g, ' ').replace(/[{}[\]$&~^_\\]/g, ' ');
      return s.trim().split(/\s+/).filter(Boolean).length;
    }

    /* =====================================================================
       5. BI-DIRECTIONAL BLOCK PARSER ↔ LaTeX SERIALIZER
       (Powers Write mode, Learn mode, and instant Code mode sync!)
       ===================================================================== */
    function readBalanced(str, pos, open = '{', close = '}') {
      if (str[pos] !== open) return null;
      let depth = 1, i = pos + 1;
      while (i < str.length && depth > 0) {
        if (str[i] === '\\' && i + 1 < str.length) { i += 2; continue; }
        if (str[i] === open) depth++;
        else if (str[i] === close) depth--;
        i++;
      }
      return depth === 0 ? { content: str.slice(pos + 1, i - 1), end: i } : null;
    }

    function skipWS(s, i) { while (i < s.length && /\s/.test(s[i])) i++; return i; }

    function explainBlockLatex(block) {
      switch (block.type) {
        case 'preamble': return 'Sets document style, loads helper packages, and defines the title, author, and date.';
        case 'abstract': return '\\begin{abstract} creates a centered summary block before your main sections.';
        case 'toc': return '\\tableofcontents automatically lists every chapter and section with page numbers.';
        case 'section': return block.level === 0 ? '\\chapter{...} starts a major numbered chapter.' : block.level === 1 ? '\\section{...} creates a numbered heading (1, 2, 3…).' : '\\subsection{...} creates a nested heading (1.1, 1.2…).';
        case 'paragraph': return 'Plain paragraphs are separated by blank lines. Use \\textbf{} for bold or \\textit{} for italic.';
        case 'list': return block.ordered ? 'enumerate numbers each \\item automatically (1, 2, 3…).' : 'itemize draws bullets; each entry starts with \\item.';
        case 'equation': return '\\begin{equation} centers a math formula and gives it an automatic number on the right.';
        case 'table': return 'In tabular, "&" moves to the next column and "\\\\" starts a new row. booktabs adds crisp lines.';
        case 'figure': return '\\begin{figure} pairs an image (\\includegraphics) with an auto-numbered \\caption.';
        case 'callout': return `\\begin{${block.kind}} styles a highlighted academic block or quotation.`;
        case 'slide': return '\\begin{frame}{Title} defines one 16:9 presentation slide.';
        case 'input': return '\\input{...} pulls content from another .tex file to keep big projects tidy.';
        case 'bibliography': return '\\bibliography{refs} automatically builds your References list from every \\cite{...}.';
        case 'code': return '\\begin{verbatim} displays text exactly as typed using a monospace font.';
        case 'newpage': return '\\newpage starts the next block on a fresh page.';
        default: return 'Custom LaTeX preserved verbatim so nothing is ever lost.';
      }
    }

    function blockToTex(block) {
      switch (block.type) {
        case 'preamble': {
          const pkgLine = block.packages?.length ? `\\usepackage{${block.packages.join(', ')}}\n` : '';
          return `\\documentclass${block.docOpts ? `[${block.docOpts}]` : ''}{${block.docClass || 'article'}}\n${pkgLine}\n\\title{${block.title || ''}}\n\\author{${block.author || ''}}\n\\date{${block.date || ''}}`;
        }
        case 'abstract': return `\\begin{abstract}\n${block.text || ''}\n\\end{abstract}`;
        case 'toc': return `\\tableofcontents`;
        case 'section': {
          const cmd = block.level === 0 ? 'chapter' : block.level === 1 ? 'section' : block.level === 2 ? 'subsection' : 'subsubsection';
          return `\\${cmd}{${block.text || 'Untitled'}}`;
        }
        case 'paragraph': return block.text || '';
        case 'list': {
          const env = block.ordered ? 'enumerate' : 'itemize';
          const items = (block.items || []).filter(x => x !== undefined).map(it => `\\item ${it}`).join('\n');
          return `\\begin{${env}}\n${items}\n\\end{${env}}`;
        }
        case 'equation': {
          const env = block.numbered === false ? 'equation*' : 'equation';
          const lbl = block.label ? `\n\\label{${block.label}}` : '';
          return `\\begin{${env}}${lbl}\n${block.latex || ''}\n\\end{${env}}`;
        }
        case 'table': {
          const cols = Math.max(1, (block.headers || []).length);
          const align = 'l' + 'c'.repeat(Math.max(0, cols - 1));
          const head = (block.headers || []).join(' & ') + ' \\\\';
          const rows = (block.rows || []).map(r => r.join(' & ') + ' \\\\').join('\n');
          const lbl = block.label ? `\n\\label{${block.label}}` : '';
          return `\\begin{table}[ht]\n\\centering\n\\caption{${block.caption || 'Table caption.'}}${lbl}\n\\begin{tabular}{${align}}\n\\toprule\n${head}\n\\midrule\n${rows}\n\\bottomrule\n\\end{tabular}\n\\end{table}`;
        }
        case 'figure': {
          const lbl = block.label ? `\n\\label{${block.label}}` : '';
          return `\\begin{figure}[ht]\n\\centering\n\\includegraphics[width=${block.width || '0.9'}\\linewidth]{${block.path || 'figures/arch.svg'}}\n\\caption{${block.caption || ''}}${lbl}\n\\end{figure}`;
        }
        case 'callout': return `\\begin{${block.kind || 'quote'}}\n${block.text || ''}\n\\end{${block.kind || 'quote'}}`;
        case 'code': return `\\begin{verbatim}\n${block.text || ''}\n\\end{verbatim}`;
        case 'slide': return `\\begin{frame}{${block.title || 'Slide Title'}}\n${block.text || ''}\n\\end{frame}`;
        case 'input': return `\\input{${block.path}}`;
        case 'bibliography': return `${block.style ? `\\bibliographystyle{${block.style}}\n` : ''}\\bibliography{${block.file || 'refs'}}`;
        case 'newpage': return `\\newpage`;
        default: return block.text || '';
      }
    }

    function serializeBlocksToTex(blocks, hasDocWrapper = true) {
      const pre = blocks.find(b => b.type === 'preamble');
      const rest = blocks.filter(b => b.type !== 'preamble');
      if (!pre || !hasDocWrapper) {
        return blocks.map(blockToTex).filter(Boolean).join('\n\n');
      }
      const isBeamer = (pre.docClass || '') === 'beamer';
      const bodyBlocks = rest.map(blockToTex).filter(Boolean).join('\n\n');
      const hasToc = rest.some(b => b.type === 'toc');
      const needsMaketitle = !isBeamer && (pre.title || pre.author);
      return `${blockToTex(pre)}\n\n\\begin{document}\n${needsMaketitle ? '\\maketitle\n\n' : ''}${bodyBlocks}\n\\end{document}`;
    }

    function parseTexToBlocks(raw) {
      const blocks = [];
      let hasDocWrapper = false;
      let body = raw;
      const docMatch = raw.match(/([\s\S]*?)\\begin\{document\}([\s\S]*?)\\end\{document\}/);
      if (docMatch) {
        hasDocWrapper = true;
        const pre = docMatch[1];
        body = docMatch[2];
        const dcM = pre.match(/\\documentclass(?:\[([^\]]*)\])?\{([^}]+)\}/);
        const pkgs = [];
        for (const pm of pre.matchAll(/\\usepackage(?:\[[^\]]*\])?\{([^}]+)\}/g)) {
          pm[1].split(',').forEach(p => { const t = p.trim(); if (t && !pkgs.includes(t)) pkgs.push(t); });
        }
        const getCmd = (c) => {
          const i = pre.indexOf(`\\${c}{`);
          if (i === -1) return '';
          const g = readBalanced(pre, i + c.length + 1);
          return g ? g.content : '';
        };
        blocks.push({
          id: uid(), type: 'preamble',
          docClass: dcM ? dcM[2].trim() : 'article',
          docOpts: dcM ? (dcM[1] || '') : '',
          packages: pkgs,
          title: getCmd('title'), author: getCmd('author'), date: getCmd('date'),
        });
      }

      // Remove \maketitle (re-emitted automatically on serialize)
      body = body.replace(/\\maketitle\s*/, '');

      // Parse body chunks
      let i = 0, len = body.length, paraBuf = '';
      const flushPara = () => {
        const t = paraBuf.trim();
        if (t) blocks.push({ id: uid(), type: 'paragraph', text: t });
        paraBuf = '';
      };

      while (i < len) {
        if (body[i] === '\n' && /^\s*\n/.test(body.slice(i + 1))) { flushPara(); i++; continue; }

        if (body.startsWith('\\tableofcontents', i)) { flushPara(); blocks.push({ id: uid(), type: 'toc' }); i += 16; continue; }
        if (body.startsWith('\\newpage', i)) { flushPara(); blocks.push({ id: uid(), type: 'newpage' }); i += 8; continue; }

        const inpM = body.slice(i).match(/^\\(?:input|include)\{([^}]+)\}/);
        if (inpM) { flushPara(); blocks.push({ id: uid(), type: 'input', path: inpM[1].trim() }); i += inpM[0].length; continue; }

        const bibM = body.slice(i).match(/^(?:\\bibliographystyle\{([^}]+)\}\s*)?\\bibliography\{([^}]+)\}/);
        if (bibM) { flushPara(); blocks.push({ id: uid(), type: 'bibliography', style: bibM[1] || '', file: bibM[2].trim() }); i += bibM[0].length; continue; }

        const secM = body.slice(i).match(/^\\(chapter|section|subsection|subsubsection)\*?\{/);
        if (secM) {
          flushPara();
          const g = readBalanced(body, i + secM[0].length - 1);
          if (g) {
            const lvl = secM[1] === 'chapter' ? 0 : secM[1] === 'section' ? 1 : secM[1] === 'subsection' ? 2 : 3;
            blocks.push({ id: uid(), type: 'section', level: lvl, text: g.content });
            i = g.end; continue;
          }
        }

        const bm = body.slice(i).match(/^\\begin\{([^}]+)\}/);
        if (bm) {
          const env = bm[1].trim();
          const startC = i + bm[0].length;
          const bRe = new RegExp(`\\\\(begin|end)\\{${env.replace(/\*/g, '\\*')}\\}`, 'g');
          bRe.lastIndex = startC;
          let depth = 1, em, endS = -1, endF = -1;
          while ((em = bRe.exec(body)) !== null) {
            if (em[1] === 'begin') depth++;
            else { depth--; if (depth === 0) { endS = em.index; endF = bRe.lastIndex; break; } }
          }
          if (endS !== -1) {
            flushPara();
            let inner = body.slice(startC, endS).replace(/^\s*\[[^\]]*\]/, '').trim();
            if (env === 'abstract') {
              blocks.push({ id: uid(), type: 'abstract', text: inner });
            } else if (env === 'itemize' || env === 'enumerate') {
              const items = inner.split(/\\item\b/).slice(1).map(s => s.trim());
              blocks.push({ id: uid(), type: 'list', ordered: env === 'enumerate', items: items.length ? items : [''] });
            } else if (env === 'equation' || env === 'equation*') {
              const lblM = inner.match(/\\label\{([^}]+)\}/);
              const eqBody = inner.replace(/\\label\{[^}]+\}/g, '').trim();
              blocks.push({ id: uid(), type: 'equation', latex: eqBody, numbered: !env.endsWith('*'), label: lblM ? lblM[1] : '' });
            } else if (env === 'figure') {
              const imgM = inner.match(/\\includegraphics(?:\[width=([0-9.]+)\\linewidth\])?(?:\[[^\]]*\])?\{([^}]+)\}/);
              const capM = inner.match(/\\caption\{/);
              let caption = ''; if (capM) { const g = readBalanced(inner, capM.index + 8); if (g) caption = g.content; }
              const lblM = inner.match(/\\label\{([^}]+)\}/);
              blocks.push({ id: uid(), type: 'figure', path: imgM ? imgM[2].trim() : 'figures/arch.svg', width: imgM?.[1] || '0.9', caption, label: lblM ? lblM[1] : '' });
            } else if (env === 'table') {
              const capM = inner.match(/\\caption\{/);
              let caption = ''; if (capM) { const g = readBalanced(inner, capM.index + 8); if (g) caption = g.content; }
              const lblM = inner.match(/\\label\{([^}]+)\}/);
              const tabM = inner.match(/\\begin\{tabular\}\{[^}]*\}([\s\S]*?)\\end\{tabular\}/);
              let headers = ['Column 1', 'Column 2'], rows = [['Value 1', 'Value 2']];
              if (tabM) {
                const rr = tabM[1].split(/\\\\/).map(r => r.replace(/\\(toprule|midrule|bottomrule|hline)/g, '').trim()).filter(Boolean);
                if (rr.length) {
                  headers = rr[0].split('&').map(c => c.trim());
                  rows = rr.slice(1).map(r => r.split('&').map(c => c.trim()));
                }
              }
              blocks.push({ id: uid(), type: 'table', caption, headers, rows, label: lblM ? lblM[1] : '' });
            } else if (['theorem', 'lemma', 'definition', 'proof', 'quote', 'example'].includes(env)) {
              blocks.push({ id: uid(), type: 'callout', kind: env, text: inner });
            } else if (env === 'verbatim' || env === 'lstlisting') {
              blocks.push({ id: uid(), type: 'code', text: inner });
            } else if (env === 'frame') {
              let title = '', frameBody = inner;
              if (inner.startsWith('{')) {
                const g = readBalanced(inner, 0);
                if (g) { title = g.content; frameBody = inner.slice(g.end).trim(); }
              }
              blocks.push({ id: uid(), type: 'slide', title, text: frameBody });
            } else {
              blocks.push({ id: uid(), type: 'raw', text: body.slice(i, endF) });
            }
            i = endF; continue;
          }
        }

        paraBuf += body[i++];
      }
      flushPara();
      return { blocks, hasDocWrapper };
    }

    /* =====================================================================
       6. BIBTEX + PURE-JS LaTeX & MATH RENDERER
       ===================================================================== */
    function parseBibtex(raw) {
      const entries = [];
      if (!raw) return entries;
      const re = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
      let m;
      while ((m = re.exec(raw)) !== null) {
        let depth = 1, idx = m.index + m[0].length, s = idx;
        while (idx < raw.length && depth > 0) { if (raw[idx] === '{') depth++; else if (raw[idx] === '}') depth--; idx++; }
        const body = raw.slice(s, idx - 1);
        const fields = {};
        const fre = /(\w+)\s*=\s*(\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}|"([^"]*)"|([^,\n]+))/g;
        let fm;
        while ((fm = fre.exec(body)) !== null) fields[fm[1].toLowerCase()] = (fm[3] ?? fm[4] ?? fm[5] ?? '').trim();
        entries.push({ type: m[1].toLowerCase(), key: m[2].trim(), fields });
      }
      return entries;
    }

    function formatCitation(entry, style = 'IEEE') {
      const f = entry.fields || {};
      const a = f.author || 'Unknown', t = f.title || 'Untitled', v = f.journal || f.booktitle || f.publisher || '', y = f.year || 'n.d.';
      if (style === 'APA') return `${esc(a)} (${esc(y)}). <em>${esc(t)}</em>. ${esc(v)}.`;
      if (style === 'MLA') return `${esc(a)}. "${esc(t)}." <em>${esc(v)}</em>, ${esc(y)}.`;
      return `${esc(a)}, "${esc(t)}," <em>${esc(v)}</em>, ${esc(y)}.`;
    }

    const MATH_SYMS = {
      alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',iota:'ι',kappa:'κ',
      lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',varphi:'φ',chi:'χ',psi:'ψ',omega:'ω',
      Gamma:'Γ',Delta:'Δ',Theta:'Θ',Lambda:'Λ',Pi:'Π',Sigma:'Σ',Phi:'Φ',Psi:'Ψ',Omega:'Ω',
      times:'×',div:'÷',cdot:'·',pm:'±',mp:'∓',infty:'∞',partial:'∂',nabla:'∇',hbar:'ℏ',
      le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',approx:'≈',equiv:'≡',sim:'∼',ll:'≪',gg:'≫',
      in:'∈',notin:'∉',subset:'⊂',subseteq:'⊆',cup:'∪',cap:'∩',emptyset:'∅',
      to:'→',rightarrow:'→',leftarrow:'←',Rightarrow:'⇒',Leftrightarrow:'⇔',implies:'⟹',
      forall:'∀',exists:'∃',sqcup:'⊔',otimes:'⊗',oplus:'⊕',dots:'…',ldots:'…',cdots:'⋯',
      quad:'\u2003',qquad:'\u2003\u2003',',':'\u2009',';':'\u2005','!':'',' ':' ','{':'{','}':'}','%':'%','&':'&',
    };
    const MATH_OPS = new Set(['sin','cos','tan','log','ln','exp','max','min','det','diag','softmax','dim','Pr']);

    function readMathArg(str, i) {
      i = skipWS(str, i);
      if (i >= str.length) return { content: '', end: i };
      if (str[i] === '{') { const g = readBalanced(str, i); return g || { content: str[i], end: i + 1 }; }
      if (str[i] === '\\') {
        let j = i + 1;
        if (/[a-zA-Z]/.test(str[j] || '')) while (j < str.length && /[a-zA-Z]/.test(str[j])) j++;
        else j++;
        return { content: str.slice(i, j), end: j };
      }
      return { content: str[i], end: i + 1 };
    }

    function renderMathExpr(expr) {
      let out = '', i = 0, len = expr.length;
      while (i < len) {
        const ch = expr[i];
        if (ch === '\\') {
          if (expr.startsWith('\\begin{', i)) {
            const nameG = readBalanced(expr, i + 6);
            if (nameG) {
              const env = nameG.content.trim(), endTok = `\\end{${env}}`, endIdx = expr.indexOf(endTok, nameG.end);
              if (endIdx !== -1) {
                const rows = expr.slice(nameG.end, endIdx).trim().split(/\\\\/).map(r => r.trim()).filter(Boolean);
                const cls = env === 'bmatrix' ? 'm-delim-b' : env === 'pmatrix' ? 'm-delim-p' : env === 'vmatrix' ? 'm-delim-v' : env === 'cases' ? 'm-delim-c' : '';
                out += `<span class="m-matrix ${cls}"><table>${rows.map(r => `<tr>${r.split('&').map(c => `<td>${renderMathExpr(c.trim())}</td>`).join('')}</tr>`).join('')}</table></span>`;
                i = endIdx + endTok.length; continue;
              }
            }
          }
          let j = i + 1;
          if (j < len && /[a-zA-Z]/.test(expr[j])) while (j < len && /[a-zA-Z]/.test(expr[j])) j++;
          else j = Math.min(len, j + 1);
          const cmd = expr.slice(i + 1, j); i = j;
          if (cmd === 'left' || cmd === 'right') {
            i = skipWS(expr, i);
            if (expr[i] === '.') { i++; continue; }
            if (i < len) { out += `<span class="m-rm" style="font-size:1.15em">${esc(expr[i])}</span>`; i++; }
            continue;
          }
          if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
            const n = readMathArg(expr, i), d = readMathArg(expr, n.end);
            out += `<span class="m-frac"><span class="m-num">${renderMathExpr(n.content)}</span><span class="m-den">${renderMathExpr(d.content)}</span></span>`;
            i = d.end; continue;
          }
          if (cmd === 'sqrt') {
            i = skipWS(expr, i);
            let idxHtml = '';
            if (expr[i] === '[') { const og = readBalanced(expr, i, '[', ']'); if (og) { idxHtml = `<sup class="m-sup">${renderMathExpr(og.content)}</sup>`; i = og.end; } }
            const b = readMathArg(expr, i);
            out += `<span class="m-sqrt">${idxHtml}<span class="m-sqrt-sign">√</span><span class="m-sqrt-body">${renderMathExpr(b.content)}</span></span>`;
            i = b.end; continue;
          }
          if (cmd === 'sum' || cmd === 'prod' || cmd === 'int' || cmd === 'lim') {
            const sym = cmd === 'sum' ? '∑' : cmd === 'prod' ? '∏' : cmd === 'int' ? '∫' : 'lim';
            let bot = '', top = '', k = skipWS(expr, i);
            for (let p = 0; p < 2; p++) {
              if (expr[k] === '_') { const a = readMathArg(expr, k + 1); bot = renderMathExpr(a.content); k = skipWS(expr, a.end); }
              else if (expr[k] === '^') { const a = readMathArg(expr, k + 1); top = renderMathExpr(a.content); k = skipWS(expr, a.end); }
            }
            i = k;
            const sh = cmd === 'lim' ? `<span class="m-op">lim</span>` : `<span class="m-op-sym">${sym}</span>`;
            out += (top || bot) ? `<span class="m-bigop">${top ? `<span class="m-lim-top">${top}</span>` : ''}${sh}${bot ? `<span class="m-lim-bot">${bot}</span>` : ''}</span>` : `<span class="m-op" style="font-size:1.25em">${sym}</span>`;
            continue;
          }
          if (cmd === 'text' || cmd === 'mathrm') { const a = readMathArg(expr, i); out += `<span class="m-rm">${esc(a.content)}</span>`; i = a.end; continue; }
          if (cmd === 'mathbf') { const a = readMathArg(expr, i); out += `<span class="m-bf">${renderMathExpr(a.content)}</span>`; i = a.end; continue; }
          if (cmd === 'mathbb') {
            const a = readMathArg(expr, i);
            const bb = { R:'ℝ',N:'ℕ',Z:'ℤ',Q:'ℚ',C:'ℂ',E:'𝔼' };
            out += `<span class="m-bb">${bb[a.content.trim()] || esc(a.content)}</span>`; i = a.end; continue;
          }
          if (cmd === 'mathcal') { const a = readMathArg(expr, i); out += `<span class="m-cal">${esc(a.content)}</span>`; i = a.end; continue; }
          if (cmd === 'hat' || cmd === 'bar' || cmd === 'vec' || cmd === 'tilde') {
            const mk = cmd === 'hat' ? '^' : cmd === 'bar' ? '‾' : cmd === 'vec' ? '→' : '~';
            const a = readMathArg(expr, i);
            out += `<span class="m-accent"><span class="m-acc-mark">${mk}</span><span>${renderMathExpr(a.content)}</span></span>`; i = a.end; continue;
          }
          if (cmd === 'label') { i = readMathArg(expr, i).end; continue; }
          if (MATH_OPS.has(cmd)) { out += `<span class="m-op">${cmd}</span>`; continue; }
          if (MATH_SYMS[cmd] !== undefined) { out += /^[α-ω]/.test(MATH_SYMS[cmd]) ? `<span>${MATH_SYMS[cmd]}</span>` : `<span class="m-rm">${MATH_SYMS[cmd]}</span>`; continue; }
          out += `<span class="m-rm">${esc(cmd)}</span>`; continue;
        }
        if (ch === '^') { const a = readMathArg(expr, i + 1); out += `<sup class="m-sup">${renderMathExpr(a.content)}</sup>`; i = a.end; continue; }
        if (ch === '_') { const a = readMathArg(expr, i + 1); out += `<sub class="m-sub">${renderMathExpr(a.content)}</sub>`; i = a.end; continue; }
        if (ch === '{') { const g = readBalanced(expr, i); if (g) { out += renderMathExpr(g.content); i = g.end; continue; } }
        out += /[0-9()[\]=+\-/,.:|]/.test(ch) ? `<span class="m-rm">${ch === '-' ? '−' : esc(ch)}</span>` : esc(ch);
        i++;
      }
      return out;
    }

    function renderInline(text, ctx) {
      let out = '', i = 0, len = text.length;
      while (i < len) {
        if (text[i] === '%' && (i === 0 || text[i - 1] !== '\\')) { const nl = text.indexOf('\n', i); if (nl === -1) break; i = nl + 1; continue; }
        if (text[i] === '$' && (i === 0 || text[i - 1] !== '\\')) {
          let end = i + 1;
          while (end < len && !(text[end] === '$' && text[end - 1] !== '\\')) end++;
          if (end < len) { out += `<span class="tex-math">${renderMathExpr(text.slice(i + 1, end))}</span>`; i = end + 1; continue; }
        }
        if (text[i] === '\\') {
          if (text[i + 1] === '\\') { out += '<br/>'; i += 2; continue; }
          if (['%','$','&','_','#','{','}'].includes(text[i + 1])) { out += esc(text[i + 1]); i += 2; continue; }
          let j = i + 1; while (j < len && /[a-zA-Z*]/.test(text[j])) j++;
          const cmd = text.slice(i + 1, j); i = j;
          if (cmd === 'textbf') { const g = readBalanced(text, skipWS(text, i)); if (g) { out += `<strong>${renderInline(g.content, ctx)}</strong>`; i = g.end; continue; } }
          if (cmd === 'textit' || cmd === 'emph') { const g = readBalanced(text, skipWS(text, i)); if (g) { out += `<em>${renderInline(g.content, ctx)}</em>`; i = g.end; continue; } }
          if (cmd === 'texttt' || cmd === 'url') { const g = readBalanced(text, skipWS(text, i)); if (g) { out += `<code style="font-family:ui-monospace,monospace;font-size:0.9em">${esc(g.content)}</code>`; i = g.end; continue; } }
          if (cmd === 'cite') {
            const g = readBalanced(text, skipWS(text, i));
            if (g) {
              const parts = g.content.split(',').map(k => k.trim()).filter(Boolean).map(k => {
                const e = ctx.bibMap[k];
                if (!e) { ctx.missingCites.add(k); return `<span class="doc-ref-missing">[?]</span>`; }
                if (!ctx.citeOrder.includes(k)) ctx.citeOrder.push(k);
                const idx = ctx.citeOrder.indexOf(k) + 1;
                return `<span class="doc-cite" title="${esc(e.fields?.title || k)}">${state.settings.citationStyle === 'IEEE' ? idx : esc((e.fields?.author || 'Ref').split(',')[0]) + ', ' + esc(e.fields?.year || '')}</span>`;
              });
              out += state.settings.citationStyle === 'IEEE' ? `[${parts.join(', ')}]` : `(${parts.join('; ')})`;
              i = g.end; continue;
            }
          }
          if (cmd === 'ref' || cmd === 'eqref') {
            const g = readBalanced(text, skipWS(text, i));
            if (g) {
              const k = g.content.trim();
              out += ctx.labels[k] ? `<span class="doc-ref">${cmd === 'eqref' ? '(' + esc(ctx.labels[k]) + ')' : esc(ctx.labels[k])}</span>` : `<span class="doc-ref-missing">??</span>`;
              i = g.end; continue;
            }
          }
          if (cmd === 'times') { out += '×'; continue; }
          continue;
        }
        if (text[i] === '~') { out += '&nbsp;'; i++; continue; }
        if (text.startsWith('---', i)) { out += '—'; i += 3; continue; }
        if (text.startsWith('--', i)) { out += '–'; i += 2; continue; }
        out += esc(text[i++]);
      }
      return out;
    }

    function compileLatexSource(rawMain, project) {
      const t0 = performance.now();
      const diagnostics = [];
      const bibEntries = [];
      Object.entries(project.files || {}).forEach(([f, c]) => { if (f.endsWith('.bib')) bibEntries.push(...parseBibtex(c)); });
      const bibMap = {}; bibEntries.forEach(e => { bibMap[e.key] = e; });

      // Expand \input{}
      const visited = new Set([project.mainFile || 'main.tex']);
      const expand = (s, depth = 0) => depth > 4 ? s : s.replace(/\\(?:input|include)\{([^}]+)\}/g, (_, ref) => {
        let t = ref.trim();
        if (!project.files?.[t] && project.files?.[t + '.tex']) t += '.tex';
        if (project.files?.[t] && !visited.has(t)) { visited.add(t); return expand(project.files[t], depth + 1); }
        return '';
      });
      const fullSrc = expand(rawMain);
      const isBeamer = /\\documentclass(?:\[[^\]]*\])?\{beamer\}/.test(fullSrc);

      // Friendly diagnostics on rawMain
      const lines = rawMain.split('\n');
      let braces = 0, envStack = [];
      lines.forEach((line, idx) => {
        const ln = idx + 1, clean = line.replace(/(?<!\\)%.*$/, '');
        for (let c = 0; c < clean.length; c++) {
          if (clean[c] === '\\' && (clean[c+1] === '{' || clean[c+1] === '}')) { c++; continue; }
          if (clean[c] === '{') braces++; else if (clean[c] === '}') braces--;
          if (braces < 0) { diagnostics.push({ severity: 'error', file: state.activeFile, line: ln, title: 'Extra closing brace "}"', msg: 'There is a stray "}" with no matching "{" before it.', fix: null }); braces = 0; }
        }
        for (const m of clean.matchAll(/\\begin\{([^}]+)\}/g)) envStack.push({ name: m[1], line: ln });
        for (const m of clean.matchAll(/\\end\{([^}]+)\}/g)) {
          const top = envStack.pop();
          if (!top || top.name !== m[1]) diagnostics.push({ severity: 'error', file: state.activeFile, line: ln, title: `Mismatched closing tag for "${m[1]}"`, msg: top ? `We expected to close "${top.name}" first (started on line ${top.line}).` : `This closes "${m[1]}", which wasn't opened yet.`, fix: null });
        }
        const dCount = (clean.replace(/\\\$/g, '').replace(/\$\$/g, '').match(/\$/g) || []).length;
        if (dCount % 2 === 1) diagnostics.push({ severity: 'error', file: state.activeFile, line: ln, title: 'Unclosed math symbol "$"', msg: 'Math mode was opened on this line without a closing "$" sign.', fix: { label: 'Close $ for me', action: 'append_dollar', line: ln } });
      });
      envStack.forEach(e => diagnostics.push({ severity: 'error', file: state.activeFile, line: e.line, title: `Unclosed "${e.name}" block`, msg: `Started on line ${e.line} but never closed with \\end{${e.name}}.`, fix: { label: `Close "${e.name}"`, action: 'close_env', env: e.name } }));

      const { blocks } = parseTexToBlocks(fullSrc);
      const pre = blocks.find(b => b.type === 'preamble') || {};
      const ctx = { bibMap, citeOrder: [], labels: {}, missingCites: new Set(), assets: project.assets || {} };

      // Collect labels
      let chN = 0, secN = 0, subN = 0, figN = 0, tabN = 0, eqN = 0;
      blocks.forEach(b => {
        if (b.type === 'section') {
          if (b.level === 0) { chN++; secN = 0; subN = 0; }
          else if (b.level === 1) { secN++; subN = 0; }
          else if (b.level === 2) { subN++; }
        }
        if (b.type === 'equation' && b.numbered !== false) { eqN++; if (b.label) ctx.labels[b.label] = String(eqN); }
        if (b.type === 'figure') { figN++; if (b.label) ctx.labels[b.label] = String(figN); }
        if (b.type === 'table') { tabN++; if (b.label) ctx.labels[b.label] = String(tabN); }
      });

      const toc = [];
      let tc = 0, ts = 0, tss = 0;
      blocks.forEach(b => {
        if (b.type === 'section') {
          if (b.level === 0) { tc++; ts = 0; tss = 0; toc.push({ lvl: 0, num: `${tc}`, title: b.text }); }
          if (b.level === 1) { ts++; tss = 0; toc.push({ lvl: 1, num: tc ? `${tc}.${ts}` : `${ts}`, title: b.text }); }
          if (b.level === 2) { tss++; toc.push({ lvl: 2, num: `${tc ? tc + '.' : ''}${ts}.${tss}`, title: b.text }); }
        }
      });

      let rCh = 0, rSec = 0, rSub = 0, rFig = 0, rTab = 0, rEq = 0;
      let html = '';
      if (isBeamer) {
        const slides = blocks.filter(b => b.type === 'slide');
        html = slides.map((s, idx) => `
          <div class="beamer-slide ${state.settings.paperStyle}">
            <div class="beamer-header">${renderInline(s.title || `Slide ${idx + 1}`, ctx)}</div>
            <div class="beamer-body">${renderInline(s.text || '', ctx).replace(/\n\n/g, '</p><p class="doc-p">')}</div>
            <div class="beamer-footer"><span>${esc(pre.author || 'Tectonic')}</span><span>${esc(pre.title || '')}</span><span>${idx + 1} / ${slides.length}</span></div>
          </div>
        `).join('');
      } else {
        const out = [];
        if (pre.title || pre.author) {
          out.push(`<div class="doc-sync-block" data-line="1">
            ${pre.title ? `<h1 class="doc-title">${renderInline(pre.title, ctx)}</h1>` : ''}
            ${pre.author ? `<div class="doc-author">${renderInline(pre.author, ctx)}</div>` : ''}
            ${pre.date ? `<div class="doc-date">${renderInline(pre.date, ctx)}</div>` : ''}
          </div>`);
        }
        blocks.forEach((b, bIdx) => {
          const ln = bIdx + 1;
          if (b.type === 'preamble') return;
          if (b.type === 'abstract') out.push(`<div class="doc-abstract"><div class="doc-abstract-title">Abstract</div>${renderInline(b.text || '', ctx)}</div>`);
          else if (b.type === 'toc') out.push(`<div class="doc-toc"><div style="font-weight:700;margin-bottom:6px">Contents</div>${toc.map(t => `<div style="margin-left:${t.lvl * 16}px"><strong>${t.num}</strong>&nbsp;&nbsp;${renderInline(t.title, ctx)}</div>`).join('')}</div>`);
          else if (b.type === 'section') {
            let num = '';
            if (b.level === 0) { rCh++; rSec = 0; rSub = 0; num = `Chapter ${rCh} — `; }
            else if (b.level === 1) { rSec++; rSub = 0; num = (rCh ? `${rCh}.${rSec}` : `${rSec}`) + '  '; }
            else if (b.level === 2) { rSub++; num = `${rCh ? rCh + '.' : ''}${rSec}.${rSub}  `; }
            const tag = b.level <= 1 ? 'h2' : b.level === 2 ? 'h3' : 'h4';
            const cls = b.level <= 1 ? 'sec-h' : b.level === 2 ? 'subsec-h' : 'subsubsec-h';
            out.push(`<${tag} class="${cls} doc-sync-block" data-line="${ln}">${esc(num)}${renderInline(b.text, ctx)}</${tag}>`);
          } else if (b.type === 'paragraph') {
            out.push(`<p class="doc-p doc-sync-block" data-line="${ln}">${renderInline(b.text, ctx)}</p>`);
          } else if (b.type === 'list') {
            const tag = b.ordered ? 'ol' : 'ul';
            out.push(`<${tag} class="${b.ordered ? 'doc-ol' : 'doc-ul'} doc-sync-block" data-line="${ln}">${(b.items || []).map(it => `<li>${renderInline(it, ctx)}</li>`).join('')}</${tag}>`);
          } else if (b.type === 'equation') {
            const num = b.numbered !== false ? `<span class="eq-num">(${++rEq})</span>` : '';
            out.push(`<div class="tex-math-display doc-sync-block" data-line="${ln}"><span class="tex-math">${renderMathExpr(b.latex || '')}</span>${num}</div>`);
          } else if (b.type === 'figure') {
            rFig++;
            const src = ctx.assets[b.path] || ctx.assets['figures/' + b.path];
            const img = src ? `<img src="${src}" alt="${esc(b.caption)}" style="max-width:${Math.min(100, Math.round(parseFloat(b.width || '0.9') * 100))}%;height:auto;margin:0 auto;display:block;border-radius:4px" />` : `<div style="border:1.5px dashed #968978;border-radius:6px;padding:18px;font-size:0.86em;opacity:0.75">Image not found: ${esc(b.path)}</div>`;
            out.push(`<figure class="doc-sync-block" data-line="${ln}" style="margin:1.1em 0;text-align:center">${img}${b.caption ? `<figcaption class="doc-caption"><strong>Figure ${rFig}:</strong> ${renderInline(b.caption, ctx)}</figcaption>` : ''}</figure>`);
          } else if (b.type === 'table') {
            rTab++;
            const th = (b.headers || []).map(h => `<th>${renderInline(h, ctx)}</th>`).join('');
            const trs = (b.rows || []).map(r => `<tr>${r.map(c => `<td>${renderInline(c, ctx)}</td>`).join('')}</tr>`).join('');
            out.push(`<div class="doc-sync-block" data-line="${ln}" style="margin:1.1em 0;text-align:center">${b.caption ? `<div class="doc-caption" style="margin-bottom:0.4em"><strong>Table ${rTab}:</strong> ${renderInline(b.caption, ctx)}</div>` : ''}<table class="doc-table booktabs"><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`);
          } else if (b.type === 'callout') {
            if (b.kind === 'quote') out.push(`<blockquote class="doc-quote">${renderInline(b.text, ctx)}</blockquote>`);
            else if (b.kind === 'proof') out.push(`<div class="doc-proof"><em>Proof.</em> ${renderInline(b.text, ctx)} <span class="qed">∎</span></div>`);
            else out.push(`<div class="doc-thm"><strong>${b.kind.charAt(0).toUpperCase() + b.kind.slice(1)}.</strong> ${renderInline(b.text, ctx)}</div>`);
          } else if (b.type === 'code') {
            out.push(`<pre class="doc-verbatim">${esc(b.text)}</pre>`);
          } else if (b.type === 'newpage') {
            out.push(`<hr style="border:0;border-top:1px dashed rgba(108,95,80,0.45);margin:1.8em 0"/>`);
          } else if (b.type === 'bibliography') {
            if (ctx.citeOrder.length) {
              out.push(`<h2 class="sec-h">References</h2>` + ctx.citeOrder.map((k, idx) => `<div class="doc-bib-item">${state.settings.citationStyle === 'IEEE' ? `[${idx + 1}] ` : ''}${formatCitation(ctx.bibMap[k], state.settings.citationStyle)}</div>`).join(''));
            }
          }
        });
        if (ctx.citeOrder.length && !blocks.some(b => b.type === 'bibliography')) {
          out.push(`<h2 class="sec-h">References</h2>` + ctx.citeOrder.map((k, idx) => `<div class="doc-bib-item">${state.settings.citationStyle === 'IEEE' ? `[${idx + 1}] ` : ''}${formatCitation(ctx.bibMap[k], state.settings.citationStyle)}</div>`).join(''));
        }
        html = out.join('\n');
      }

      ctx.missingCites.forEach(k => diagnostics.push({ severity: 'warning', file: state.activeFile, line: 1, title: `Source "${k}" not yet added`, msg: `You cited "${k}", but it isn't in Sources & Images yet.`, fix: { label: 'Open Sources', action: 'open_bib' } }));
      const ms = Math.max(12, Math.round(performance.now() - t0 + 16));
      const logText = [
        `Tectonic Offline Studio — ${state.settings.engine}`,
        `Compiled ${project.mainFile || 'main.tex'} in ${ms} ms (0 network calls)`,
        ...diagnostics.map(d => `${d.severity === 'error' ? '!' : 'Note:'} ${d.title} (${d.file}:${d.line}) — ${d.msg}`),
      ].join('\n');
      return {
        html: html || `<p class="doc-p" style="opacity:0.6;font-style:italic">Start adding blocks in Write mode to see your document take shape.</p>`,
        diagnostics, logText, ms, wordCount: countWordsTeX(fullSrc), isBeamer,
        status: diagnostics.some(d => d.severity === 'error') ? 'errors' : 'ok',
      };
    }

    function highlightLatex(code, errLines = new Set()) {
      return code.split('\n').map((line, idx) => {
        const ln = idx + 1;
        let comment = '', body = line;
        const cIdx = line.search(/(?<!\\)%/);
        if (cIdx !== -1) { comment = `<span class="tok-comment">${esc(line.slice(cIdx))}</span>`; body = line.slice(0, cIdx); }
        let escaped = esc(body)
          .replace(/(\$[^$]*\$)/g, '<span class="tok-math">$1</span>')
          .replace(/(\\(?:begin|end)\{[^}]*\})/g, '<span class="tok-env">$1</span>')
          .replace(/(\\[a-zA-Z]+\*?)/g, '<span class="tok-cmd">$1</span>')
          .replace(/(\[[^\]]+\])/g, '<span class="tok-opt">$1</span>');
        const content = (escaped + comment) || ' ';
        return errLines.has(ln) ? `<span class="tok-err-line">${content}</span>` : content;
      }).join('\n');
    }

    function computeDiff(oldText, newText) {
      const a = oldText.split('\n'), b = newText.split('\n'), m = a.length, n = b.length;
      const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
      for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i+1][j+1] + 1 : Math.max(dp[i+1][j], dp[i][j+1]);
      const ops = []; let i = 0, j = 0, lA = 1, lB = 1;
      while (i < m && j < n) {
        if (a[i] === b[j]) { ops.push({ type: 'eq', text: a[i], lnA: lA++, lnB: lB++ }); i++; j++; }
        else if (dp[i+1][j] >= dp[i][j+1]) { ops.push({ type: 'del', text: a[i], lnA: lA++, lnB: null }); i++; }
        else { ops.push({ type: 'add', text: b[j], lnA: null, lnB: lB++ }); j++; }
      }
      while (i < m) ops.push({ type: 'del', text: a[i++], lnA: lA++, lnB: null });
      while (j < n) ops.push({ type: 'add', text: b[j++], lnA: null, lnB: lB++ });
      return ops;
    }

    /* Sync blocks ↔ active .tex file */
    function loadBlocksFromActiveFile() {
      const proj = activeProject();
      if (!proj) return;
      const src = proj.files[state.activeFile] || '';
      const parsed = parseTexToBlocks(src);
      state.blocks = parsed.blocks;
      state._hasDocWrapper = parsed.hasDocWrapper;
    }

    function syncBlocksToFileAndCompile(silent = true) {
      const proj = activeProject();
      if (!proj) return;
      if (state.activeFile.endsWith('.tex')) {
        proj.files[state.activeFile] = serializeBlocksToTex(state.blocks, state._hasDocWrapper);
        proj.updatedAt = Date.now();
        saveState();
      }
      runCompile(silent);
    }

    function runCompile(silent = false) {
      const proj = activeProject();
      if (!proj) return;
      const res = compileLatexSource(proj.files[proj.mainFile] || '', proj);
      state.lastCompiledHtml = res.html;
      state.lastDiagnostics = res.diagnostics;
      state.lastLogText = res.logText;
      state.compileTimeMs = res.ms;
      state.wordCount = res.wordCount;
      state.isBeamer = res.isBeamer;
      state.compileStatus = res.status;
      if (state.page === 'editor') patchLivePreview();
    }

    let compileTimer = null;
    function scheduleCompile() {
      if (!state.settings.autoCompile) return;
      clearTimeout(compileTimer);
      compileTimer = setTimeout(() => runCompile(true), state.settings.compileDelay);
    }

    function patchLivePreview() {
      const pdf = document.getElementById('pdf-render-target');
      if (pdf) {
        pdf.innerHTML = state.lastCompiledHtml;
        pdf.className = state.isBeamer
          ? (state.pdfMaximized ? 'w-full max-w-5xl' : 'w-full max-w-3xl')
          : `pdf-sheet ${state.settings.paperStyle} w-full ${state.pdfMaximized ? 'max-w-[920px]' : 'max-w-[720px]'} px-7 py-9 sm:px-12 sm:py-14`;
      }
      const words = document.getElementById('status-words');
      if (words) words.textContent = `${state.wordCount.toLocaleString()} words`;
      const errC = state.lastDiagnostics.filter(d => d.severity === 'error').length;
      const warnC = state.lastDiagnostics.filter(d => d.severity === 'warning').length;
      const ls = document.getElementById('log-summary-counts');
      if (ls) ls.innerHTML = `<span class="${errC ? 't-text-err font-medium' : 't-text-primary'}">${errC ? '● ' + errC + ' to fix' : '✓ Ready'}</span>${warnC ? `<span class="t-text-ochre">▲ ${warnC} tip${warnC > 1 ? 's' : ''}</span>` : ''}<span class="t-text-muted hidden sm:inline">${state.compileTimeMs} ms</span>`;
      const lb = document.getElementById('log-drawer-body');
      if (lb && state.logsOpen) {
        lb.innerHTML = renderLogsBody();
        lb.querySelectorAll('[data-quick-fix]').forEach(b => b.addEventListener('click', () => handleQuickFix(parseInt(b.getAttribute('data-quick-fix'), 10))));
        lb.querySelectorAll('[data-jump-line]').forEach(b => b.addEventListener('click', () => { state.editorMode = 'code'; render(); setTimeout(() => jumpToLine(parseInt(b.getAttribute('data-jump-line'), 10)), 25); }));
      }
    }

    /* =====================================================================
       7. RENDERERS: SHELL + ALL 8 PAGES
       ===================================================================== */
    function render() {
      applyTheme();
      const root = document.getElementById('app-root');
      if (state.page === 'editor') {
        root.innerHTML = renderEditorPage();
        bindEditorEvents();
        patchLivePreview();
      } else {
        root.innerHTML = renderShellPage();
        bindShellEvents();
      }
    }

    function renderShellPage() {
      const nav = [
        { id: 'dashboard', label: 'Documents', icon: ICONS.home },
        { id: 'editor', label: 'Editor', icon: ICONS.pen },
        { id: 'learn', label: 'Learn', icon: ICONS.grad },
        { id: 'templates', label: 'Templates', icon: ICONS.template },
        { id: 'bib', label: 'Sources', icon: ICONS.book },
        { id: 'history', label: 'History', icon: ICONS.history },
        { id: 'toolchain', label: 'Engines', icon: ICONS.pkg },
        { id: 'settings', label: 'Settings', icon: ICONS.settings },
      ];
      let main = '';
      if (state.page === 'dashboard') main = renderDashboard();
      else if (state.page === 'learn') main = renderLearnHub();
      else if (state.page === 'templates') main = renderTemplates();
      else if (state.page === 'bib') main = renderBibAssets();
      else if (state.page === 'history') main = renderHistory();
      else if (state.page === 'toolchain') main = renderToolchain();
      else if (state.page === 'settings') main = renderSettings();

      return `
        <div class="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          <aside class="hidden md:flex flex-col w-56 shrink-0 t-sidebar t-border-r p-3">
            <div class="flex items-center gap-2.5 px-2 py-1.5 mb-4">
              <div class="w-7 h-7 rounded-md flex items-center justify-center shrink-0" style="background:var(--t-primary);color:var(--t-primary-fg)">${ICONS.brand}</div>
              <span class="font-semibold text-sm tracking-tight" style="font-family:Georgia,serif">Tectonic</span>
            </div>
            <nav class="space-y-0.5 flex-1">
              ${nav.map(it => {
                const act = state.page === it.id;
                return `<button data-nav="${it.id}" class="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors" style="${act ? 'background:var(--t-card);color:var(--t-fg);border:1px solid var(--t-border-soft)' : 'color:var(--t-muted);border:1px solid transparent'}">
                  <span class="shrink-0">${it.icon}</span><span class="truncate">${it.label}</span>
                </button>`;
              }).join('')}
            </nav>
            <div class="mt-3 pt-3 space-y-2.5" style="border-top:1px solid var(--t-border-soft)">
              ${renderThemeSwitch(false)}
              <div class="px-1 text-xs t-text-muted flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:var(--t-primary)"></span>
                <span>Local storage</span>
              </div>
            </div>
          </aside>
          <div class="md:hidden flex items-center gap-1 overflow-x-auto whitespace-nowrap px-3 py-2 t-sidebar t-border-b shrink-0">
            ${nav.map(it => `<button data-nav="${it.id}" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium shrink-0 ${state.page === it.id ? 't-btn-primary' : 't-btn-ghost'}">${it.icon}<span>${it.label}</span></button>`).join('')}
          </div>
          <main class="flex-1 min-w-0 min-h-0 overflow-y-auto t-bg">${main}</main>
        </div>
      `;
    }

    /* ---------------- PAGE 1: DASHBOARD ---------------- */
    function renderDashboard() {
      const q = state.dashSearch.trim().toLowerCase();
      const list = state.projects.filter(p => {
        if (state.dashFilter === 'starred' && !p.starred) return false;
        if (q && !p.title.toLowerCase().includes(q) && !(p.tags || []).some(t => t.includes(q))) return false;
        return true;
      }).sort((a, b) => b.updatedAt - a.updatedAt);

      return `
        <div class="max-w-5xl mx-auto p-5 sm:p-8 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4" style="border-bottom:1px solid var(--t-border-soft)">
            <div>
              <h1 class="text-xl font-semibold tracking-tight">Documents</h1>
              <p class="text-xs t-text-muted mt-1">Write visually or switch to LaTeX anytime. Saved locally.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button data-nav="learn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium t-btn-soft">
                ${ICONS.grad}<span>Learn</span>
              </button>
              <label class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium t-btn-soft">
                ${ICONS.upload}<span>Import .tex</span>
                <input id="import-file-input" type="file" accept=".tex,.bib,.txt" class="hidden" />
              </label>
              <button id="btn-new-proj-dash" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium t-btn-primary">
                ${ICONS.plus}<span>New Document</span>
              </button>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center gap-3">
            <div class="relative flex-1 max-w-sm">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 t-text-muted">${ICONS.search}</span>
              <input id="dash-search" value="${esc(state.dashSearch)}" placeholder="Search documents..." class="w-full pl-9 pr-3 py-1.5 rounded-md text-xs t-input" />
            </div>
            <div class="flex items-center gap-1">
              <button data-dash-filter="all" class="px-2.5 py-1.5 rounded-md text-xs font-medium ${state.dashFilter === 'all' ? 't-btn-soft' : 't-btn-ghost'}">All (${state.projects.length})</button>
              <button data-dash-filter="starred" class="px-2.5 py-1.5 rounded-md text-xs font-medium ${state.dashFilter === 'starred' ? 't-btn-soft' : 't-btn-ghost'}">Starred</button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${list.map(p => {
              const titleInDoc = (p.files[p.mainFile] || '').match(/\\title\{([^}]+)\}/)?.[1] || p.title;
              return `
                <div data-open-proj="${p.id}" class="cursor-pointer group flex flex-col rounded-lg t-card overflow-hidden transition-colors hover:border-[var(--t-muted)]">
                  <div class="h-28 px-4 pt-4 t-sidebar t-border-b flex justify-center overflow-hidden">
                    <div class="w-40 h-full rounded-t bg-[#FFFFFF] text-[#24201B] border border-[#DFDDD6] p-3 font-serif flex flex-col gap-1.5 overflow-hidden">
                      <div class="text-xs font-bold leading-tight text-center line-clamp-2">${esc(titleInDoc)}</div>
                      <div class="h-px w-10 bg-[#DDDCD6] mx-auto"></div>
                      <div class="space-y-1 opacity-30">
                        <div class="h-1 bg-[#666] rounded w-full"></div>
                        <div class="h-1 bg-[#666] rounded w-10/12"></div>
                        <div class="h-1 bg-[#666] rounded w-4/5"></div>
                      </div>
                    </div>
                  </div>
                  <div class="p-3.5 flex-1 flex flex-col gap-1.5">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <div class="font-medium text-sm truncate">${esc(p.title)}</div>
                        <div class="text-xs t-text-muted mt-0.5">${Object.keys(p.files).length} files · ${timeAgo(p.updatedAt)}</div>
                      </div>
                      <button data-star-proj="${p.id}" title="Star" class="p-1 rounded ${p.starred ? 't-text-ochre' : 't-text-muted'}">${p.starred ? ICONS.starFill : ICONS.star}</button>
                    </div>
                    <div class="mt-auto flex items-center justify-between pt-1.5">
                      <span class="text-xs t-text-muted">${(p.tags || []).slice(0, 2).map(esc).join(' · ')}</span>
                      <button data-del-proj="${p.id}" title="Delete" class="p-1 rounded opacity-0 group-hover:opacity-100 t-btn-ghost transition-opacity">${ICONS.trash}</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    /* ---------------- PAGE 2: EDITOR (WRITE / LEARN / CODE) ---------------- */
    function renderEditorPage() {
      const proj = activeProject();
      if (!state.openTabs.includes(state.activeFile)) state.openTabs.push(state.activeFile);
      const isTex = state.activeFile.endsWith('.tex');

      return `
        <!-- Top Header Bar -->
        <header class="h-12 shrink-0 flex items-center gap-2 px-2.5 sm:px-3 t-sidebar t-border-b min-w-0">
          <button data-nav="dashboard" title="Documents" class="p-1.5 rounded-md t-btn-ghost shrink-0">${ICONS.chevronLeft}</button>
          <button id="btn-toggle-left" title="Toggle files" class="hidden lg:inline-flex p-1.5 rounded-md t-btn-ghost shrink-0">${ICONS.sidebar}</button>
          <input id="proj-title-inline" value="${esc(proj.title)}" aria-label="Document title" class="min-w-0 w-24 sm:w-44 px-2 py-1 rounded bg-transparent text-sm font-medium focus:outline-none truncate" />

          <!-- 3-Way Mode Switcher: Write | Learn | Code -->
          <div class="flex items-center rounded-md p-0.5 shrink-0" style="background:var(--t-card);border:1px solid var(--t-border)">
            ${[
              ['write', 'Write', 'Visual editor'],
              ['learn', 'Learn', 'Visual + LaTeX'],
              ['code', 'Code', 'LaTeX source'],
            ].map(([m, lbl, tip]) => `
              <button data-ed-mode="${m}" title="${tip}" class="px-2.5 py-1 rounded text-xs font-medium transition-colors ${state.editorMode === m ? 't-btn-primary' : 't-btn-ghost'}">${lbl}</button>
            `).join('')}
          </div>

          <div class="flex-1"></div>

          <div class="hidden xl:block shrink-0">${renderThemeSwitch(true)}</div>
          <button id="btn-cmd-palette" title="Quick actions (Ctrl/Cmd+K)" class="hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs t-btn-soft shrink-0">${ICONS.command}<span>⌘K</span></button>
          <button id="btn-compile" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium t-btn-primary shrink-0">${ICONS.play}<span class="hidden sm:inline">Update</span></button>
          <button id="btn-export-pdf" title="Print / Save PDF" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium t-btn-soft shrink-0">${ICONS.download}<span class="hidden lg:inline">PDF</span></button>
          <button id="btn-zen" title="${state.zenMode ? 'Restore split view' : 'Maximize editor'}" class="hidden md:inline-flex p-1.5 rounded-md ${state.zenMode ? 't-pill-sage' : 't-btn-ghost'} shrink-0">${state.zenMode ? ICONS.minimize : ICONS.maximize}</button>
        </header>

        <!-- Mobile Pane Tabs -->
        ${!state.pdfMaximized ? `
        <div class="lg:hidden flex items-center t-sidebar t-border-b shrink-0">
          ${[['files', 'Files'], ['editor', state.editorMode === 'code' ? 'Code' : state.editorMode === 'learn' ? 'Learn' : 'Write'], ['pdf', 'Preview']].map(([k, l]) => `
            <button data-mobile-pane="${k}" class="flex-1 py-2 text-xs font-medium border-b-2 ${state.mobilePane === k ? 'border-[var(--t-accent)]' : 'border-transparent t-text-muted'}">${l}</button>
          `).join('')}
        </div>
        ` : ''}

        <div id="workspace-split" class="flex-1 flex min-h-0 min-w-0 overflow-hidden">
          <!-- Left Collapsible Rail -->
          ${!state.zenMode && !state.pdfMaximized ? `
          <div class="${state.mobilePane === 'files' ? 'flex w-full' : 'hidden'} ${state.leftPanelOpen ? 'lg:flex lg:w-60' : 'lg:flex lg:w-11'} shrink-0 t-sidebar t-border-r min-h-0">
            <div class="w-11 shrink-0 flex flex-col items-center py-2 gap-1 t-border-r">
              ${[['files', ICONS.folder, 'Files'], ['outline', ICONS.outline, 'Sections'], ['citations', ICONS.book, 'Sources'], ['notes', ICONS.comment, 'Notes']].map(([id, ic, tip]) => `
                <button data-rail="${id}" title="${tip}" class="w-8 h-8 rounded-md flex items-center justify-center ${state.leftRailTab === id && (state.leftPanelOpen || state.mobilePane === 'files') ? 't-btn-soft' : 't-btn-ghost'}">${ic}</button>
              `).join('')}
              <div class="flex-1"></div>
              <button data-nav="learn" title="Open Learn LaTeX Hub" class="w-8 h-8 rounded-md flex items-center justify-center t-text-accent hover:opacity-80">${ICONS.grad}</button>
            </div>
            <div id="left-rail-content" class="${state.leftPanelOpen || state.mobilePane === 'files' ? 'flex' : 'hidden'} flex-1 flex-col min-w-0 min-h-0 overflow-y-auto p-2.5">
              ${renderLeftRail()}
            </div>
          </div>
          ` : ''}

          <!-- Center Pane -->
          ${!state.pdfMaximized ? `
          <section id="editor-pane" style="width:${state.zenMode ? '100%' : state.splitPct + '%'}" class="${state.mobilePane === 'editor' ? 'flex flex-1 lg:flex-none' : 'hidden lg:flex'} flex-col min-w-0 min-h-0 t-content">
            <!-- File Tabs -->
            <div class="h-9 shrink-0 flex items-center t-sidebar t-border-b overflow-x-auto whitespace-nowrap">
              ${state.openTabs.filter(f => proj.files[f] !== undefined).map(f => `
                <div class="h-full flex items-center t-border-r ${f === state.activeFile ? 't-content font-medium' : 't-text-muted'}">
                  <button data-open-file="${esc(f)}" class="h-full px-3 text-xs flex items-center gap-1.5">${f === proj.mainFile ? '<span class="t-text-ochre">★</span>' : ''}${esc(f)}</button>
                  ${state.openTabs.length > 1 ? `<button data-close-tab="${esc(f)}" class="pr-2 t-text-muted">×</button>` : ''}
                </div>
              `).join('')}
              <button id="btn-add-file-tab" title="New file" class="px-2.5 h-full t-btn-ghost">${ICONS.plus}</button>
            </div>

            ${(state.editorMode === 'write' || state.editorMode === 'learn') && isTex
              ? renderBlockStudio(state.editorMode === 'learn')
              : renderCodeStudio(proj.files[state.activeFile] || '')}

            <!-- Friendly Status / Issues Drawer -->
            <div class="shrink-0 t-sidebar t-border-t">
              <div class="h-9 px-3 flex items-center gap-3">
                <button id="btn-toggle-logs" class="flex items-center gap-1.5 text-xs font-medium">${ICONS.chevronDown}<span>Checks &amp; Notes</span></button>
                <div id="log-summary-counts" class="flex items-center gap-3 text-xs"></div>
                <div class="flex-1"></div>
                ${state.logsOpen ? `
                  <div class="flex items-center gap-1 rounded p-0.5" style="background:var(--t-card);border:1px solid var(--t-border)">
                    <button data-log-tab="friendly" class="px-2 py-0.5 rounded text-xs ${state.logsTab === 'friendly' ? 't-pill-sage font-medium' : 't-text-muted'}">Friendly</button>
                    <button data-log-tab="raw" class="px-2 py-0.5 rounded text-xs ${state.logsTab === 'raw' ? 't-pill-sage font-medium' : 't-text-muted'}">Raw Log</button>
                  </div>` : ''}
              </div>
              ${state.logsOpen ? `<div id="log-drawer-body" class="h-40 overflow-y-auto px-3 pb-3 t-border-t t-content">${renderLogsBody()}</div>` : ''}
            </div>
          </section>
          ` : ''}

          ${!state.zenMode && !state.pdfMaximized ? `<div id="split-handle" class="hidden lg:block split-handle"></div>` : ''}

          <!-- Right Live Paper Preview -->
          ${!state.zenMode ? `
          <section id="pdf-pane" class="${state.pdfMaximized || state.mobilePane === 'pdf' ? 'flex flex-1' : 'hidden lg:flex lg:flex-1'} flex-col min-w-0 min-h-0 pdf-stage">
            <div class="h-9 shrink-0 px-3 flex items-center gap-2 t-sidebar t-border-b text-xs">
              <button id="btn-zoom-out" class="px-2 py-0.5 rounded t-btn-ghost">−</button>
              <span class="w-10 text-center font-mono tabular-nums">${state.pdfZoom}%</span>
              <button id="btn-zoom-in" class="px-2 py-0.5 rounded t-btn-ghost">+</button>
              <div class="h-4 w-px mx-1" style="background:var(--t-border)"></div>
              <div class="flex items-center gap-0.5 rounded p-0.5" style="background:var(--t-card);border:1px solid var(--t-border)">
                ${[['paper-white', 'Ivory'], ['paper-sepia', 'Sepia'], ['paper-night', 'Night']].map(([v, l]) => `<button data-paper-style="${v}" class="px-2 py-0.5 rounded text-xs ${state.settings.paperStyle === v ? 't-pill-sage font-medium' : 't-text-muted'}">${l}</button>`).join('')}
              </div>
              <div class="flex-1"></div>
              <button id="btn-max-pdf" title="${state.pdfMaximized ? 'Restore split view (Esc)' : 'Maximize document preview'}" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${state.pdfMaximized ? 't-pill-sage' : 't-btn-soft'} shrink-0">
                ${state.pdfMaximized ? ICONS.minimize : ICONS.maximize}
                <span>${state.pdfMaximized ? 'Restore' : 'Maximize'}</span>
              </button>
            </div>
            <div class="flex-1 overflow-auto p-4 sm:p-6 flex justify-center items-start">
              <article id="pdf-render-target" class="pdf-sheet ${state.settings.paperStyle} w-full ${state.pdfMaximized ? 'max-w-[920px]' : 'max-w-[720px]'} px-7 py-9 sm:px-12 sm:py-14" style="font-size:${(state.pdfZoom / 100) * 14}px"></article>
            </div>
          </section>
          ` : ''}
        </div>

        <footer class="h-7 shrink-0 px-3 flex items-center gap-4 text-xs t-sidebar t-border-t t-text-muted overflow-x-auto whitespace-nowrap">
          <span id="status-words">${state.wordCount.toLocaleString()} words</span>
          <span class="t-text-primary flex items-center gap-1">${ICONS.offline} Saved offline</span>
          <span class="hidden sm:inline">Mode: <strong style="color:var(--t-fg)">${state.editorMode === 'write' ? 'Write (No LaTeX)' : state.editorMode === 'learn' ? 'Learn (Live X-Ray)' : 'Code (Full LaTeX)'}</strong></span>
          <div class="flex-1"></div>
          <label class="flex items-center gap-1.5 cursor-pointer">
            <input id="toggle-autocompile" type="checkbox" ${state.settings.autoCompile ? 'checked' : ''} style="accent-color:var(--t-primary)" />
            <span>Live update</span>
          </label>
        </footer>
      `;
    }

    function renderBlockStudio(learnMode) {
      const proj = activeProject();
      const assets = Object.keys(proj.assets || {});
      return `
        <div class="flex-1 overflow-y-auto t-content">
          <div class="px-5 py-2 flex items-center justify-between gap-2 text-xs t-text-muted t-border-b">
            <span>${learnMode ? 'Showing generated LaTeX under each block.' : 'Visual mode — edits save directly as LaTeX.'}</span>
            <button data-ed-mode="${learnMode ? 'write' : 'learn'}" class="font-medium hover:underline shrink-0" style="color:var(--t-fg)">${learnMode ? 'Hide LaTeX' : 'Show LaTeX'}</button>
          </div>

          <div class="p-4 sm:p-6 max-w-3xl mx-auto space-y-2">
            <div id="block-list" class="space-y-1.5">
              ${state.blocks.map((b, idx) => renderEditableBlock(b, idx, learnMode, assets)).join('')}
            </div>

            <div class="mt-4 pt-3 flex flex-wrap items-center gap-1.5" style="border-top:1px solid var(--t-border-soft)">
              <span class="text-xs t-text-muted mr-1">Add</span>
              ${[
                ['section', 'Heading'],
                ['paragraph', 'Paragraph'],
                ['equation', 'Equation'],
                ['list', 'Bullets'],
                ['olist', 'Numbered'],
                ['table', 'Table'],
                ['figure', 'Image'],
                ['callout', 'Quote'],
                ['abstract', 'Abstract'],
                ['newpage', 'Page Break'],
              ].map(([t, l]) => `<button data-add-blk="${t}" class="px-2.5 py-1 rounded-md text-xs t-btn-soft">${l}</button>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderEditableBlock(b, idx, learnMode, assets) {
      const showXray = learnMode || !!state.peekBlockIds[b.id];
      const texPreview = showXray ? blockToTex(b) : '';
      const controls = b.type === 'preamble' ? `
        <button data-peek-blk="${b.id}" title="Peek LaTeX" class="px-2 py-1 rounded text-xs ${state.peekBlockIds[b.id] ? 't-pill-clay' : 't-btn-ghost'} flex items-center gap-1">${ICONS.eye}<span class="hidden sm:inline">LaTeX</span></button>
      ` : `
        <button data-peek-blk="${b.id}" title="See generated LaTeX" class="px-2 py-1 rounded text-xs ${state.peekBlockIds[b.id] ? 't-pill-clay' : 't-btn-ghost'} flex items-center gap-1">${ICONS.eye}<span class="hidden sm:inline">LaTeX</span></button>
        <button data-move-blk="${idx}" data-dir="-1" title="Move up" class="p-1 rounded t-btn-ghost">${ICONS.up}</button>
        <button data-move-blk="${idx}" data-dir="1" title="Move down" class="p-1 rounded t-btn-ghost">${ICONS.down}</button>
        <button data-del-blk="${idx}" title="Remove block" class="p-1 rounded t-btn-ghost hover:text-[var(--t-err)]">${ICONS.trash}</button>
      `;

      const labels = {
        preamble: 'Document Title & Details',
        abstract: 'Summary / Abstract',
        toc: 'Table of Contents (Auto)',
        section: b.level === 0 ? 'Chapter Heading' : b.level === 1 ? 'Section Heading' : 'Subheading',
        paragraph: 'Paragraph',
        list: b.ordered ? 'Numbered List' : 'Bullet List',
        equation: 'Math Equation',
        table: 'Spreadsheet Table',
        figure: 'Image / Figure',
        callout: b.kind === 'quote' ? 'Quote' : b.kind ? b.kind.charAt(0).toUpperCase() + b.kind.slice(1) : 'Note',
        code: 'Code Snippet',
        slide: 'Presentation Slide',
        input: 'Linked Chapter File',
        bibliography: 'References List (Auto)',
        newpage: 'Page Break',
        raw: 'Custom LaTeX',
      };

      let editorBody = '';
      if (b.type === 'preamble') {
        editorBody = `
          <div class="space-y-2.5">
            <input data-blk-idx="${idx}" data-blk-field="title" value="${esc(b.title || '')}" placeholder="Document title..." class="w-full px-3 py-2 rounded-lg text-base font-bold t-input" style="font-family:Georgia,serif" />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input data-blk-idx="${idx}" data-blk-field="author" value="${esc(b.author || '')}" placeholder="Author name(s)..." class="w-full px-3 py-1.5 rounded-lg text-xs t-input" />
              <input data-blk-idx="${idx}" data-blk-field="date" value="${esc(b.date || '')}" placeholder="Date (e.g., December 2026)" class="w-full px-3 py-1.5 rounded-lg text-xs t-input" />
            </div>
          </div>`;
      } else if (b.type === 'section') {
        editorBody = `
          <div class="flex items-center gap-2">
            <select data-blk-idx="${idx}" data-blk-field="level" class="px-2 py-1.5 rounded-lg text-xs t-input shrink-0">
              <option value="0" ${b.level === 0 ? 'selected' : ''}>Chapter</option>
              <option value="1" ${b.level === 1 ? 'selected' : ''}>Heading</option>
              <option value="2" ${b.level === 2 ? 'selected' : ''}>Subheading</option>
            </select>
            <input data-blk-idx="${idx}" data-blk-field="text" value="${esc(b.text || '')}" placeholder="Heading title..." class="flex-1 px-3 py-1.5 rounded-lg text-sm font-semibold t-input" style="font-family:Georgia,serif" />
          </div>`;
      } else if (b.type === 'paragraph' || b.type === 'abstract') {
        editorBody = `
          <div class="space-y-1.5">
            <div class="flex items-center gap-1">
              <button data-fmt-idx="${idx}" data-fmt="bold" title="Wrap selected text in bold" class="px-2 py-0.5 rounded text-xs font-bold t-btn-soft">B</button>
              <button data-fmt-idx="${idx}" data-fmt="italic" title="Wrap selected text in italic" class="px-2 py-0.5 rounded text-xs italic font-serif t-btn-soft">I</button>
              <button data-fmt-idx="${idx}" data-fmt="math" title="Add inline math" class="px-2 py-0.5 rounded text-xs font-mono t-btn-soft">x²</button>
              <button data-fmt-idx="${idx}" data-fmt="cite" title="Cite a source" class="px-2 py-0.5 rounded text-xs t-btn-soft">Cite</button>
            </div>
            <textarea id="blk-ta-${idx}" data-blk-idx="${idx}" data-blk-field="text" rows="${Math.min(8, Math.max(2, Math.ceil((b.text || '').length / 72)))}" placeholder="Write your paragraph here..." class="w-full px-3 py-2 rounded-lg text-sm t-input leading-relaxed resize-y">${esc(b.text || '')}</textarea>
          </div>`;
      } else if (b.type === 'list') {
        editorBody = `
          <div class="space-y-1.5">
            <div class="flex items-center gap-2 mb-1">
              <button data-list-toggle="${idx}" class="px-2 py-0.5 rounded text-xs t-btn-soft">${b.ordered ? 'Switch to Bullets •' : 'Switch to Numbered 1.'}</button>
            </div>
            ${(b.items || []).map((it, ii) => `
              <div class="flex items-center gap-2">
                <span class="text-xs font-mono t-text-muted w-4 text-right shrink-0">${b.ordered ? (ii + 1) + '.' : '•'}</span>
                <input data-list-idx="${idx}" data-item-idx="${ii}" value="${esc(it)}" placeholder="List item..." class="flex-1 px-2.5 py-1.5 rounded-lg text-xs t-input" />
                <button data-list-del="${idx}" data-item-idx="${ii}" class="p-1 rounded t-btn-ghost">×</button>
              </div>
            `).join('')}
            <button data-list-add="${idx}" class="text-xs font-medium t-text-primary hover:underline pt-1">+ Add item</button>
          </div>`;
      } else if (b.type === 'equation') {
        editorBody = `
          <div class="space-y-2">
            <div class="flex flex-wrap gap-1">
              ${MATH_CHIPS.map(c => `<button data-eq-chip="${idx}" data-chip-tex="${esc(c.tex)}" title="${esc(c.tip)}" class="px-2 py-1 rounded text-xs font-serif t-btn-soft">${esc(c.label)}</button>`).join('')}
            </div>
            <input id="eq-in-${idx}" data-blk-idx="${idx}" data-blk-field="latex" value="${esc(b.latex || '')}" placeholder="Click buttons above or type math (e.g. a^2 + b^2 = c^2)" class="w-full px-3 py-2 rounded-lg text-xs font-mono t-input" />
            <div class="px-3 py-3 rounded-lg text-center overflow-x-auto" style="background:var(--t-content);border:1px solid var(--t-border-soft)">
              <span class="tex-math" style="font-size:1.15em">${renderMathExpr(b.latex || '')}</span>
            </div>
            <label class="inline-flex items-center gap-1.5 text-xs t-text-muted cursor-pointer">
              <input data-blk-num="${idx}" type="checkbox" ${b.numbered !== false ? 'checked' : ''} style="accent-color:var(--t-primary)" /> Number this equation
            </label>
          </div>`;
      } else if (b.type === 'table') {
        const cols = (b.headers || []).length;
        editorBody = `
          <div class="space-y-2">
            <input data-blk-idx="${idx}" data-blk-field="caption" value="${esc(b.caption || '')}" placeholder="Table caption..." class="w-full px-2.5 py-1.5 rounded-lg text-xs t-input" />
            <div class="overflow-x-auto">
              <table class="w-full border-collapse text-xs">
                <thead>
                  <tr>${(b.headers || []).map((h, ci) => `<th class="p-1"><input data-tbl-h="${idx}" data-col="${ci}" value="${esc(h)}" class="w-full px-2 py-1.5 rounded font-semibold t-input" style="background:var(--t-sidebar)" /></th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${(b.rows || []).map((r, ri) => `<tr>${r.map((c, ci) => `<td class="p-1"><input data-tbl-c="${idx}" data-row="${ri}" data-col="${ci}" value="${esc(c)}" class="w-full px-2 py-1.5 rounded t-input" /></td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div class="flex flex-wrap gap-2 text-xs">
              <button data-tbl-add-row="${idx}" class="font-medium t-text-primary hover:underline">+ Add Row</button>
              <button data-tbl-add-col="${idx}" class="font-medium t-text-primary hover:underline">+ Add Column</button>
              ${cols > 2 ? `<button data-tbl-del-col="${idx}" class="t-text-muted hover:underline">Remove Last Column</button>` : ''}
            </div>
          </div>`;
      } else if (b.type === 'figure') {
        editorBody = `
          <div class="space-y-2">
            <div class="flex flex-wrap gap-2">
              <select data-blk-idx="${idx}" data-blk-field="path" class="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-lg text-xs t-input">
                ${assets.length ? assets.map(a => `<option value="${esc(a)}" ${b.path === a ? 'selected' : ''}>${esc(a)}</option>`).join('') : `<option value="${esc(b.path)}">${esc(b.path)}</option>`}
              </select>
              <label class="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs t-btn-soft">${ICONS.upload}<span>Upload</span><input type="file" accept="image/*" data-fig-upload="${idx}" class="hidden" /></label>
            </div>
            <input data-blk-idx="${idx}" data-blk-field="caption" value="${esc(b.caption || '')}" placeholder="Write a caption for this figure..." class="w-full px-2.5 py-1.5 rounded-lg text-xs t-input" />
            <label class="flex items-center gap-2 text-xs t-text-muted">Width
              <input data-blk-idx="${idx}" data-blk-field="width" type="range" min="0.4" max="1" step="0.05" value="${b.width || '0.9'}" class="flex-1" style="accent-color:var(--t-primary)" />
              <span class="font-mono w-9">${Math.round((parseFloat(b.width || '0.9')) * 100)}%</span>
            </label>
          </div>`;
      } else if (b.type === 'callout') {
        editorBody = `
          <div class="space-y-2">
            <select data-blk-idx="${idx}" data-blk-field="kind" class="px-2 py-1 rounded-lg text-xs t-input">
              ${['quote', 'definition', 'theorem', 'lemma', 'proof', 'example'].map(k => `<option value="${k}" ${b.kind === k ? 'selected' : ''}>${k.charAt(0).toUpperCase() + k.slice(1)}</option>`).join('')}
            </select>
            <textarea data-blk-idx="${idx}" data-blk-field="text" rows="2" class="w-full px-3 py-2 rounded-lg text-xs t-input resize-y">${esc(b.text || '')}</textarea>
          </div>`;
      } else if (b.type === 'slide') {
        editorBody = `
          <div class="space-y-2">
            <input data-blk-idx="${idx}" data-blk-field="title" value="${esc(b.title || '')}" placeholder="Slide title..." class="w-full px-3 py-1.5 rounded-lg text-sm font-semibold t-input" />
            <textarea data-blk-idx="${idx}" data-blk-field="text" rows="3" class="w-full px-3 py-2 rounded-lg text-xs t-input resize-y">${esc(b.text || '')}</textarea>
          </div>`;
      } else if (b.type === 'input') {
        editorBody = `<div class="flex items-center justify-between text-xs"><span class="font-mono">${esc(b.path)}</span><button data-open-file="${esc(b.path)}" class="px-2.5 py-1 rounded-lg t-btn-soft">Open Chapter</button></div>`;
      } else if (b.type === 'toc' || b.type === 'bibliography' || b.type === 'newpage') {
        editorBody = `<div class="text-xs t-text-muted">${b.type === 'toc' ? 'Automatically generated from your headings.' : b.type === 'bibliography' ? 'Automatically collects every source you cite from refs.bib.' : 'Starts the next section on a new printed page.'}</div>`;
      } else {
        editorBody = `<textarea data-blk-idx="${idx}" data-blk-field="text" rows="3" class="w-full px-3 py-2 rounded-lg text-xs font-mono t-input resize-y">${esc(b.text || '')}</textarea>`;
      }

      return `
        <div class="w-block px-3.5 py-2.5 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-medium t-text-muted">${labels[b.type] || 'Block'}</span>
            <div class="flex items-center gap-0.5">${controls}</div>
          </div>
          ${editorBody}
          ${showXray ? `
            <div class="pt-1.5 space-y-1">
              <div class="flex items-center justify-between text-xs t-text-muted">
                <span class="font-medium">LaTeX</span>
                <button data-copy-tex="${esc(texPreview)}" class="hover:underline flex items-center gap-1">${ICONS.copy} Copy</button>
              </div>
              <pre class="xray-code">${highlightLatex(texPreview)}</pre>
              <div class="text-xs t-text-muted">${esc(explainBlockLatex(b))}</div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderCodeStudio(src) {
      return `
        <div class="shrink-0 flex items-center gap-1 px-2.5 py-1.5 t-card-soft overflow-x-auto whitespace-nowrap" style="border-width:0 0 1px 0">
          <button data-ins="\\textbf{__SEL__}" class="px-2 py-1 rounded text-xs font-bold t-btn-ghost">B</button>
          <button data-ins="\\textit{__SEL__}" class="px-2 py-1 rounded text-xs italic font-serif t-btn-ghost">I</button>
          <button data-ins="\\section{__SEL__}" class="px-2 py-1 rounded text-xs t-btn-ghost">Section</button>
          <button data-ins="$__SEL__$" class="px-2 py-1 rounded text-xs font-mono t-btn-ghost">$math$</button>
          <button data-ins="\n\\begin{equation}\n  __SEL__\n\\end{equation}\n" class="px-2 py-1 rounded text-xs t-btn-ghost">Equation</button>
          <button data-ins="\n\\begin{itemize}\n  \\item __SEL__\n\\end{itemize}\n" class="px-2 py-1 rounded text-xs t-btn-ghost">List</button>
          <button data-ins="\\cite{}" class="px-2 py-1 rounded text-xs font-mono t-btn-ghost">\\cite</button>
        </div>
        <div class="tex-editor-wrap">
          ${state.settings.showLineNumbers ? `<div id="tex-gutter" class="tex-gutter" style="font-size:${state.settings.editorFontSize}px"></div>` : ''}
          <div class="tex-code-area">
            <pre id="tex-highlight" class="tex-highlight" style="font-size:${state.settings.editorFontSize}px" aria-hidden="true"></pre>
            <textarea id="tex-textarea" class="tex-textarea" style="font-size:${state.settings.editorFontSize}px" spellcheck="false" autocomplete="off">${esc(src)}</textarea>
            <div id="autocomplete-popup" class="hidden absolute left-10 bottom-4 z-30 w-72 max-w-[90%] rounded-lg shadow-xl overflow-hidden" style="background:var(--t-card-elev);border:1px solid var(--t-border)"></div>
          </div>
        </div>
      `;
    }

    function renderLeftRail() {
      const proj = activeProject();
      if (state.leftRailTab === 'files') {
        const files = Object.keys(proj.files).sort();
        const assets = Object.keys(proj.assets || {});
        return `
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider t-text-muted">Files</span>
            <button id="rail-new-file" class="p-1 rounded t-btn-ghost">${ICONS.plus}</button>
          </div>
          <div class="space-y-0.5 flex-1">
            ${files.map(f => `<div data-open-file="${esc(f)}" class="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-xs cursor-pointer ${f === state.activeFile ? 't-btn-soft font-medium' : 't-btn-ghost'}">
              ${f.endsWith('.bib') ? ICONS.book : ICONS.fileTex}<span class="truncate flex-1">${esc(f)}</span>${f === proj.mainFile ? '<span class="t-text-ochre">★</span>' : ''}
            </div>`).join('')}
            ${assets.length ? `<div class="pt-3 pb-1 text-xs font-semibold uppercase tracking-wider t-text-muted">Images</div>` : ''}
            ${assets.map(a => `<div class="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs t-text-muted">${ICONS.image}<span class="truncate">${esc(a)}</span></div>`).join('')}
          </div>
          <label class="mt-3 cursor-pointer flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-xs border border-dashed t-text-muted hover:opacity-80" style="border-color:var(--t-border)">
            ${ICONS.upload}<span>Add Image</span>
            <input id="rail-upload-img" type="file" accept="image/*" class="hidden" />
          </label>
        `;
      }
      if (state.leftRailTab === 'outline') {
        const secs = state.blocks.filter(b => b.type === 'section');
        return `
          <div class="text-xs font-semibold uppercase tracking-wider t-text-muted mb-2">Document Outline</div>
          <div class="space-y-0.5">
            ${secs.length ? secs.map(s => `<div class="px-2 py-1.5 rounded text-xs truncate" style="padding-left:${8 + s.level * 10}px">${esc(s.text)}</div>`).join('') : `<div class="text-xs t-text-muted">Add Heading blocks to build an outline.</div>`}
          </div>
        `;
      }
      if (state.leftRailTab === 'citations') {
        const bib = []; Object.entries(proj.files).forEach(([f, c]) => { if (f.endsWith('.bib')) bib.push(...parseBibtex(c)); });
        return `
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider t-text-muted">Sources (${bib.length})</span>
            <button data-nav="bib" class="text-xs t-text-accent hover:underline">Manage</button>
          </div>
          <div class="space-y-2">
            ${bib.map(e => `<div class="p-2.5 rounded-lg t-card-soft text-xs space-y-1">
              <div class="font-mono font-semibold t-text-primary">${esc(e.key)}</div>
              <div class="leading-snug">${esc(e.fields?.title || 'Untitled')}</div>
              <button data-copy-tex="\\cite{${esc(e.key)}}" class="px-2 py-0.5 rounded t-pill-sage text-xs">Copy \\cite{}</button>
            </div>`).join('')}
          </div>
        `;
      }
      const notes = proj.notes || [];
      return `
        <div class="text-xs font-semibold uppercase tracking-wider t-text-muted mb-2">Review Notes</div>
        <textarea id="new-note-text" rows="2" placeholder="Leave yourself a reminder..." class="w-full px-2.5 py-1.5 rounded-lg text-xs t-input mb-2 resize-none"></textarea>
        <button id="btn-add-note" class="w-full py-1.5 rounded-lg text-xs font-medium t-btn-primary mb-3">Save Note</button>
        <div class="space-y-2">${notes.map(n => `<div class="p-2.5 rounded-lg t-card-soft text-xs space-y-1"><div>${esc(n.text)}</div><div class="t-text-muted flex justify-between"><span>${esc(n.at)}</span><button data-del-note="${n.id}" class="hover:underline">Delete</button></div></div>`).join('')}</div>
      `;
    }

    function renderLogsBody() {
      if (state.logsTab === 'raw') return `<pre class="pt-2.5 text-xs font-mono t-text-muted whitespace-pre-wrap">${esc(state.lastLogText)}</pre>`;
      if (!state.lastDiagnostics.length) return `<div class="h-full flex items-center justify-center text-xs t-text-primary gap-1.5">${ICONS.check}<span>No issues found</span></div>`;
      return `<div class="pt-2.5 space-y-2">${state.lastDiagnostics.map((d, i) => `
        <div class="p-2.5 rounded-lg t-card flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="min-w-0 flex-1">
            <div class="font-semibold ${d.severity === 'error' ? 't-text-err' : 't-text-ochre'}">${esc(d.title)}</div>
            <div class="t-text-muted">${esc(d.msg)}</div>
          </div>
          <div class="flex items-center gap-1.5">
            ${d.line ? `<button data-jump-line="${d.line}" class="px-2 py-1 rounded t-btn-soft font-mono">Line ${d.line}</button>` : ''}
            ${d.fix ? `<button data-quick-fix="${i}" class="px-2.5 py-1 rounded t-btn-primary font-medium">${esc(d.fix.label)}</button>` : ''}
          </div>
        </div>`).join('')}</div>`;
    }

    /* ---------------- PAGE 3: INTERACTIVE LEARN LaTeX HUB ---------------- */
    function renderLearnHub() {
      const lesson = LEARN_LESSONS.find(l => l.id === state.activeLessonId) || LEARN_LESSONS[0];
      const liveComp = compileLatexSource(state.lessonCode, { mainFile: 'lesson.tex', files: { 'refs.bib': activeProject().files['refs.bib'] || '' }, assets: activeProject().assets || {} });
      const fq = state.cheatSearch.toLowerCase();
      const filteredCheat = CHEAT_SHEET.filter(c => !fq || c.goal.toLowerCase().includes(fq) || c.tex.toLowerCase().includes(fq) || c.cat.toLowerCase().includes(fq));

      return `
        <div class="max-w-5xl mx-auto p-5 sm:p-8 space-y-6">
          <div class="pb-4" style="border-bottom:1px solid var(--t-border-soft)">
            <h1 class="text-xl font-semibold tracking-tight">Learn LaTeX</h1>
            <p class="text-xs t-text-muted mt-1">Five short lessons with a live preview. Edit any example to see how commands map to output.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            ${LEARN_LESSONS.map(l => `
              <button data-sel-lesson="${l.id}" class="text-left p-3 rounded-lg transition-colors ${l.id === lesson.id ? 't-card' : 't-card-soft opacity-75 hover:opacity-100'}" style="${l.id === lesson.id ? 'border-color:var(--t-primary)' : ''}">
                <div class="text-xs t-text-muted">${esc(l.level)}</div>
                <div class="text-xs font-medium mt-1 leading-snug">${esc(l.title)}</div>
              </button>
            `).join('')}
          </div>

          <div class="rounded-lg t-card overflow-hidden">
            <div class="px-4 py-3 t-sidebar t-border-b flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="font-semibold text-sm">${esc(lesson.title)}</div>
                <div class="text-xs t-text-muted mt-0.5">${esc(lesson.why)}</div>
              </div>
              <button id="btn-lesson-reset" class="px-2.5 py-1 rounded-md text-xs t-btn-soft">Reset</button>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x" style="border-color:var(--t-border-soft)">
              <div class="p-4 space-y-3">
                <div class="text-xs font-medium t-text-muted">Source</div>
                <textarea id="lesson-textarea" rows="10" class="w-full p-3 rounded-md text-xs font-mono t-input leading-relaxed">${esc(state.lessonCode)}</textarea>
                <div class="space-y-1.5">
                  ${lesson.tips.map(([cmd, exp]) => `<div class="flex items-start gap-2 text-xs"><code class="px-1.5 py-0.5 rounded t-pill-sage font-mono shrink-0">${esc(cmd)}</code><span class="t-text-muted">${esc(exp)}</span></div>`).join('')}
                </div>
              </div>
              <div class="p-5 pdf-stage flex items-start justify-center">
                <div id="lesson-preview" class="pdf-sheet paper-white w-full p-6" style="font-size:13.5px">${liveComp.html}</div>
              </div>
            </div>
          </div>

          <div class="p-4 rounded-lg t-card space-y-3">
            <div class="font-semibold text-sm">Equation Playground</div>
            <div class="flex flex-wrap gap-1.5">
              ${MATH_CHIPS.map(c => `<button data-pg-chip="${esc(c.tex)}" title="${esc(c.tip)}" class="px-2.5 py-1 rounded-md text-xs font-serif t-btn-soft">${esc(c.label)}</button>`).join('')}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input id="pg-input" value="${esc(state.playgroundTex)}" class="px-3 py-2 rounded-md text-xs font-mono t-input" />
              <div class="px-4 py-2 rounded-md flex items-center justify-center pdf-sheet paper-white"><span id="pg-render" class="tex-math" style="font-size:1.2em">${renderMathExpr(state.playgroundTex)}</span></div>
            </div>
          </div>

          <div class="rounded-lg t-card overflow-hidden">
            <div class="px-4 py-3 t-sidebar t-border-b flex flex-wrap items-center justify-between gap-3">
              <div class="font-semibold text-sm">Command Reference</div>
              <input id="cheat-search" value="${esc(state.cheatSearch)}" placeholder="Search commands..." class="px-3 py-1.5 rounded-md text-xs t-input w-full sm:w-56" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
              ${filteredCheat.map(c => `
                <div class="p-3 rounded-lg t-card-soft flex flex-col gap-2 text-xs">
                  <div class="flex items-center justify-between">
                    <span class="font-medium">${esc(c.goal)}</span>
                    <span class="t-text-muted">${esc(c.cat)}</span>
                  </div>
                  <div class="text-sm font-serif">${c.previewHtml || c.preview}</div>
                  <pre class="xray-code" style="padding:6px 8px">${esc(c.tex)}</pre>
                  <div class="flex items-center justify-between t-text-muted mt-auto">
                    <span>${esc(c.note)}</span>
                    <button data-copy-tex="${esc(c.tex)}" class="t-text-primary font-medium hover:underline">Copy</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    /* ---------------- PAGE 4: TEMPLATES ---------------- */
    function renderTemplates() {
      const cats = ['All', ...new Set(TEMPLATES.map(t => t.category))];
      const list = TEMPLATES.filter(t => state.tplCategory === 'All' || t.category === state.tplCategory);
      return `
        <div class="max-w-5xl mx-auto p-5 sm:p-8 space-y-6">
          <div class="pb-4" style="border-bottom:1px solid var(--t-border-soft)">
            <h1 class="text-xl font-semibold tracking-tight">Templates</h1>
            <p class="text-xs t-text-muted mt-1">Starting layouts bundled locally. Opens in Write mode by default.</p>
          </div>
          <div class="flex gap-1.5 overflow-x-auto whitespace-nowrap">
            ${cats.map(c => `<button data-tpl-cat="${esc(c)}" class="px-3 py-1.5 rounded-md text-xs font-medium ${state.tplCategory === c ? 't-btn-primary' : 't-btn-soft'}">${esc(c)}</button>`).join('')}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${list.map(t => `
              <div class="rounded-lg t-card overflow-hidden flex flex-col">
                <div class="h-24 p-4 t-sidebar t-border-b flex items-center justify-center">
                  <div class="w-40 h-full rounded bg-[#FFFFFF] text-[#24201B] border border-[#DFDDD6] p-2.5 font-serif flex flex-col justify-between">
                    <div class="text-xs font-bold leading-snug line-clamp-2">${esc(t.name)}</div>
                    <div class="space-y-1 opacity-30"><div class="h-1 bg-[#666] rounded"></div><div class="h-1 bg-[#666] rounded w-3/4"></div></div>
                  </div>
                </div>
                <div class="p-4 flex-1 flex flex-col gap-2">
                  <div class="flex items-center justify-between gap-2"><span class="font-medium text-sm">${esc(t.name)}</span><span class="text-xs t-text-muted">${esc(t.category)}</span></div>
                  <p class="text-xs t-text-muted leading-relaxed">${esc(t.desc)}</p>
                  <button data-use-tpl="${t.id}" class="mt-auto pt-1.5 w-full py-1.5 rounded-md text-xs font-medium t-btn-primary">Use Template</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    /* ---------------- PAGE 5: SOURCES & IMAGES ---------------- */
    function renderBibAssets() {
      const proj = activeProject();
      const bibFile = Object.keys(proj.files).find(f => f.endsWith('.bib')) || 'refs.bib';
      const rawBib = proj.files[bibFile] || '';
      const entries = parseBibtex(rawBib).filter(e => !state.bibSearch || JSON.stringify(e).toLowerCase().includes(state.bibSearch.toLowerCase()));
      const assets = Object.entries(proj.assets || {});
      return `
        <div class="max-w-5xl mx-auto p-5 sm:p-8 space-y-5">
          <div class="flex flex-wrap items-end justify-between gap-3 pb-4" style="border-bottom:1px solid var(--t-border-soft)">
            <div>
              <h1 class="text-xl font-semibold tracking-tight">Sources</h1>
              <p class="text-xs t-text-muted mt-1">Citations and images for <strong>${esc(proj.title)}</strong>.</p>
            </div>
            <div class="flex gap-2">
              <button id="btn-export-bib" class="px-3 py-1.5 rounded-md text-xs t-btn-soft">Export .bib</button>
              <button id="btn-add-bib" class="px-3.5 py-1.5 rounded-md text-xs font-medium t-btn-primary">Add Source</button>
            </div>
          </div>
          <div class="flex gap-2 t-border-b">
            <button data-bib-tab="entries" class="px-3 py-2 text-xs font-medium border-b-2 ${state.bibTab === 'entries' ? 'border-[var(--t-primary)]' : 'border-transparent t-text-muted'}">Citations (${entries.length})</button>
            <button data-bib-tab="assets" class="px-3 py-2 text-xs font-medium border-b-2 ${state.bibTab === 'assets' ? 'border-[var(--t-primary)]' : 'border-transparent t-text-muted'}">Images (${assets.length})</button>
            <button data-bib-tab="raw" class="px-3 py-2 text-xs font-medium border-b-2 ${state.bibTab === 'raw' ? 'border-[var(--t-primary)]' : 'border-transparent t-text-muted'}">${esc(bibFile)}</button>
          </div>
          ${state.bibTab === 'entries' ? `
            <div class="space-y-2.5">
              ${entries.map(e => `<div class="p-4 rounded-lg t-card flex flex-wrap items-start justify-between gap-3 text-xs">
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="flex items-center gap-2"><span class="font-mono font-semibold t-text-primary">${esc(e.key)}</span><span class="t-text-muted">@${esc(e.type)}</span></div>
                  <div class="leading-relaxed">${formatCitation(e, state.settings.citationStyle)}</div>
                </div>
                <button data-copy-tex="\\cite{${esc(e.key)}}" class="px-2.5 py-1 rounded-md t-btn-soft">Copy \\cite{}</button>
              </div>`).join('') || `<div class="p-8 text-center text-xs t-text-muted t-card rounded-lg">No sources yet.</div>`}
            </div>
          ` : state.bibTab === 'assets' ? `
            <div class="flex justify-end"><label class="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium t-btn-primary">${ICONS.upload}<span>Upload Image</span><input id="asset-upload-input" type="file" accept="image/*" class="hidden" /></label></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${assets.map(([p, u]) => `<div class="rounded-lg t-card overflow-hidden">
                <div class="h-36 bg-[#FFFFFF] p-3 flex items-center justify-center t-border-b"><img src="${u}" alt="${esc(p)}" class="max-h-full max-w-full object-contain" /></div>
                <div class="p-3 flex items-center justify-between text-xs"><span class="font-mono truncate">${esc(p)}</span><button data-del-asset="${esc(p)}" class="p-1 t-btn-ghost">${ICONS.trash}</button></div>
              </div>`).join('')}
            </div>
          ` : `
            <textarea id="raw-bib-editor" rows="16" class="w-full p-4 rounded-lg text-xs font-mono t-input">${esc(rawBib)}</textarea>
            <button id="btn-save-raw-bib" class="px-4 py-1.5 rounded-md text-xs font-medium t-btn-primary">Save ${esc(bibFile)}</button>
          `}
        </div>
      `;
    }

    /* ---------------- PAGE 6: HISTORY ---------------- */
    function renderHistory() {
      const proj = activeProject();
      const snaps = proj.snapshots || [];
      const activeSnap = snaps.find(s => s.id === state.selectedSnapId) || snaps[0];
      const ops = activeSnap ? computeDiff(activeSnap.content, proj.files[activeSnap.file] || '') : [];
      return `
        <div class="max-w-5xl mx-auto p-5 sm:p-8 space-y-5">
          <div class="flex flex-wrap items-end justify-between gap-3 pb-4" style="border-bottom:1px solid var(--t-border-soft)">
            <div><h1 class="text-xl font-semibold tracking-tight">History</h1><p class="text-xs t-text-muted mt-1">Local checkpoints for restoring earlier drafts.</p></div>
            <button id="btn-create-snap" class="px-3.5 py-1.5 rounded-md text-xs font-medium t-btn-primary">Save Checkpoint</button>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-4 space-y-2">
              ${snaps.map(s => `<button data-sel-snap="${s.id}" class="w-full text-left p-3 rounded-lg t-card text-xs" style="${activeSnap?.id === s.id ? 'border-color:var(--t-primary)' : ''}"><div class="font-medium">${esc(s.label)}</div><div class="t-text-muted font-mono mt-1">${esc(s.at)}</div></button>`).join('') || `<div class="p-5 t-card rounded-lg text-xs t-text-muted">No checkpoints saved yet.</div>`}
            </div>
            <div class="lg:col-span-8">
              ${activeSnap ? `<div class="rounded-lg t-card overflow-hidden">
                <div class="px-4 py-2.5 t-sidebar t-border-b flex items-center justify-between text-xs"><span class="font-medium">Diff vs current</span><button id="btn-restore-snap" class="px-2.5 py-1 rounded-md t-btn-primary font-medium">Restore</button></div>
                <div class="max-h-96 overflow-auto font-mono text-xs">${ops.map(o => `<div class="flex px-3 py-0.5 ${o.type === 'add' ? 'diff-add' : o.type === 'del' ? 'diff-del' : ''}"><span class="w-5 shrink-0">${o.type === 'add' ? '+' : o.type === 'del' ? '−' : ' '}</span><span class="whitespace-pre">${esc(o.text)}</span></div>`).join('')}</div>
              </div>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    /* ---------------- PAGE 7: ENGINES ---------------- */
    function renderToolchain() {
      const engines = [
        { name: 'Tectonic Engine (Built-in)', tag: 'Default', desc: 'Self-contained engine with automatic local package caching.' },
        { name: 'TeX Live 2026', tag: 'System', desc: 'Full pdflatex, xelatex, and lualatex support.' },
        { name: 'MiKTeX / MacTeX', tag: 'System', desc: 'Detected automatically on Windows and macOS.' },
      ];
      return `
        <div class="max-w-5xl mx-auto p-5 sm:p-8 space-y-6">
          <div class="pb-4" style="border-bottom:1px solid var(--t-border-soft)"><h1 class="text-xl font-semibold tracking-tight">Engines</h1><p class="text-xs t-text-muted mt-1">Select a local TeX engine and manage cached packages.</p></div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            ${engines.map(en => `<button data-set-engine="${esc(en.name)}" class="text-left p-4 rounded-lg t-card space-y-1" style="${state.settings.engine === en.name ? 'border-color:var(--t-primary)' : ''}">
              <div class="font-medium text-sm flex items-center justify-between">${esc(en.name)}${state.settings.engine === en.name ? '<span class="w-2 h-2 rounded-full" style="background:var(--t-primary)"></span>' : ''}</div>
              <div class="text-xs t-text-muted">${esc(en.tag)}</div>
              <p class="text-xs t-text-muted leading-relaxed pt-1">${esc(en.desc)}</p>
            </button>`).join('')}
          </div>
          <div class="rounded-lg t-card overflow-hidden">
            <div class="px-4 py-3 t-sidebar t-border-b font-medium text-sm">Package Cache</div>
            <div class="divide-y" style="border-color:var(--t-border-soft)">
              ${state.packages.map(p => `<div class="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
                <div class="min-w-0"><span class="font-mono font-medium">${esc(p.name)}</span> <span class="t-text-muted ml-2">${esc(p.desc)}</span></div>
                <button data-toggle-pkg="${esc(p.name)}" class="px-2.5 py-1 rounded-md shrink-0 ${p.cached ? 't-pill-sage' : 't-btn-soft'}">${p.cached ? 'Cached' : 'Cache'}</button>
              </div>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    /* ---------------- PAGE 8: SETTINGS ---------------- */
    function renderSettings() {
      const cur = normalizeTheme(state.settings.theme);
      return `
        <div class="max-w-4xl mx-auto p-5 sm:p-8 space-y-6">
          <div class="pb-4" style="border-bottom:1px solid var(--t-border-soft)">
            <h1 class="text-xl font-semibold tracking-tight">Settings</h1>
            <p class="text-xs t-text-muted mt-1">Appearance, default editor mode, and local backup.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-5 rounded-lg t-card space-y-4 text-xs">
              <div class="font-medium text-sm">Appearance</div>
              <div class="grid grid-cols-3 gap-2">
                <button data-set-theme="warm" class="p-3 rounded-lg text-left border transition-colors" style="background:#F3EDE2;color:#2A231C;border-color:${cur === 'warm' ? '#3A5A42' : '#D6CBB7'};${cur === 'warm' ? 'box-shadow:0 0 0 1px #3A5A42' : ''}">
                  <div class="font-medium">Warm</div><div class="opacity-65 mt-0.5">Linen</div>
                </button>
                <button data-set-theme="light" class="p-3 rounded-lg text-left border transition-colors" style="background:#FFFFFF;color:#1E1E1C;border-color:${cur === 'light' ? '#2F5038' : '#DDDCD6'};${cur === 'light' ? 'box-shadow:0 0 0 1px #2F5038' : ''}">
                  <div class="font-medium">Light</div><div class="opacity-65 mt-0.5">Paper</div>
                </button>
                <button data-set-theme="dark" class="p-3 rounded-lg text-left border transition-colors" style="background:#1D1B18;color:#ECE7DE;border-color:${cur === 'dark' ? '#729B79' : '#38332C'};${cur === 'dark' ? 'box-shadow:0 0 0 1px #729B79' : ''}">
                  <div class="font-medium">Dark</div><div class="opacity-65 mt-0.5">Low light</div>
                </button>
              </div>
              <label class="block space-y-1"><span class="font-medium">Default Editor Mode</span>
                <select id="set-default-mode" class="w-full px-3 py-2 rounded-md t-input">
                  <option value="write" ${state.settings.defaultMode === 'write' ? 'selected' : ''}>Write (Visual)</option>
                  <option value="learn" ${state.settings.defaultMode === 'learn' ? 'selected' : ''}>Learn (Visual + LaTeX)</option>
                  <option value="code" ${state.settings.defaultMode === 'code' ? 'selected' : ''}>Code (LaTeX source)</option>
                </select>
              </label>
            </div>
            <div class="p-5 rounded-lg t-card space-y-4 text-xs">
              <div class="font-medium text-sm">Preferences</div>
              <label class="block space-y-1"><span class="font-medium">Citation Style</span>
                <select id="set-cite-style" class="w-full px-3 py-2 rounded-md t-input">
                  <option value="IEEE" ${state.settings.citationStyle === 'IEEE' ? 'selected' : ''}>IEEE ([1])</option>
                  <option value="APA" ${state.settings.citationStyle === 'APA' ? 'selected' : ''}>APA (Author, Year)</option>
                  <option value="MLA" ${state.settings.citationStyle === 'MLA' ? 'selected' : ''}>MLA</option>
                </select>
              </label>
              <label class="flex items-center justify-between"><span>Live preview updates</span><input id="set-autocompile" type="checkbox" ${state.settings.autoCompile ? 'checked' : ''} style="accent-color:var(--t-primary)" /></label>
              <div class="flex flex-wrap gap-2 pt-1">
                <button id="btn-backup-all" class="px-3 py-1.5 rounded-md t-btn-soft font-medium">Export Backup</button>
                <button id="btn-reset-demo" class="px-3 py-1.5 rounded-md t-pill-err font-medium">Reset Data</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    /* =====================================================================
       8. MODALS & ACTIONS
       ===================================================================== */
    function closeModal() { document.getElementById('modal-root').innerHTML = ''; }
    function openModal(title, bodyHtml, onMount, maxW = 'max-w-lg') {
      document.getElementById('modal-root').innerHTML = `
        <div id="modal-bg" class="fixed inset-0 z-[80] bg-black/45 flex items-center justify-center p-4">
          <div class="w-full ${maxW} max-h-[86vh] flex flex-col rounded-2xl t-card shadow-2xl overflow-hidden">
            <div class="px-4 py-3 t-sidebar t-border-b flex items-center justify-between">
              <span class="font-bold text-sm" style="font-family:Georgia,serif">${esc(title)}</span>
              <button id="modal-x" class="p-1 rounded t-btn-ghost">${ICONS.x}</button>
            </div>
            <div class="p-4 overflow-y-auto flex-1">${bodyHtml}</div>
          </div>
        </div>`;
      document.getElementById('modal-bg').addEventListener('click', e => { if (e.target.id === 'modal-bg') closeModal(); });
      document.getElementById('modal-x').addEventListener('click', closeModal);
      if (onMount) onMount();
    }

    function openNewProjectModal() {
      openModal('New Tectonic Document', `
        <form id="np-form" class="space-y-4 text-xs">
          <label class="block space-y-1"><span class="font-medium">Document Name</span>
            <input id="np-title" required placeholder="e.g., Field Report or Thesis Chapter" class="w-full px-3 py-2 rounded-lg t-input" />
          </label>
          <label class="block space-y-1"><span class="font-medium">Starting Template</span>
            <select id="np-tpl" class="w-full px-3 py-2 rounded-lg t-input">
              ${TEMPLATES.map(t => `<option value="${t.id}">${esc(t.name)} (${esc(t.category)})</option>`).join('')}
            </select>
          </label>
          <div class="flex justify-end gap-2 pt-2">
            <button type="submit" class="px-4 py-2 rounded-lg font-semibold t-btn-primary">Create &amp; Start Writing</button>
          </div>
        </form>
      `, () => {
        document.getElementById('np-form').addEventListener('submit', e => {
          e.preventDefault();
          const title = document.getElementById('np-title').value.trim() || 'Untitled';
          const tpl = TEMPLATES.find(t => t.id === document.getElementById('np-tpl').value) || TEMPLATES[1];
          const p = {
            id: 'proj-' + Date.now(), title, tags: [...tpl.tags], starred: false, mainFile: 'main.tex', updatedAt: Date.now(),
            files: JSON.parse(JSON.stringify(tpl.files)), assets: JSON.parse(JSON.stringify(tpl.assets || {})), notes: [], snapshots: [],
          };
          state.projects.unshift(p);
          openProject(p.id, 'write');
          closeModal();
          toast(`Created "${title}"`, 'success');
        });
      });
    }

    function openAddBibModal() {
      openModal('Add a Source / Citation', `
        <form id="bib-form" class="space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-3">
            <select id="bf-type" class="px-2.5 py-2 rounded-lg t-input"><option value="article">Article</option><option value="book">Book</option><option value="inproceedings">Conference</option></select>
            <input id="bf-key" required placeholder="Short key (e.g. smith2026)" class="px-2.5 py-2 rounded-lg font-mono t-input" />
          </div>
          <input id="bf-title" required placeholder="Title" class="w-full px-2.5 py-2 rounded-lg t-input" />
          <input id="bf-author" required placeholder="Author(s)" class="w-full px-2.5 py-2 rounded-lg t-input" />
          <div class="grid grid-cols-2 gap-3">
            <input id="bf-venue" placeholder="Journal / Publisher" class="px-2.5 py-2 rounded-lg t-input" />
            <input id="bf-year" value="2026" class="px-2.5 py-2 rounded-lg t-input" />
          </div>
          <button type="submit" class="w-full py-2 rounded-lg font-semibold t-btn-primary">Add Source</button>
        </form>
      `, () => {
        document.getElementById('bib-form').addEventListener('submit', e => {
          e.preventDefault();
          const proj = activeProject();
          const bibFile = Object.keys(proj.files).find(f => f.endsWith('.bib')) || 'refs.bib';
          const key = document.getElementById('bf-key').value.trim().replace(/\s+/g, '');
          const type = document.getElementById('bf-type').value;
          const vf = type === 'book' ? 'publisher' : type === 'inproceedings' ? 'booktitle' : 'journal';
          proj.files[bibFile] = (proj.files[bibFile] || '').trim() + `\n\n@${type}{${key},\n  author = {${document.getElementById('bf-author').value.trim()}},\n  title = {${document.getElementById('bf-title').value.trim()}},\n  ${vf} = {${document.getElementById('bf-venue').value.trim()}},\n  year = {${document.getElementById('bf-year').value.trim()}}\n}\n`;
          saveState(); closeModal(); render(); toast(`Added source "${key}"`, 'success');
        });
      });
    }

    function openCommandPalette() {
      const actions = [
        { label: 'Editor: Write mode (visual)', run: () => { state.page = 'editor'; state.editorMode = 'write'; loadBlocksFromActiveFile(); render(); } },
        { label: 'Editor: Learn mode (visual + LaTeX)', run: () => { state.page = 'editor'; state.editorMode = 'learn'; loadBlocksFromActiveFile(); render(); } },
        { label: 'Editor: Code mode (LaTeX source)', run: () => { state.page = 'editor'; state.editorMode = 'code'; render(); } },
        { label: 'View: Maximize document preview', run: () => { state.page = 'editor'; state.zenMode = false; state.pdfMaximized = true; render(); } },
        { label: 'View: Maximize editor', run: () => { state.page = 'editor'; state.pdfMaximized = false; state.zenMode = true; render(); } },
        { label: 'View: Restore split view', run: () => { state.page = 'editor'; state.zenMode = false; state.pdfMaximized = false; render(); } },
        { label: 'Theme: Warm', run: () => setTheme('warm') },
        { label: 'Theme: Light', run: () => setTheme('light') },
        { label: 'Theme: Dark', run: () => setTheme('dark') },
        { label: 'Open Learn LaTeX', run: () => { state.page = 'learn'; render(); } },
        { label: 'New Document', run: openNewProjectModal },
        { label: 'Documents', run: () => { state.page = 'dashboard'; render(); } },
        { label: 'Sources', run: () => { state.page = 'bib'; render(); } },
        { label: 'Settings', run: () => { state.page = 'settings'; render(); } },
      ];
      openModal('Quick Actions', `<div class="space-y-2"><input id="cp-in" placeholder="Search actions..." class="w-full px-3 py-2 rounded-lg text-xs t-input" /><div id="cp-list" class="divide-y" style="border-color:var(--t-border-soft)"></div></div>`, () => {
        const inp = document.getElementById('cp-in'), list = document.getElementById('cp-list');
        const draw = () => {
          const q = inp.value.toLowerCase();
          const hits = actions.filter(a => a.label.toLowerCase().includes(q));
          list.innerHTML = hits.map((a, i) => `<button data-cp="${i}" class="w-full text-left px-3 py-2 text-xs t-btn-ghost">${esc(a.label)}</button>`).join('');
          list.querySelectorAll('[data-cp]').forEach(b => b.addEventListener('click', () => { const fn = hits[parseInt(b.getAttribute('data-cp'), 10)].run; closeModal(); fn(); }));
        };
        draw(); inp.addEventListener('input', draw); setTimeout(() => inp.focus(), 20);
      });
    }

    function openProject(id, mode = null) {
      const p = state.projects.find(x => x.id === id); if (!p) return;
      state.activeProjectId = p.id;
      state.activeFile = p.mainFile || Object.keys(p.files)[0];
      state.openTabs = [state.activeFile];
      state.editorMode = mode || state.settings.defaultMode || 'write';
      state.page = 'editor';
      state.mobilePane = 'editor';
      loadBlocksFromActiveFile();
      runCompile(true);
      saveState();
      render();
    }

    function handleQuickFix(idx) {
      const d = state.lastDiagnostics[idx]; if (!d || !d.fix) return;
      const proj = activeProject();
      if (d.fix.action === 'open_bib') { state.page = 'bib'; render(); return; }
      if (d.fix.action === 'close_env') proj.files[d.file] = (proj.files[d.file] || '') + `\n\\end{${d.fix.env}}\n`;
      if (d.fix.action === 'append_dollar') { const lns = (proj.files[d.file] || '').split('\n'); if (lns[d.fix.line - 1] !== undefined) lns[d.fix.line - 1] += '$'; proj.files[d.file] = lns.join('\n'); }
      saveState(); loadBlocksFromActiveFile(); runCompile(true); render(); toast('Issue fixed', 'success');
    }

    function jumpToLine(lineNum) {
      const ta = document.getElementById('tex-textarea'); if (!ta) return;
      const lines = ta.value.split('\n');
      let pos = 0; for (let i = 0; i < Math.min(lineNum - 1, lines.length - 1); i++) pos += lines[i].length + 1;
      ta.focus(); ta.setSelectionRange(pos, pos + (lines[lineNum - 1]?.length || 0));
    }

    function updateCodeOverlay() {
      const ta = document.getElementById('tex-textarea'), hl = document.getElementById('tex-highlight'), gt = document.getElementById('tex-gutter');
      if (!ta) return;
      const errLines = new Set(state.lastDiagnostics.filter(d => d.severity === 'error' && d.file === state.activeFile).map(d => d.line));
      if (hl) hl.innerHTML = highlightLatex(ta.value, errLines);
      if (gt) gt.innerHTML = Array.from({ length: ta.value.split('\n').length }, (_, i) => `<div>${i + 1}</div>`).join('');
    }

    function insertInCode(snippet) {
      const ta = document.getElementById('tex-textarea'); if (!ta) return;
      const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e);
      const txt = snippet.replace('__SEL__', sel || 'text');
      const next = ta.value.slice(0, s) + txt + ta.value.slice(e);
      ta.value = next; activeProject().files[state.activeFile] = next; saveState();
      ta.focus(); ta.setSelectionRange(s + txt.length, s + txt.length);
      updateCodeOverlay(); scheduleCompile();
    }

    /* =====================================================================
       9. EVENT BINDINGS
       ===================================================================== */
    function bindNavAndCopy() {
      document.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => {
        const t = b.getAttribute('data-nav'); state.page = t;
        if (t === 'editor') { loadBlocksFromActiveFile(); runCompile(true); }
        render();
      }));
      document.querySelectorAll('[data-copy-tex]').forEach(b => b.addEventListener('click', () => {
        const t = b.getAttribute('data-copy-tex');
        navigator.clipboard?.writeText(t).catch(() => {});
        toast('Copied LaTeX', 'success');
      }));
      document.querySelectorAll('[data-set-theme]').forEach(b => b.addEventListener('click', () => {
        setTheme(b.getAttribute('data-set-theme'));
      }));
    }

    function bindShellEvents() {
      bindNavAndCopy();
      document.getElementById('btn-new-proj-dash')?.addEventListener('click', openNewProjectModal);
      document.getElementById('dash-search')?.addEventListener('input', e => { state.dashSearch = e.target.value; render(); const el = document.getElementById('dash-search'); el?.focus(); el?.setSelectionRange(el.value.length, el.value.length); });
      document.querySelectorAll('[data-dash-filter]').forEach(b => b.addEventListener('click', () => { state.dashFilter = b.getAttribute('data-dash-filter'); render(); }));
      document.querySelectorAll('[data-open-proj]').forEach(c => c.addEventListener('click', () => openProject(c.getAttribute('data-open-proj'))));
      document.querySelectorAll('[data-star-proj]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const p = state.projects.find(x => x.id === b.getAttribute('data-star-proj')); if (p) { p.starred = !p.starred; saveState(); render(); } }));
      document.querySelectorAll('[data-del-proj]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (state.projects.length <= 1) return; state.projects = state.projects.filter(x => x.id !== b.getAttribute('data-del-proj')); saveState(); render(); }));
      document.getElementById('import-file-input')?.addEventListener('change', e => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          const p = { id: 'proj-' + Date.now(), title: f.name.replace(/\.(tex|bib|txt)$/i, ''), tags: ['imported'], starred: false, mainFile: f.name, updatedAt: Date.now(), files: { [f.name]: r.result, 'refs.bib': '' }, assets: {}, notes: [], snapshots: [] };
          state.projects.unshift(p); openProject(p.id, 'write'); toast(`Imported ${f.name}`, 'success');
        };
        r.readAsText(f);
      });

      // Learn Hub
      document.querySelectorAll('[data-sel-lesson]').forEach(b => b.addEventListener('click', () => {
        const l = LEARN_LESSONS.find(x => x.id === b.getAttribute('data-sel-lesson'));
        if (l) { state.activeLessonId = l.id; state.lessonCode = l.tex; render(); }
      }));
      document.getElementById('btn-lesson-reset')?.addEventListener('click', () => {
        const l = LEARN_LESSONS.find(x => x.id === state.activeLessonId); if (l) { state.lessonCode = l.tex; render(); }
      });
      document.getElementById('lesson-textarea')?.addEventListener('input', e => {
        state.lessonCode = e.target.value;
        const res = compileLatexSource(state.lessonCode, { mainFile: 'lesson.tex', files: { 'refs.bib': activeProject().files['refs.bib'] || '' }, assets: activeProject().assets || {} });
        const pv = document.getElementById('lesson-preview'); if (pv) pv.innerHTML = res.html;
      });
      document.querySelectorAll('[data-pg-chip]').forEach(b => b.addEventListener('click', () => {
        state.playgroundTex = (state.playgroundTex + ' ' + b.getAttribute('data-pg-chip')).trim();
        const inp = document.getElementById('pg-input'); if (inp) inp.value = state.playgroundTex;
        const r = document.getElementById('pg-render'); if (r) r.innerHTML = renderMathExpr(state.playgroundTex);
      }));
      document.getElementById('pg-input')?.addEventListener('input', e => {
        state.playgroundTex = e.target.value;
        const r = document.getElementById('pg-render'); if (r) r.innerHTML = renderMathExpr(state.playgroundTex);
      });
      document.getElementById('cheat-search')?.addEventListener('input', e => { state.cheatSearch = e.target.value; render(); const el = document.getElementById('cheat-search'); el?.focus(); el?.setSelectionRange(el.value.length, el.value.length); });

      // Templates
      document.querySelectorAll('[data-tpl-cat]').forEach(b => b.addEventListener('click', () => { state.tplCategory = b.getAttribute('data-tpl-cat'); render(); }));
      document.querySelectorAll('[data-use-tpl]').forEach(b => b.addEventListener('click', () => {
        const t = TEMPLATES.find(x => x.id === b.getAttribute('data-use-tpl')); if (!t) return;
        const p = { id: 'proj-' + Date.now(), title: t.name, tags: [...t.tags], starred: false, mainFile: 'main.tex', updatedAt: Date.now(), files: JSON.parse(JSON.stringify(t.files)), assets: JSON.parse(JSON.stringify(t.assets || {})), notes: [], snapshots: [] };
        state.projects.unshift(p); openProject(p.id, 'write'); toast(`Started "${t.name}"`, 'success');
      }));

      // Bib & Assets
      document.querySelectorAll('[data-bib-tab]').forEach(b => b.addEventListener('click', () => { state.bibTab = b.getAttribute('data-bib-tab'); render(); }));
      document.getElementById('btn-add-bib')?.addEventListener('click', openAddBibModal);
      document.getElementById('btn-export-bib')?.addEventListener('click', () => { const p = activeProject(); const f = Object.keys(p.files).find(k => k.endsWith('.bib')) || 'refs.bib'; downloadText(f, p.files[f] || ''); });
      document.getElementById('asset-upload-input')?.addEventListener('change', e => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader(); r.onload = () => { const p = activeProject(); p.assets['figures/' + f.name.replace(/[^a-zA-Z0-9._-]/g, '_')] = r.result; saveState(); render(); toast('Image uploaded', 'success'); }; r.readAsDataURL(f);
      });
      document.querySelectorAll('[data-del-asset]').forEach(b => b.addEventListener('click', () => { delete activeProject().assets[b.getAttribute('data-del-asset')]; saveState(); render(); }));
      document.getElementById('btn-save-raw-bib')?.addEventListener('click', () => { const p = activeProject(); const f = Object.keys(p.files).find(k => k.endsWith('.bib')) || 'refs.bib'; p.files[f] = document.getElementById('raw-bib-editor').value; saveState(); toast('Saved bibliography', 'success'); });

      // History
      document.getElementById('btn-create-snap')?.addEventListener('click', () => {
        const p = activeProject(); if (!p.snapshots) p.snapshots = [];
        const id = 'snap-' + Date.now();
        p.snapshots.unshift({ id, label: `Checkpoint (${state.activeFile})`, at: new Date().toLocaleString(), file: state.activeFile, content: p.files[state.activeFile] || '' });
        state.selectedSnapId = id; saveState(); render(); toast('Checkpoint saved', 'success');
      });
      document.querySelectorAll('[data-sel-snap]').forEach(b => b.addEventListener('click', () => { state.selectedSnapId = b.getAttribute('data-sel-snap'); render(); }));
      document.getElementById('btn-restore-snap')?.addEventListener('click', () => {
        const p = activeProject(); const s = (p.snapshots || []).find(x => x.id === state.selectedSnapId) || p.snapshots?.[0];
        if (s) { p.files[s.file] = s.content; saveState(); openProject(p.id); toast('Snapshot restored', 'success'); }
      });

      // Toolchain
      document.querySelectorAll('[data-set-engine]').forEach(b => b.addEventListener('click', () => { state.settings.engine = b.getAttribute('data-set-engine'); saveState(); render(); }));
      document.querySelectorAll('[data-toggle-pkg]').forEach(b => b.addEventListener('click', () => { const pkg = state.packages.find(x => x.name === b.getAttribute('data-toggle-pkg')); if (pkg) { pkg.cached = !pkg.cached; saveState(); render(); } }));

      // Settings
      document.getElementById('set-default-mode')?.addEventListener('change', e => { state.settings.defaultMode = e.target.value; saveState(); toast('Default mode updated', 'info'); });
      document.getElementById('set-cite-style')?.addEventListener('change', e => { state.settings.citationStyle = e.target.value; saveState(); });
      document.getElementById('set-autocompile')?.addEventListener('change', e => { state.settings.autoCompile = e.target.checked; saveState(); });
      document.getElementById('btn-backup-all')?.addEventListener('click', () => downloadText('tectonic-backup.json', JSON.stringify({ projects: state.projects, settings: state.settings }, null, 2), 'application/json'));
      document.getElementById('btn-reset-demo')?.addEventListener('click', () => { try { localStorage.removeItem(STORAGE_KEY); } catch (e) {} state.projects = buildSeedProjects(); state.settings = { ...DEFAULT_SETTINGS }; state.activeProjectId = state.projects[0].id; saveState(); render(); toast('Data reset', 'info'); });
    }

    function bindEditorEvents() {
      bindNavAndCopy();
      const proj = activeProject();

      document.getElementById('btn-toggle-left')?.addEventListener('click', () => { state.leftPanelOpen = !state.leftPanelOpen; render(); });
      document.getElementById('btn-zen')?.addEventListener('click', () => { state.zenMode = !state.zenMode; render(); });
      document.getElementById('btn-cmd-palette')?.addEventListener('click', openCommandPalette);
      document.getElementById('btn-compile')?.addEventListener('click', () => {
        if (state.editorMode !== 'code' && state.activeFile.endsWith('.tex')) syncBlocksToFileAndCompile(false);
        else runCompile(false);
        toast(`Updated in ${state.compileTimeMs} ms`, state.compileStatus === 'errors' ? 'error' : 'success');
      });
      document.getElementById('btn-export-pdf')?.addEventListener('click', () => {
        document.getElementById('print-container').innerHTML = `<div class="pdf-sheet paper-white" style="padding:20px">${state.lastCompiledHtml}</div>`;
        window.print();
      });
      document.getElementById('proj-title-inline')?.addEventListener('change', e => { proj.title = e.target.value.trim() || 'Untitled'; saveState(); });

      // Mode switcher: Write | Learn | Code
      document.querySelectorAll('[data-ed-mode]').forEach(b => b.addEventListener('click', () => {
        const next = b.getAttribute('data-ed-mode');
        if (state.editorMode === 'code' && (next === 'write' || next === 'learn')) {
          loadBlocksFromActiveFile();
        } else if ((state.editorMode === 'write' || state.editorMode === 'learn') && next === 'code' && state.activeFile.endsWith('.tex')) {
          proj.files[state.activeFile] = serializeBlocksToTex(state.blocks, state._hasDocWrapper);
          saveState();
        }
        state.editorMode = next;
        render();
      }));

      document.querySelectorAll('[data-mobile-pane]').forEach(b => b.addEventListener('click', () => { state.mobilePane = b.getAttribute('data-mobile-pane'); render(); }));
      document.querySelectorAll('[data-rail]').forEach(b => b.addEventListener('click', () => {
        const id = b.getAttribute('data-rail');
        if (state.leftRailTab === id && state.mobilePane !== 'files') state.leftPanelOpen = !state.leftPanelOpen;
        else { state.leftRailTab = id; state.leftPanelOpen = true; }
        render();
      }));

      // Files & tabs
      document.querySelectorAll('[data-open-file]').forEach(el => el.addEventListener('click', () => {
        const f = el.getAttribute('data-open-file');
        state.activeFile = f;
        if (!state.openTabs.includes(f)) state.openTabs.push(f);
        loadBlocksFromActiveFile();
        state.mobilePane = 'editor';
        render();
      }));
      document.querySelectorAll('[data-close-tab]').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        const f = b.getAttribute('data-close-tab');
        state.openTabs = state.openTabs.filter(x => x !== f);
        if (state.activeFile === f) { state.activeFile = state.openTabs[0] || proj.mainFile; loadBlocksFromActiveFile(); }
        render();
      }));
      const addFile = () => {
        openModal('New File', `<form id="nf-f" class="space-y-3 text-xs"><input id="nf-p" required placeholder="sections/chapter2.tex" class="w-full px-3 py-2 rounded-lg font-mono t-input" /><button type="submit" class="w-full py-2 rounded-lg font-semibold t-btn-primary">Create File</button></form>`, () => {
          document.getElementById('nf-f').addEventListener('submit', e => {
            e.preventDefault();
            let p = document.getElementById('nf-p').value.trim(); if (!p.includes('.')) p += '.tex';
            proj.files[p] = p.endsWith('.bib') ? '' : `\\section{New Section}\nStart writing here.\n`;
            state.activeFile = p; state.openTabs.push(p); loadBlocksFromActiveFile(); saveState(); closeModal(); render();
          });
        });
      };
      document.getElementById('rail-new-file')?.addEventListener('click', addFile);
      document.getElementById('btn-add-file-tab')?.addEventListener('click', addFile);
      document.getElementById('rail-upload-img')?.addEventListener('change', e => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader(); r.onload = () => { proj.assets['figures/' + f.name.replace(/[^a-zA-Z0-9._-]/g, '_')] = r.result; saveState(); render(); toast('Added image to project', 'success'); }; r.readAsDataURL(f);
      });
      document.querySelectorAll('[data-fig-upload]').forEach(inp => inp.addEventListener('change', e => {
        const f = e.target.files?.[0]; if (!f) return;
        const bi = parseInt(inp.getAttribute('data-fig-upload'), 10);
        const r = new FileReader();
        r.onload = () => {
          const path = 'figures/' + f.name.replace(/[^a-zA-Z0-9._-]/g, '_');
          if (!proj.assets) proj.assets = {};
          proj.assets[path] = r.result;
          if (state.blocks[bi]) state.blocks[bi].path = path;
          syncBlocksToFileAndCompile(); render(); toast('Uploaded image to figure', 'success');
        };
        r.readAsDataURL(f);
      }));
      document.getElementById('btn-add-note')?.addEventListener('click', () => {
        const t = document.getElementById('new-note-text')?.value.trim(); if (!t) return;
        if (!proj.notes) proj.notes = []; proj.notes.unshift({ id: 'n-' + Date.now(), text: t, at: 'Just now' });
        saveState(); render();
      });
      document.querySelectorAll('[data-del-note]').forEach(b => b.addEventListener('click', () => { proj.notes = (proj.notes || []).filter(x => x.id !== b.getAttribute('data-del-note')); saveState(); render(); }));

      // Block Editor Controls (Write & Learn modes)
      document.querySelectorAll('[data-peek-blk]').forEach(b => b.addEventListener('click', () => {
        const id = b.getAttribute('data-peek-blk');
        state.peekBlockIds[id] = !state.peekBlockIds[id];
        render();
      }));
      document.querySelectorAll('[data-move-blk]').forEach(b => b.addEventListener('click', () => {
        const idx = parseInt(b.getAttribute('data-move-blk'), 10);
        const dir = parseInt(b.getAttribute('data-dir'), 10);
        const target = idx + dir;
        if (target < 0 || target >= state.blocks.length || state.blocks[target].type === 'preamble') return;
        const tmp = state.blocks[idx]; state.blocks[idx] = state.blocks[target]; state.blocks[target] = tmp;
        syncBlocksToFileAndCompile(); render();
      }));
      document.querySelectorAll('[data-del-blk]').forEach(b => b.addEventListener('click', () => {
        state.blocks.splice(parseInt(b.getAttribute('data-del-blk'), 10), 1);
        syncBlocksToFileAndCompile(); render();
      }));
      document.querySelectorAll('[data-add-blk]').forEach(b => b.addEventListener('click', () => {
        const t = b.getAttribute('data-add-blk');
        const map = {
          section: { id: uid(), type: 'section', level: 1, text: 'New Section' },
          paragraph: { id: uid(), type: 'paragraph', text: 'Write your thoughts clearly here.' },
          equation: { id: uid(), type: 'equation', latex: '\\frac{a + b}{2}', numbered: true, label: '' },
          list: { id: uid(), type: 'list', ordered: false, items: ['First point', 'Second point'] },
          olist: { id: uid(), type: 'list', ordered: true, items: ['Step one', 'Step two'] },
          table: { id: uid(), type: 'table', caption: 'Summary Table', headers: ['Item', 'Value', 'Notes'], rows: [['Alpha', '12', 'Good'], ['Beta', '18', 'Better']], label: '' },
          figure: { id: uid(), type: 'figure', path: Object.keys(proj.assets || {})[0] || 'figures/arch.svg', width: '0.9', caption: 'Figure caption.', label: '' },
          callout: { id: uid(), type: 'callout', kind: 'quote', text: 'A clear quote or highlighted note.' },
          abstract: { id: uid(), type: 'abstract', text: 'Short summary of your document.' },
          newpage: { id: uid(), type: 'newpage' },
        };
        if (map[t]) { state.blocks.push(map[t]); syncBlocksToFileAndCompile(); render(); toast(`Added ${t} block`, 'success'); }
      }));

      document.querySelectorAll('[data-blk-idx]').forEach(el => {
        const ev = (el.tagName === 'SELECT' || el.type === 'range') ? 'input' : 'input';
        el.addEventListener(ev, () => {
          const idx = parseInt(el.getAttribute('data-blk-idx'), 10);
          const f = el.getAttribute('data-blk-field');
          if (!state.blocks[idx]) return;
          state.blocks[idx][f] = f === 'level' ? parseInt(el.value, 10) : el.value;
          proj.files[state.activeFile] = serializeBlocksToTex(state.blocks, state._hasDocWrapper);
          proj.updatedAt = Date.now();
          saveState();
          // Update inline equation preview live without losing focus
          if (state.blocks[idx].type === 'equation' && f === 'latex') {
            const box = el.closest('.w-block')?.querySelector('.tex-math');
            if (box) box.innerHTML = renderMathExpr(el.value);
          }
          // Update Learn mode X-Ray live without losing focus
          const xray = el.closest('.w-block')?.querySelector('.xray-code');
          if (xray) xray.innerHTML = highlightLatex(blockToTex(state.blocks[idx]));
          scheduleCompile();
        });
      });

      document.querySelectorAll('[data-blk-num]').forEach(cb => cb.addEventListener('change', () => {
        const idx = parseInt(cb.getAttribute('data-blk-num'), 10);
        state.blocks[idx].numbered = cb.checked; syncBlocksToFileAndCompile(); render();
      }));
      document.querySelectorAll('[data-eq-chip]').forEach(btn => btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-eq-chip'), 10);
        const inp = document.getElementById(`eq-in-${idx}`);
        const tex = btn.getAttribute('data-chip-tex');
        if (inp) {
          const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? inp.value.length;
          inp.value = inp.value.slice(0, s) + tex + inp.value.slice(e);
          state.blocks[idx].latex = inp.value;
          inp.dispatchEvent(new Event('input'));
          inp.focus();
        }
      }));
      document.querySelectorAll('[data-fmt-idx]').forEach(btn => btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-fmt-idx'), 10);
        const fmt = btn.getAttribute('data-fmt');
        const ta = document.getElementById(`blk-ta-${idx}`); if (!ta) return;
        const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e);
        let rep = sel;
        if (fmt === 'bold') rep = `\\textbf{${sel || 'bold text'}}`;
        else if (fmt === 'italic') rep = `\\textit{${sel || 'italic text'}}`;
        else if (fmt === 'math') rep = `$${sel || 'x^2'}$`;
        else if (fmt === 'cite') { const k = Object.keys(parseBibtex(proj.files['refs.bib'] || '').reduce((a, x) => (a[x.key] = 1, a), {}))[0] || 'key'; rep = `\\cite{${k}}`; }
        ta.value = ta.value.slice(0, s) + rep + ta.value.slice(e);
        state.blocks[idx].text = ta.value;
        ta.dispatchEvent(new Event('input'));
        ta.focus();
      }));

      // List controls
      document.querySelectorAll('[data-list-idx]').forEach(inp => inp.addEventListener('input', () => {
        const bi = parseInt(inp.getAttribute('data-list-idx'), 10), ii = parseInt(inp.getAttribute('data-item-idx'), 10);
        state.blocks[bi].items[ii] = inp.value;
        proj.files[state.activeFile] = serializeBlocksToTex(state.blocks, state._hasDocWrapper); saveState();
        const xray = inp.closest('.w-block')?.querySelector('.xray-code');
        if (xray) xray.innerHTML = highlightLatex(blockToTex(state.blocks[bi]));
        scheduleCompile();
      }));
      document.querySelectorAll('[data-list-add]').forEach(b => b.addEventListener('click', () => { state.blocks[parseInt(b.getAttribute('data-list-add'), 10)].items.push(''); syncBlocksToFileAndCompile(); render(); }));
      document.querySelectorAll('[data-list-del]').forEach(b => b.addEventListener('click', () => {
        const bi = parseInt(b.getAttribute('data-list-del'), 10), ii = parseInt(b.getAttribute('data-item-idx'), 10);
        if (state.blocks[bi].items.length > 1) state.blocks[bi].items.splice(ii, 1);
        syncBlocksToFileAndCompile(); render();
      }));
      document.querySelectorAll('[data-list-toggle]').forEach(b => b.addEventListener('click', () => {
        const bi = parseInt(b.getAttribute('data-list-toggle'), 10);
        state.blocks[bi].ordered = !state.blocks[bi].ordered; syncBlocksToFileAndCompile(); render();
      }));

      // Spreadsheet table controls
      document.querySelectorAll('[data-tbl-h]').forEach(inp => inp.addEventListener('input', () => {
        const bi = parseInt(inp.getAttribute('data-tbl-h'), 10), ci = parseInt(inp.getAttribute('data-col'), 10);
        state.blocks[bi].headers[ci] = inp.value;
        proj.files[state.activeFile] = serializeBlocksToTex(state.blocks, state._hasDocWrapper); saveState();
        const xray = inp.closest('.w-block')?.querySelector('.xray-code');
        if (xray) xray.innerHTML = highlightLatex(blockToTex(state.blocks[bi]));
        scheduleCompile();
      }));
      document.querySelectorAll('[data-tbl-c]').forEach(inp => inp.addEventListener('input', () => {
        const bi = parseInt(inp.getAttribute('data-tbl-c'), 10), ri = parseInt(inp.getAttribute('data-row'), 10), ci = parseInt(inp.getAttribute('data-col'), 10);
        state.blocks[bi].rows[ri][ci] = inp.value;
        proj.files[state.activeFile] = serializeBlocksToTex(state.blocks, state._hasDocWrapper); saveState();
        const xray = inp.closest('.w-block')?.querySelector('.xray-code');
        if (xray) xray.innerHTML = highlightLatex(blockToTex(state.blocks[bi]));
        scheduleCompile();
      }));
      document.querySelectorAll('[data-tbl-add-row]').forEach(b => b.addEventListener('click', () => {
        const blk = state.blocks[parseInt(b.getAttribute('data-tbl-add-row'), 10)];
        blk.rows.push(blk.headers.map(() => '—')); syncBlocksToFileAndCompile(); render();
      }));
      document.querySelectorAll('[data-tbl-add-col]').forEach(b => b.addEventListener('click', () => {
        const blk = state.blocks[parseInt(b.getAttribute('data-tbl-add-col'), 10)];
        blk.headers.push(`Col ${blk.headers.length + 1}`); blk.rows.forEach(r => r.push('—')); syncBlocksToFileAndCompile(); render();
      }));
      document.querySelectorAll('[data-tbl-del-col]').forEach(b => b.addEventListener('click', () => {
        const blk = state.blocks[parseInt(b.getAttribute('data-tbl-del-col'), 10)];
        if (blk.headers.length > 2) { blk.headers.pop(); blk.rows.forEach(r => r.pop()); syncBlocksToFileAndCompile(); render(); }
      }));

      // Raw Code Mode wiring
      document.querySelectorAll('[data-ins]').forEach(b => b.addEventListener('click', () => insertInCode(b.getAttribute('data-ins'))));
      const ta = document.getElementById('tex-textarea');
      if (ta) {
        updateCodeOverlay();
        ta.addEventListener('input', () => { proj.files[state.activeFile] = ta.value; proj.updatedAt = Date.now(); saveState(); updateCodeOverlay(); scheduleCompile(); });
        ta.addEventListener('scroll', () => {
          const hl = document.getElementById('tex-highlight'), gt = document.getElementById('tex-gutter');
          if (hl) { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; }
          if (gt) gt.scrollTop = ta.scrollTop;
        });
        ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); insertInCode('  '); } });
      }

      // Logs, zoom, paper style, split resize
      document.getElementById('btn-toggle-logs')?.addEventListener('click', () => { state.logsOpen = !state.logsOpen; render(); });
      document.querySelectorAll('[data-log-tab]').forEach(b => b.addEventListener('click', () => { state.logsTab = b.getAttribute('data-log-tab'); render(); }));
      document.querySelectorAll('[data-quick-fix]').forEach(b => b.addEventListener('click', () => handleQuickFix(parseInt(b.getAttribute('data-quick-fix'), 10))));
      document.getElementById('btn-zoom-in')?.addEventListener('click', () => { state.pdfZoom = Math.min(160, state.pdfZoom + 10); render(); });
      document.getElementById('btn-zoom-out')?.addEventListener('click', () => { state.pdfZoom = Math.max(70, state.pdfZoom - 10); render(); });
      document.querySelectorAll('[data-paper-style]').forEach(b => b.addEventListener('click', () => { state.settings.paperStyle = b.getAttribute('data-paper-style'); saveState(); render(); }));
      document.getElementById('toggle-autocompile')?.addEventListener('change', e => { state.settings.autoCompile = e.target.checked; saveState(); });

      const handle = document.getElementById('split-handle');
      if (handle) {
        handle.addEventListener('mousedown', e => {
          e.preventDefault(); handle.classList.add('dragging');
          const ws = document.getElementById('workspace-split');
          const lw = state.zenMode ? 0 : (state.leftPanelOpen ? 240 : 44);
          const onM = ev => { const r = ws.getBoundingClientRect(); state.splitPct = Math.max(30, Math.min(72, ((ev.clientX - r.left - lw) / (r.width - lw)) * 100)); const ep = document.getElementById('editor-pane'); if (ep) ep.style.width = state.splitPct + '%'; };
          const onU = () => { handle.classList.remove('dragging'); window.removeEventListener('mousemove', onM); window.removeEventListener('mouseup', onU); };
          window.addEventListener('mousemove', onM); window.addEventListener('mouseup', onU);
        });
      }
    }

    window.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCommandPalette(); }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's' && state.page === 'editor') { e.preventDefault(); runCompile(); toast('Saved & updated preview', 'success'); }
      if (e.key === 'Escape' && state.page === 'editor' && (state.pdfMaximized || state.zenMode) && !document.getElementById('modal-bg')) {
        state.pdfMaximized = false; state.zenMode = false; render();
      }
    });

    /* Initial Boot */
    loadBlocksFromActiveFile();
    runCompile(true);
    render();
  
  bridge.detectEngines().then((engines: NativeEngineInfo[]) => {
    const found = engines.filter((e) => e.available);
    if (found.length) {
      (window as any).__tectonicEngines = found;
    }
  }).catch(() => {});
}
