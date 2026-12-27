const localHosts = new Set(['localhost', '127.0.0.1']);
const currentHost = window.location.hostname;

export const API_BASE_URL = localHosts.has(currentHost)
  ? `http://${currentHost}:8000`
  : 'https://parchuna.onrender.com';





