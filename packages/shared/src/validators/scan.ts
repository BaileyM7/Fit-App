import { z } from 'zod';

export const scanTypeSchema = z.enum(['front', 'side']);

export const createScanSchema = z.object({
  scanType: scanTypeSchema,
});

export const scanIdParamSchema = z.object({
  scanId: z.string().uuid(),
});

export const scanListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(10),
  offset: z.coerce.number().int().min(0).default(0),
});

export type CreateScanInput = z.infer<typeof createScanSchema>;
export type ScanIdParam = z.infer<typeof scanIdParamSchema>;
export type ScanListQuery = z.infer<typeof scanListQuerySchema>;
