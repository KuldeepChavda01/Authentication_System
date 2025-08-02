import { useState } from "react";
import authContext from "./authContext";

const AuthState = (props) => {
  const host = "http://localhost:5000";

  // *** state ***

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token")
  );

  const [loading, setLoading] = useState(false);

  // *** Function for handle signup ***

  const signup = async (firstName, lastName, email, password) => {
    setLoading(true);

    const response = await fetch(`${host}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, password }),
    });

    const json = await response.json();

    if (json.success) {
      setIsLoggedIn(true);
    }

    setLoading(false);

    return json;
  };

  // *** Function for handle login ***

  const login = async (email, password) => {
    setLoading(true);

    const response = await fetch(`${host}/api/auth/login`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const json = await response.json();

    if (json.success) {
      setIsLoggedIn(true);
    }

    setLoading(false);

    return json;
  };

  // *** Function for handle logout ***

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <authContext.Provider
      value={{ isLoggedIn, loading, login, logout, signup }}
    >
      {props.children}
    </authContext.Provider>
  );
};

export default AuthState;
