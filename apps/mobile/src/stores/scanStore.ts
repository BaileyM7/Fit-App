import { create } from 'zustand';
import type { ScanResult } from '@gerk/shared';

interface ScanState {
  scans: ScanResult[];
  currentScan: ScanResult | null;
  isLoading: boolean;

  // Actions
  uploadScan: (photoUri: string, scanType: 'front' | 'side') => Promise<void>;
  fetchScans: () => Promise<void>;
  fetchScanById: (scanId: string) => Promise<void>;
}

export const useScanStore = create<ScanState>((set) => ({
  scans: [],
  currentScan: null,
  isLoading: false,

  uploadScan: async (_photoUri, _scanType) => {
    // TODO: Upload photo to API, set currentScan with 'processing' status
    // TODO: Poll for completion
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  fetchScans: async () => {
    // TODO: GET /api/v1/scans → set scans
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  fetchScanById: async (_scanId) => {
    // TODO: GET /api/v1/scans/:scanId → set currentScan
    throw new Error('Not implemented');
  },
}));
