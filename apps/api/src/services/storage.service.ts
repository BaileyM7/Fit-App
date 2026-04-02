import { randomUUID } from 'crypto';
import path from 'path';
import { supabase } from '../config/supabase';
import { AppError } from '../utils/errors';

const BUCKET = 'body-scans';
const SIGNED_URL_EXPIRY = 3600; // 1 hour in seconds

export class StorageService {
  async uploadScanPhoto(
    userId: string,
    file: Buffer,
    fileName: string,
  ): Promise<string> {
    const ext = path.extname(fileName).replace('.', '') || 'jpg';
    const storagePath = `scans/${userId}/${randomUUID()}.${ext}`;

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, file, {
        contentType: `image/${ext === 'jpg' ? 'jpeg' : ext}`,
        upsert: false,
      });

    if (error) {
      throw new AppError(500, 'STORAGE_UPLOAD_FAILED', `Failed to upload scan photo: ${error.message}`);
    }

    return storagePath;
  }

  async getScanPhotoUrl(storagePath: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(storagePath, SIGNED_URL_EXPIRY);

    if (error || !data?.signedUrl) {
      throw new AppError(500, 'STORAGE_URL_FAILED', `Failed to generate signed URL: ${error?.message ?? 'unknown'}`);
    }

    return data.signedUrl;
  }

  async deleteScanPhoto(storagePath: string): Promise<void> {
    const { error } = await supabase.storage
      .from(BUCKET)
      .remove([storagePath]);

    if (error) {
      throw new AppError(500, 'STORAGE_DELETE_FAILED', `Failed to delete scan photo: ${error.message}`);
    }
  }
}
