import { useCallback } from 'react';
import { useScanStore } from '../stores/scanStore';
import type { ScanType } from '@gerk/shared';

export function useScan() {
  const {
    scans,
    currentScan,
    isLoading,
    error,
    uploadScan,
    fetchScans,
    fetchScanById,
  } = useScanStore();

  const isProcessing = currentScan?.status === 'processing';
  const isCompleted = currentScan?.status === 'completed';
  const isFailed = currentScan?.status === 'failed';

  const startScan = useCallback(
    (photoUri: string, scanType: ScanType) => uploadScan(photoUri, scanType),
    [uploadScan],
  );

  return {
    scans,
    currentScan,
    isLoading,
    isProcessing,
    isCompleted,
    isFailed,
    error,
    startScan,
    uploadScan,
    fetchScans,
    fetchScanById,
  };
}
