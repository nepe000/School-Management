import { useEffect, useState } from "react";
import { AuthContext } from "./authcontext";
import { useNavigate } from "react-router-dom";

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isAuthenticated, setIsAuthenticated] = useState(token !== null);
  const [mockUser, setMockUser] = useState(() => {
    const savedUser = localStorage.getItem("mockUser");

    return savedUser
      ? JSON.parse(savedUser)
      : {
          email: "nsujal806@gmail.com",
          password: "12345!Aa",
        };
  });
  useEffect(() => {
    localStorage.setItem("mockUser", JSON.stringify(mockUser));
  }, [mockUser]);
  const login = (data) => {
    setToken(data.token);
    setUser(data.email);
    localStorage.setItem("token", data.token);
    setIsAuthenticated(true);
  };
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    navigate("/login");

    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated,
        token,
        mockUser,
        setMockUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
