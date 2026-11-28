import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { fetchClientFilesAttachments } from '@/api/files-attachments';
import { useClient } from '@/context/client-context';
import type { FilesAttachment } from '@/types/files-attachment';

type FilesAttachmentContextValue = {
  filesAttachment: FilesAttachment | null;
  loading: boolean;
  error: string | null;
  refreshFilesAttachments: () => Promise<void>;
};

const FilesAttachmentContext = createContext<FilesAttachmentContextValue | undefined>(
  undefined,
);

export function FilesAttachmentProvider({ children }: { children: ReactNode }) {
  const { client } = useClient();
  const [filesAttachment, setFilesAttachment] = useState<FilesAttachment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshFilesAttachments = useCallback(async () => {
    if (!client?._id) {
      setFilesAttachment(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await fetchClientFilesAttachments(client._id);
      setFilesAttachment(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudieron cargar los adjuntos');
      setFilesAttachment(null);
    } finally {
      setLoading(false);
    }
  }, [client?._id]);

  const value = useMemo<FilesAttachmentContextValue>(
    () => ({ filesAttachment, loading, error, refreshFilesAttachments }),
    [filesAttachment, loading, error, refreshFilesAttachments],
  );

  return (
    <FilesAttachmentContext.Provider value={value}>{children}</FilesAttachmentContext.Provider>
  );
}

export function useFilesAttachments() {
  const context = useContext(FilesAttachmentContext);
  if (!context) {
    throw new Error('useFilesAttachments debe usarse dentro de FilesAttachmentProvider');
  }
  return context;
}
