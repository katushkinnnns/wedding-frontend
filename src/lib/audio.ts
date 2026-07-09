import { resolveMediaUrl } from '@/lib/api';
import type { SiteContent } from '@/lib/schemas';

export const isAudioFileUrl = (url: string) =>
  /\.(mp3|wav|ogg|m4a|aac|webm|flac)(\?|$)/i.test(url) ||
  url.includes('/uploads/') ||
  url.startsWith('/') ||
  url.startsWith('blob:');

/** URL для воспроизведения по кнопке: файл мелодии или загруженный фон */
export const getMelodyPlaybackUrl = (audio: SiteContent['audio']) => {
  const melody = audio.melodyUrl?.trim() || '';
  const background = audio.backgroundUrl?.trim() || '';

  if (melody && isAudioFileUrl(melody)) {
    return resolveMediaUrl(melody);
  }

  if (background) {
    return resolveMediaUrl(background);
  }

  return '';
};
