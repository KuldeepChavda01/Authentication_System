import React, { useContext, useState } from "react";
import AuthContext from "../context/authContext";
import { useNavigate } from "react-router-dom";

const Login = ({ showAlert }) => {
  const authContext = useContext(AuthContext);
  const { login, loading } = authContext;

  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const onInputChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    const { email, password } = credentials;

    if (!email.trim()) {
      newErrors.emailError = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.emailError = "Enter valid email";
    }

    if (!password.trim()) {
      newErrors.passwordError = "Password is required";
    } else if (password.length < 4) {
      newErrors.passwordError = "Password must be at least 4 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setTimeout(() => {
        setErrors({});
      }, 2500);
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationResult = validate();

    if (validationResult) {
      const { email, password } = credentials;

      login(email, password).then((json) => {
        if (json.success) {
          localStorage.setItem("token", json.jwtToken);
          showAlert("Success", json.message);
          setCredentials({ email: "", password: "" });
          navigate("/");
        } else {
          showAlert("Failed", json.message);
        }
      });
    }
  };

  return (
    <form className="container form" onSubmit={handleSubmit} noValidate>
      <h2 className="formHeading">Log In</h2>

      <small>{errors.emailError && errors.emailError}</small>
      <input
        type="email"
        name="email"
        onChange={onInputChange}
        value={credentials.email}
        placeholder="Enter email"
      />

      <small>{errors.passwordError && errors.passwordError}</small>
      <input
        type="password"
        name="password"
        onChange={onInputChange}
        value={credentials.password}
        placeholder="Enter password"
      />

      <button type="submit">{loading ? "Logging in..." : "Login"}</button>
    </form>
  );
};

export default Login;
