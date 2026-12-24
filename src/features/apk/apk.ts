export interface ApkInspection {
  file: File;
  validExtension: boolean;
  sizeLabel: string;
  status: "accepted" | "rejected";
  message: string;
}

const MAX_APK_SIZE = 500 * 1024 * 1024;

export function inspectApk(file: File): ApkInspection {
  const validExtension = file.name.toLowerCase().endsWith(".apk");
  const sizeLabel = file.size >= 1024 * 1024
    ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    : `${(file.size / 1024).toFixed(0)} KB`;

  if (!validExtension) {
    return { file, validExtension, sizeLabel, status: "rejected", message: "Choose a single .apk file." };
  }
  if (file.size === 0 || file.size > MAX_APK_SIZE) {
    return { file, validExtension, sizeLabel, status: "rejected", message: "File is empty or exceeds the 500 MB UI limit." };
  }
  return {
    file, validExtension, sizeLabel, status: "accepted",
    message: "File selected locally. Installation is unavailable until the Android runtime is connected."
  };
}