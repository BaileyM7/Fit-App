import { useScanStore } from '../stores/scanStore';

export function useScan() {
  const { scans, currentScan, isLoading, uploadScan, fetchScans, fetchScanById } = useScanStore();

  return {
    scans,
    currentScan,
    isLoading,
    uploadScan,
    fetchScans,
    fetchScanById,
  };
}
