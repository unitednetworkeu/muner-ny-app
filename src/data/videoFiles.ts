// Video della guida della città, compressi per il telefono (720×1280, H.264) e pubblicati con l'app in public/video/.
// Originali: cartella "Hotspot New York" di United Network, versioni sottotitolate (*_HOTSPOTS_CAPTIONS, 14/12/2026).
const local = new Set([
  'introduzione-ny', 'brooklyn-bridge', 'empire-state', 'wall-street', 'onu',
  'grand-central', 'statua-liberta', 'times-square', 'central-park',
])

// cambiare la versione quando si sostituiscono i video: i telefoni che li avevano già salvati offline scaricano i nuovi
const V = '20261214'

export function videoFile(id: string): { src: string; poster: string } | undefined {
  return local.has(id) ? { src: `/video/${id}.mp4?v=${V}`, poster: `/video/${id}.jpg?v=${V}` } : undefined
}

export const VIDEO_MB = 104
