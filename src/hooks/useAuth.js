import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export function useAuth() {
  const { authState, loginSuccess, logout } = useContext(AuthContext);
  return { authState, loginSuccess, logout };
}
