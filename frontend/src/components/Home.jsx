import React, { useContext } from "react";
import AuthContext from "../context/authContext";
import HomeContent from "./HomeContent";
import HomeMessage from "./HomeMessage";

const Home = () => {
  const authContext = useContext(AuthContext);
  const { isLoggedIn } = authContext;

  return <>{isLoggedIn ? <HomeContent /> : <HomeMessage />}</>;
};

export default Home;
