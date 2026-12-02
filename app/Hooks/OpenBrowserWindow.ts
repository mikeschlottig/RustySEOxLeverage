/**
 * Opens a URL in the system browser through Tauri's shell plugin (`open` from @tauri-apps/plugin-shell).
 * Default export openBrowserWindow(url) resolves to void; failures are logged with console.error, not rethrown.
 */

"use client";
import { open } from "@tauri-apps/plugin-shell";

const openBrowserWindow = async (url: any): Promise<void> => {
  try {
    await open(url);
    console.log("Browser window opened successfully");
  } catch (error) {
    console.error(error);
  }
};

export default openBrowserWindow;
