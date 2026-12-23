// Talks to the backend and keeps the login session. Loaded first on every page.
// When the site is served by the Express server (port 3000) calls are same-origin;
// when opened another way (e.g. Live Server) they go to the server directly.
const API_BASE = location.port === '3000' ? '' : 'http://localhost:3000';

const Auth = {
  getToken: () => localStorage.getItem('dagwood_token'),
  getUser: () => {
    try { return JSON.parse(localStorage.getItem('dagwood_user')); } catch (e) { return null; }
  },
  setSession(token, user) {
    localStorage.setItem('dagwood_token', token);
    localStorage.setItem('dagwood_user', JSON.stringify(user));
  },
  clear() {
    localStorage.removeItem('dagwood_token');
    localStorage.removeItem('dagwood_user');
  }
};

// fetch wrapper: sends JSON, adds the token, throws an Error (with .status) on non-2xx
async function apiFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = Auth.getToken();
  if (token) headers.Authorization = 'Bearer ' + token;

  let res;
  try {
    res = await fetch(API_BASE + path, { ...options, headers });
  } catch (e) {
    const err = new Error('Cannot reach the server. Is it running?');
    err.status = 0;
    throw err;
  }
  let data = null;
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) {
    const err = new Error((data && data.error) || 'Request failed (HTTP ' + res.status + ')');
    err.status = res.status;
    throw err;
  }
  return data;
}

// Navbar Login / Logout link
(function () {
  const link = document.getElementById('authLink');
  if (!link) return;
  const user = Auth.getUser();
  if (user && Auth.getToken()) {
    link.textContent = 'Logout';
    link.title = 'Logged in as ' + user.name;
    link.href = '#';
    link.addEventListener('click', e => {
      e.preventDefault();
      Auth.clear();
      location.href = 'index.html';
    });
  }
})();
