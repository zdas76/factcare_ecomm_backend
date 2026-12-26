import { unlink } from "node:fs/promises";

/**
 * Deletes an old local file from disk when a different replacement file path is provided.
 */
export const deleteOldFile = async (
  oldPath?: string | null,
  newPath?: string | null,
): Promise<void> => {
  if (
    !newPath ||
    !oldPath ||
    newPath === oldPath ||
    oldPath.startsWith("http")
  ) {
    return;
  }

  try {
    await unlink(oldPath);
  } catch {
    // Ignore if the old file is already missing on disk
  }
};
