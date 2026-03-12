import { ScanResponse } from "../types/scan";

const BACKEND_URL = "http://127.0.0.1:8000";

export async function scanApk(file: File): Promise<ScanResponse> {
  const formData = new FormData();
  formData.append("apk", file);

  const response = await fetch(`${BACKEND_URL}/scan`, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    let message = "Scan failed";
    try {
      const data = await response.json();
      message = data.detail || message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  const result = (await response.json()) as ScanResponse;

  if (result.grayscale_image_url?.startsWith("/")) {
    result.grayscale_image_url = `${BACKEND_URL}${result.grayscale_image_url}`;
  }

  return result;
}