/**
 * Normalize API base so we always hit /api/v1 even if env is only the host.
 */
function resolveApiBase() {
  let base = (
    import.meta.env.VITE_API_URL || "https://adi-vzvp.onrender.com/api/v1"
  )
    .trim()
    .replace(/\/$/, "");

  // If someone set only https://adi-vzvp.onrender.com → append /api/v1
  if (!/\/api\/v1$/i.test(base)) {
    base = `${base}/api/v1`;
  }

  return base;
}

export const API_BASE = resolveApiBase();
