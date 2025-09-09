import { useState } from "react";
import "./register.scss";
import { Link } from "react-router-dom";
import axios from "axios";

const Register = () => {

    const [inputs,setInputs] = useState({
        username:"",
        email:"",
        password:"",
        name:"",
    });

    const [err,setErr] = useState(null);


    const handleChange = (event) =>{
        setInputs((prev)=>({...prev, [event.target.name]: event.target.value}));

    }

    const handleClick = async (event) =>{
        event.preventDefault();
        try{
            await axios.post("http://localhost:8800/api/auth/register", inputs);
        }catch(err){
            setErr(err.response.data);
        }
    }

    console.log(err);

    return (
        <div className="register">
            <div className="card">
                <div className="left">
                    <h1>Share Your Travels</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tempor laoreet lobortis. Nulla tempor, quam quis sagittis imperdiet, mi nulla pulvinar eros, non eleifend felis magna ut felis. Quisque mattis justo id nisl consectetur consectetur</p>
                    <span>Have an Account?</span>
                    <Link to="/login">
                        <button>Login</button>
                    </Link>
                </div>
                <div className="right">
                    <h1>Register</h1>
                    <form>
                        <input type="text" placeholder="Username" name="username" onChange={handleChange}/>
                        <input type="email" placeholder="Email" name="email" onChange={handleChange}/>
                        <input type="password" placeholder="Password" name="password" onChange={handleChange}/>
                        <input type="text" placeholder="Name" name="name" onChange={handleChange}/>
                        {err && err}
                        <button onClick={handleClick}>Register</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;