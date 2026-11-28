import { Navigate } from "react-router-dom";

const Protected = ({ children }) => {
  if (!JSON.parse(localStorage.getItem("isAuthenticated"))) {
    return <Navigate replace to="/signin"/>;
  }
  return children;
};

export default Protected;