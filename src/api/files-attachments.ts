import { apiFetch, parseJson } from '@/api/http';
import {
  normalizeFilesAttachment,
  type FilesAttachment,
} from '@/types/files-attachment';

/** Adjuntos del cliente: GET /api/files-attachments/client/:clientId */
export async function fetchClientFilesAttachments(
  clientId: string,
): Promise<FilesAttachment | null> {
  const res = await apiFetch(
    `/api/files-attachments/client/${encodeURIComponent(clientId)}`,
  );

  if (res.status === 404) return null;

  const data = await parseJson(res);

  if (!res.ok) {
    const message =
      data && typeof data === 'object' && 'message' in data
        ? String((data as { message?: string }).message)
        : `Error ${res.status}`;
    throw new Error(message);
  }

  if (!data || typeof data !== 'object') return null;
  return normalizeFilesAttachment(data);
}
