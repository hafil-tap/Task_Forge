import { useState,useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";



function Loginpage(){
    const navigate = useNavigate();

    const { login} = useContext(AuthContext);


    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [error,setError]=useState(null)





   const handleSubmit=async (e)=>{
    e.preventDefault()
    const result=await login(email,password)
    if(!result.success){
        setError(result.message);
        return
    }
    if(result.user.role=="employee"){
        navigate('/employee-dashboard')
    }else {
        navigate('/manager-dashboard')
    }
   }

    return(
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>

        {error && <p>{error}</p>}

        <button type="submit">Log in</button>
        </form>
    )
}

export default Loginpage;