// Supabase Storage wrapper for client-side file operations

export const storageService = {
  async getSignedUrl(_path: string): Promise<string> {
    // TODO: Generate signed URL for viewing body scan photos
    throw new Error('Not implemented');
  },
};
