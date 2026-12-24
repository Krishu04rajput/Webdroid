# WebDroid

A browser-native Android workspace, designed to run Android locally on the visitor's device.

## Current status

**Milestone 0.1 — UI foundation.** This repository currently contains the WebDroid dashboard and a clearly separated runtime adapter boundary. The Android execution engine is not bundled yet.

The intended engine is [WasmDroid](https://github.com/Aditya1404Sal/wasmdroid), which documents Android 17 running in a browser. Its upstream project has its own build pipeline, submodules, image assets, and licensing obligations. WebDroid does not claim to boot Android until that engine is integrated and verified.

## Requirements

- Node.js 22+
- A modern desktop browser with WebAssembly and WebGL2 support
- Approximately 2 GB or more of available browser memory for the guest, plus browser overhead (engine-dependent)

## Development

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Architecture

- `src/app`: application shell
- `src/components`: reusable dashboard components
- `src/engine`: engine adapter boundary and capability reporting
- `src/features/apk`: APK file selection and validation UI
- `src/styles`: visual system

## Runtime integration

The next milestone is to integrate a pinned, reviewed WasmDroid release or a maintained fork. Do not load arbitrary remote JavaScript as an emulator engine. The integration must preserve upstream notices and the licenses of all submodules and Android components.

## Security

APK files are untrusted. The current UI only inspects file metadata locally; it does not execute, install, upload, or send APKs anywhere. Actual installation must happen inside the isolated Android guest after the runtime bridge is integrated.

## License

The WebDroid UI code in this repository is MIT-licensed. This does not relicense WasmDroid, unkernel, Android, LineageOS, microG, or any third-party assets. See each upstream project's notices before redistribution.
