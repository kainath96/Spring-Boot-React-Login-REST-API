 import React, {useState} from "react";
 import axios from "axios";
 import './LoginForm.css'
 import { useNavigate } from "react-router-dom";

 function Login(){

    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const [message,setMessage] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e){
         e.preventDefault();

        const loginData={
            username : username,
            password : password
        };

        axios.post('http://localhost:8080/login',loginData)
        .then(function(response){
            setMessage(response.data)
            navigate('/success', {state:{message:response.data}});
        })
        .catch(function(error){
            const errorMsg = error.response?.data || "Login failed. Please try again.";
            setMessage(errorMsg);
            navigate('/failed', { state: { message: errorMsg } });
    });
    }

    return(
        <div className="login-container">
                <h3>Login</h3>
            <form onSubmit={handleSubmit}>
                <label>Username</label>
                <br/>
                <input type="text" 
                placeholder="Enter the username"
                value={username} 
                onChange={function(e) {setUsername(e.target.value)}} required></input>
                <br/>
                <label>Password</label>
                <br/>
                <input type="password" 
                placeholder="Enter the password"
                value={password} 
                onChange={function(e) {setPassword(e.target.value)}} required></input>
                <br/>
                <button>Submit</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
 }

 export default Login;