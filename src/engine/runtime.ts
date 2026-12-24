export type RuntimeState = "not-integrated" | "checking" | "ready" | "running" | "error";

export interface RuntimeCapabilities {
  browser: string;
  webAssembly: boolean;
  webGL2: boolean;
  sharedArrayBuffer: boolean;
  crossOriginIsolated: boolean;
}

export function inspectBrowserCapabilities(): RuntimeCapabilities {
  let browser = "Unknown browser";
  const ua = navigator.userAgent;
  if (ua.includes("Edg/")) browser = "Microsoft Edge";
  else if (ua.includes("OPR/")) browser = "Opera";
  else if (ua.includes("Firefox/")) browser = "Firefox";
  else if (ua.includes("Chrome/")) browser = "Chrome";
  else if (ua.includes("Safari/")) browser = "Safari";

  const canvas = document.createElement("canvas");
  return {
    browser,
    webAssembly: typeof WebAssembly !== "undefined",
    webGL2: Boolean(canvas.getContext("webgl2")),
    sharedArrayBuffer: typeof SharedArrayBuffer !== "undefined",
    crossOriginIsolated: window.crossOriginIsolated
  };
}

/**
 * Deliberately not an emulator implementation.
 * Connect a pinned WasmDroid build here after its public runtime API,
 * asset manifest, and licensing are reviewed and tested.
 */
export class WebDroidRuntime {
  async check(): Promise<RuntimeCapabilities> {
    return inspectBrowserCapabilities();
  }

  async boot(): Promise<never> {
    throw new Error(
      "Android runtime is not connected yet. The WebDroid interface is ready; engine integration is the next milestone."
    );
  }

  async installApk(_file: File): Promise<never> {
    throw new Error("APK installation becomes available after the Android runtime bridge is integrated.");
  }
}