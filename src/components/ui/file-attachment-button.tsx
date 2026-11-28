import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { useCallback, useState } from 'react';
import { Alert, Platform } from 'react-native';

import { Button } from '@/components/ui/button';

type FileAttachmentButtonProps = {
  url?: string | null;
  title?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
};

/** Abre un archivo adjunto (URL) en el navegador. */
export function FileAttachmentButton({
  url,
  title = 'Descargar archivo adjunto',
  variant = 'secondary',
}: FileAttachmentButtonProps) {
  const [opening, setOpening] = useState(false);
  const trimmed = String(url ?? '').trim();

  const openFile = useCallback(async () => {
    if (!trimmed || opening) return;
    setOpening(true);
    try {
      if (Platform.OS === 'web') {
        window.open(trimmed, '_blank', 'noopener,noreferrer');
        return;
      }
      await openBrowserAsync(trimmed, {
        presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
      });
    } catch {
      Alert.alert('Error', 'No se pudo abrir el archivo adjunto.');
    } finally {
      setOpening(false);
    }
  }, [opening, trimmed]);

  if (!trimmed) return null;

  return (
    <Button
      title={opening ? 'Abriendo…' : title}
      icon="document-attach-outline"
      variant={variant}
      onPress={() => {
        void openFile();
      }}
      disabled={opening}
    />
  );
}
