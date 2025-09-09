//createContext comes from react ContextAPI and it lets components passinformation without passing props
//useful for when you have to go in very deep
import axios from "axios";
import { createContext } from "react";
import {useState} from "react";
import { useEffect } from "react";

export const AuthContext = createContext();

export const AuthContextProvider = ({children}) =>{
    const [currentUser, setCurrentUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null); //since it returns it as a string use JSON parse to change it into a boolean


    const login = async (inputs) => {
        const res = await axios.post("http://localhost:8800/api/auth/login", inputs,{
            withCredentials:true //this is used because we are using cookies, it tells axios to send cookies along with the request to the server
        })

        setCurrentUser(res.data); 
    };

    useEffect(()=>{
        localStorage.setItem("user", JSON.stringify(currentUser)) //have to use stringify to turn it into a string because currentUser is an object with all of the user info but local storage only takes strings
    },[currentUser]);

    return (
        <AuthContext.Provider value={{currentUser,login}}>
            {children}
        </AuthContext.Provider>
    );
};