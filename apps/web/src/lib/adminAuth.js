const SESSION_KEY = 'phuc-long-admin-session';

// Tài khoản demo phía frontend. Phải thay bằng xác thực backend trước khi dùng thật.
const DEMO_USER = 'admin';
const DEMO_PASSWORD = 'dat3006';

export const adminAuth = {
  isLoggedIn: () => sessionStorage.getItem(SESSION_KEY) === 'true',
  login: (username, password) => {
    const valid = username.trim() === DEMO_USER && password === DEMO_PASSWORD;
    if (valid) sessionStorage.setItem(SESSION_KEY, 'true');
    return valid;
  },
  logout: () => sessionStorage.removeItem(SESSION_KEY),
};
