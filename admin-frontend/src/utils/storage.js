export const TOKEN_KEY = "cms_admin_token";
export const ADMIN_KEY = "cms_admin_user";

export const setAuthData = ({ token, admin }) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};

export const clearAuthData = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ADMIN_KEY);
};

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const getStoredAdmin = () => {
  const value = localStorage.getItem(ADMIN_KEY);
  return value ? JSON.parse(value) : null;
};
