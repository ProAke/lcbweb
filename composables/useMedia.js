import { resolveMedia } from '~/utils/media'
export function useMedia() {
  const config = useRuntimeConfig()
  return path => resolveMedia(path, config.public.mediaBaseUrl)
}
