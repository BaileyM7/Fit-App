import { create } from 'zustand';
import type { ScanResult, ScanType } from '@gerk/shared';
import { get, api } from '../services/api';

interface ScanState {
  scans: ScanResult[];
  currentScan: ScanResult | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  uploadScan: (photoUri: string, scanType: ScanType) => Promise<void>;
  fetchScans: () => Promise<void>;
  fetchScanById: (scanId: string) => Promise<void>;
  pollForResults: (scanId: string) => Promise<ScanResult>;
}

export const useScanStore = create<ScanState>((set, _get) => ({
  scans: [],
  currentScan: null,
  isLoading: false,
  error: null,

  uploadScan: async (photoUri, scanType) => {
    set({ isLoading: true, error: null });
    try {
      const formData = new FormData();
      // React Native expects this shape for file uploads
      formData.append('photo', {
        uri: photoUri,
        type: 'image/jpeg',
        name: 'scan.jpg',
      } as unknown as Blob);
      formData.append('scanType', scanType);

      const response = await api.post<{ success: boolean; data: ScanResult }>(
        '/scans',
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        },
      );
      const scan = response.data.data;
      set({ currentScan: scan, isLoading: false });

      // Start polling for results in the background
      _get().pollForResults(scan.id).catch(() => {
        // polling errors are handled inside pollForResults
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Scan upload failed';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  fetchScans: async () => {
    set({ isLoading: true, error: null });
    try {
      const result = await get<ScanResult[]>('/scans', { limit: 50, offset: 0 });
      set({ scans: result, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch scans';
      set({ isLoading: false, error: message });
    }
  },

  fetchScanById: async (scanId) => {
    set({ error: null });
    try {
      const scan = await get<ScanResult>(`/scans/${scanId}`);
      set({ currentScan: scan });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch scan';
      set({ error: message });
    }
  },

  pollForResults: async (scanId: string) => {
    const MAX_ATTEMPTS = 30;
    const POLL_INTERVAL_MS = 2000;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
      try {
        const scan = await get<ScanResult>(`/scans/${scanId}`);
        set({ currentScan: scan });

        if (scan.status !== 'processing') {
          set({ isLoading: false });
          return scan;
        }
      } catch {
        // Continue polling on transient errors
      }
    }

    // Timed out
    const error = 'Scan processing timed out';
    set({ isLoading: false, error });
    throw new Error(error);
  },
}));
