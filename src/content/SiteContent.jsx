import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CORPORATE_ROWS } from './corporateFields.js';

// The wording of this website can be changed from the admin "Site Content"
// page of the TV & Radio website. This file loads those changes (if any) and
// falls back to the original wording whenever anything goes wrong.

const DEFAULTS = Object.fromEntries(CORPORATE_ROWS.map(([, key, , fallback]) => [key, fallback]));
const CACHE_KEY = 'hw-corporate-content-v1';
const URL_BASE = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const Ctx = createContext((key) => DEFAULTS[key] ?? '');

function readCache() {
  try { return JSON.parse(window.localStorage.getItem(CACHE_KEY) || '{}') || {}; } catch { return {}; }
}

export function SiteContentProvider({ children }) {
  const [edited, setEdited] = useState(readCache);

  useEffect(() => {
    if (!URL_BASE || !ANON_KEY) return undefined;
    const controller = new AbortController();
    fetch(`${URL_BASE}/rest/v1/site_content?select=key,value&site=eq.corporate`, {
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((rows) => {
        const values = Object.fromEntries((rows || []).map((row) => [row.key, row.value]));
        setEdited(values);
        try { window.localStorage.setItem(CACHE_KEY, JSON.stringify(values)); } catch { /* optional speed-up */ }
      })
      .catch(() => { /* keep the original wording */ });
    return () => controller.abort();
  }, []);

  const get = useMemo(() => (key) => (Object.prototype.hasOwnProperty.call(edited, key) ? edited[key] ?? '' : DEFAULTS[key] ?? ''), [edited]);
  return <Ctx.Provider value={get}>{children}</Ctx.Provider>;
}

export const useContent = () => useContext(Ctx);
