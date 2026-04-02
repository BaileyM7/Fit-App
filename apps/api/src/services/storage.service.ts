export class StorageService {
  async uploadScanPhoto(
    _userId: string,
    _file: Buffer,
    _fileName: string,
  ): Promise<string> {
    // TODO: Upload to Supabase Storage bucket 'body-scans'
    // TODO: Path: scans/{userId}/{uuid}.{ext}
    // TODO: Return the storage path (not a public URL)
    throw new Error('Not implemented');
  }

  async getScanPhotoUrl(_path: string): Promise<string> {
    // TODO: Generate a signed URL for temporary access
    throw new Error('Not implemented');
  }

  async deleteScanPhoto(_path: string): Promise<void> {
    // TODO: Remove file from storage
    throw new Error('Not implemented');
  }
}
