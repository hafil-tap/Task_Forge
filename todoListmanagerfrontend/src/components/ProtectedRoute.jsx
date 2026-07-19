import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useContext(AuthContext);

  // TODO 1: if loading is true, return something like <p>Loading...</p> (don't decide anything yet)
if(loading){
    return <p>Loding......</p>
}else if(!user){

    return <Navigate to="/login"/>
    
}

if(allowedRole && allowedRole!==user.role){
    return <Navigate to="/login"/>
}


return children;

  // TODO 2: if there's no user, return <Navigate to="/login" />

  // TODO 3: if allowedRole is provided AND user.role doesn't match it,
  //         return <Navigate to="/login" /> (or wherever makes sense)

  // TODO 4: otherwise, render children
};

export default ProtectedRoute;