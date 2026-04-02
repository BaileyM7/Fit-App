// Supabase Storage wrapper for client-side file operations
// For MVP: the backend serves signed URLs, so we pass through the path as-is.

export const storageService = {
  async getSignedUrl(path: string): Promise<string> {
    // The backend returns fully-qualified signed URLs in scan results.
    // This function exists as a hook for when we need client-side signing later.
    return path;
  },
};
