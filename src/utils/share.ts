import { weddingConfig } from '@/config/wedding';

export async function shareInvitation(): Promise<'shared' | 'copied' | 'failed'> {
  const url = window.location.href;
  const { title, text } = weddingConfig.share;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'failed';
      }
    }
  }

  try {
    await navigator.clipboard.writeText(`${text}\n\n${url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}
