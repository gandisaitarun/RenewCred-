import { useSelector } from "react-redux";

export const useAuth = () => {
  const auth = useSelector((state) => state.auth);
  return {
    token: auth.token,
    admin: auth.admin,
    isAuthenticated: Boolean(auth.token),
  };
};
