// src/api.js
const BASE = "http://localhost:3000/api";

export async function apiFetch(path, options = {}) {
  const url = `${BASE}${path}`;
  const opts = {
    headers: { "Content-Type": "application/json" },
    ...options,
  };
  if (opts.body && typeof opts.body !== "string") {
    opts.body = JSON.stringify(opts.body);
  }
  const res = await fetch(url, opts);
  const text = await res.text();
  try { return JSON.parse(text || "{}"); } 
  catch (e) { return text; }
}
