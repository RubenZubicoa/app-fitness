import { apiRequest } from '@/api/http';
import { normalizeVideoLibrary, type VideoLibraryCategory } from '@/types/video-library';

/** Videoteca formativa: GET /api/video-library (todo el contenido). */
export async function fetchVideoLibrary(): Promise<VideoLibraryCategory[]> {
  const data = await apiRequest<unknown>('/api/video-library');
  return normalizeVideoLibrary(data);
}
