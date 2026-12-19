// Chapter 10: Fetch API, asynchronous requests and error handling.
let csrf;

export class ApiError extends Error {
  constructor(message, status = 0, path = '') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.path = path;
  }
}

export async function readApiResponse(response, path) {
  const status = response.status;
  const target = `/api${path}`;
  const unavailable = [502, 503, 504].includes(status);
  if (unavailable) {
    throw new ApiError(`Backend-i nuk është i disponueshëm (HTTP ${status}). Kontrolloni serverin në portën 3001 dhe lidhjen me MongoDB.`, status, path);
  }
  // Our API contract returns JSON, including null for an anonymous session.
  const raw = await response.text();
  if (!raw.trim()) {
    throw new ApiError(`Serveri ktheu përgjigje boshe (HTTP ${status}, ${target}). Kontrolloni backend-in dhe proxy-n.`, status, path);
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new ApiError(`Përgjigjja nuk është JSON (HTTP ${status}, ${target}). Kontrolloni nëse backend-i është aktiv dhe URL-ja e API-së është e saktë.`, status, path);
  }
  if (!response.ok) {
    throw new ApiError(typeof data?.error === 'string' ? data.error : `Kërkesa dështoi (HTTP ${status}, ${target}).`, status, path);
  }
  if (!/\bapplication\/(?:json|[\w.+-]+\+json)\b/i.test(response.headers.get('content-type') || '')) {
    throw new ApiError(`API-ja ktheu një Content-Type të papritur (${target}).`, status, path);
  }
  return data;
}

export async function api(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = new Headers(options.headers);
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    if (!csrf) {
      const data = await api('/csrf');
      if (typeof data?.token !== 'string' || !data.token) throw new ApiError('Serveri nuk dha token CSRF.', 0, '/csrf');
      csrf = data.token;
    }
    headers.set('x-csrf-token', csrf);
  }
  headers.set('Accept', 'application/json');
  let body = options.body;
  if (body != null && !(body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
    body = JSON.stringify(body);
  }
  let response;
  try {
    response = await fetch('/api' + path, {...options, method, headers, body, credentials: 'same-origin'});
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError(`Nuk u arrit lidhja me API-në (${path}). Kontrolloni serverin Node.js dhe proxy-n.`, 0, path);
  }
  if (response.status === 403) csrf = undefined;
  const data = await readApiResponse(response, path);
  if (typeof data?.csrf === 'string') csrf = data.csrf;
  if (path === '/auth/logout') csrf = undefined;
  return data;
}
