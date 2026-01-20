 import React from "react";
 import { useLocation } from "react-router-dom";

 function LoginFailed(){
    const location = useLocation();
    const message = location.state.message || "No message";

    return(
        <div>
            <h2>{message}</h2>
        </div>
    )
 }

 export default LoginFailed;