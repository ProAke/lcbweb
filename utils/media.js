// Asset originals live outside Git. Browser-facing media must be served over
// HTTPS by a CDN/hosting service, or by a same-origin path configured by ops.
export const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 650%22%3E%3Crect width=%221200%22 height=%22650%22 fill=%22%23232323%22/%3E%3Cpath d=%22M0 570L900 0h300L300 650H0z%22 fill=%22%23353535%22/%3E%3Cpath d=%22M900 0h150L200 650H50z%22 fill=%22%23ffea00%22 opacity=%22.12%22/%3E%3Ctext x=%22600%22 y=%22335%22 font-family=%22Arial%22 font-size=%2232%22 text-anchor=%22middle%22 fill=%22%23dddddd%22%3ELCB%20%7C%20MEDIA%20PENDING%3C/text%3E%3C/svg%3E'
export function resolveMedia(path, base = '') {
  if (!path) return ''
  if (!path.startsWith('/images/')) return path
  const root = typeof base === 'string' ? base.trim().replace(/\/+$/, '') : ''
  if (!root || !(root.startsWith('/') && !root.startsWith('//') || /^https:\/\//i.test(root))) return PLACEHOLDER_IMAGE
  // Permit only regular asset names; no queries, dot segments or escaped slashes.
  const asset = path.slice('/images/'.length)
  if (!/^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\.[a-zA-Z0-9]+$/.test(asset)) return PLACEHOLDER_IMAGE
  return `${root}/${asset}`
}
