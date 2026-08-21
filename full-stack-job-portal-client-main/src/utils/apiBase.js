/**
 * API base URL. Prefer VITE_API_URL; fall back so production never hits "undefined/...".
 */
export const API_BASE = (
  import.meta.env.VITE_API_URL || "https://adi-vzvp.onrender.com/api/v1"
).replace(/\/$/, "");
