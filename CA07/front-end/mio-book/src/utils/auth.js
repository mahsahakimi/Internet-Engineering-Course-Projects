export function isTokenExpired(token) {
  if (!token) return true;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return true;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    return !payload.exp || payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

export function getValidStoredUser() {
  const savedUser = localStorage.getItem('activeUser');
  if (!savedUser) return null;
  try {
    const parsed = JSON.parse(savedUser);
    if (isTokenExpired(parsed?.userInfo?.token)) {
      localStorage.removeItem('activeUser');
      return null;
    }
    return parsed;
  } catch {
    localStorage.removeItem('activeUser');
    return null;
  }
}
