/**
 * Talking to the app window (Tauri). Everything here does nothing when the game
 * runs in a normal browser (e.g. tests), so the rest of the game doesn't need to care.
 */
import { isTauri } from "@tauri-apps/api/core";
import { LogicalSize } from "@tauri-apps/api/dpi";
import { getCurrentWindow } from "@tauri-apps/api/window";

/** Window sizes, from the Figma design. */
export const FULL_SIZE = { width: 398, height: 572 };
export const MINI_SIZE = { width: 150, height: 196 };

/**
 * Mini mode: a small window that stays on top of other apps.
 * Full mode: the normal game window, behaving like any other app.
 */
export async function setMiniMode(mini: boolean): Promise<void> {
  if (!isTauri()) return;
  try {
    const win = getCurrentWindow();
    const size = mini ? MINI_SIZE : FULL_SIZE;
    await win.setAlwaysOnTop(mini);
    await win.setSize(new LogicalSize(size.width, size.height));
  } catch (error) {
    console.error("Could not change the window size", error);
  }
}

export async function closeWindow(): Promise<void> {
  if (!isTauri()) return;
  try {
    await getCurrentWindow().close();
  } catch (error) {
    console.error("Could not close the window", error);
  }
}
