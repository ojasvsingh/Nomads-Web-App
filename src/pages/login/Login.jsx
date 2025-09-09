import { Link, useNavigate } from "react-router-dom";
import "./login.scss";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/authContext";

const Login = () =>{
    const [inputs,setInputs] = useState({
        username:"",
        password:"",
    });

    const [err,setErr] = useState(null);

    const navigate = useNavigate(); //helps navigate to the specific url needed. Part of react-dom. Is used after pressing the login button.


    const handleChange = (event) =>{
        setInputs((prev)=>({...prev, [event.target.name]: event.target.value}));

    }

    const {login} = useContext(AuthContext);

    const handleLogin = async(event) =>{
        event.preventDefault();
        try{
            await login(inputs);
            navigate("/"); //navigate to the home page after the login input is processed
        } catch(err){
            setErr(err.response.data);
        }
    }

    return (
        <div className="login">
            <div className="card">
                <div className="left">
                    <h1>Nomads</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tempor laoreet lobortis. Nulla tempor, quam quis sagittis imperdiet, mi nulla pulvinar eros, non eleifend felis magna ut felis. Quisque mattis justo id nisl consectetur consectetur</p>
                    <span>Don't Have an Account?</span>
                    <Link to="/register">
                        <button>Register</button>
                    </Link>
                </div>
                <div className="right">
                    <h1>Login</h1>
                    <form>
                        <input type="text" placeholder="Username" name="username" onChange={handleChange}/>
                        <input type="password" placeholder="Password" name="password" onChange={handleChange}/>
                        {err&&err}
                        <button onClick={handleLogin}>Login</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;