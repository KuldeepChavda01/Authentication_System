import React, { useContext, useState } from "react";
import AuthContext from "../context/authContext";
import { useNavigate } from "react-router-dom";

const Signup = ({ showAlert }) => {
  const authContext = useContext(AuthContext);
  const { signup, loading } = authContext;

  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const onInputChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    const { firstName, lastName, email, password } = credentials;

    if (!firstName.trim()) {
      newErrors.fNameError = "Firstname is required";
    }

    if (!lastName.trim()) {
      newErrors.lNameError = "Lastname is required";
    }

    if (!email.trim()) {
      newErrors.emailError = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.emailError = "Enter valid email";
    }

    if (!password.trim()) {
      newErrors.passwordError = "Password is required";
    } else if (password.length < 4) {
      newErrors.passwordError = "Password must be at least four characters";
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

    const { firstName, lastName, email, password } = credentials;

    if (validationResult) {
      signup(firstName, lastName, email, password).then((json) => {
        if (json.success) {
          localStorage.setItem("token", json.jwtToken);

          showAlert("Success", json.message);

          setCredentials({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
          });

          navigate("/");
        } else {
          showAlert("Failed", json.message);
        }
      });
    }
  };

  return (
    <>
      <form className="container form" onSubmit={handleSubmit} noValidate>
        <h2 className="formHeading">Sign Up</h2>

        <small> {errors.fNameError && errors.fNameError}</small>
        <input
          type="text"
          name="firstName"
          onChange={onInputChange}
          value={credentials.firstName}
          placeholder="Enter firstname"
        />

        <small> {errors.lNameError && errors.lNameError}</small>
        <input
          type="text"
          name="lastName"
          onChange={onInputChange}
          value={credentials.lastName}
          placeholder="Enter lastname"
        />

        <small> {errors.emailError && errors.emailError}</small>
        <input
          type="email"
          name="email"
          onChange={onInputChange}
          value={credentials.email}
          placeholder="Enter email"
        />

        <small> {errors.passwordError && errors.passwordError}</small>
        <input
          type="password"
          name="password"
          onChange={onInputChange}
          value={credentials.password}
          placeholder="Enter password"
        />

        <button type="submit">{loading ? "Signing up..." : "Sign Up"}</button>
      </form>
    </>
  );
};

export default Signup;
