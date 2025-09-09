import { db } from "../connect.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = (req,res)=>{
    // check user if they exist 

    // ? provides extra security to hide what you are looking for, here it would be req.body.username
    const q = "SELECT * FROM users WHERE username = ?";

    db.query(q,[req.body.username], (err,data)=>{
        if(err) return res.status(500).json(err);
        if(data.length) return res.status(409).json("User already exists"); 
        // if no then create a new user while hashing the password
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(req.body.password,salt);

        const q = "INSERT INTO users (`username`,`email`,`password`,`name`) VALUE (?)";

        const values = [req.body.username,req.body.email,hashedPassword, req.body.name];

        db.query(q,[values], (err,data)=>{
            if(err) return res.status(500).json(err);
            return res.status(200).json("User has been created");
        });
    });


    
}

export const login = (req,res)=>{
    const q = "SELECT * FROM users WHERE username= ?";

    db.query(q,[req.body.username], (err,data)=>{
        if(err) return res.status(500).json(err);
        if(data.length ===0){
            return res.status(404).json("User not found");
        }

        //bcrypt method that checks a hashed password with a password written in plain text. Returns a boolean
        const checkPassword = bcrypt.compareSync(req.body.password, data[0].password);

        if(!checkPassword){
            return res.status(400).json("Wrong Password or Username");
        }

        //creates a web token to check if the id of the person doing things matches with the id of the posts they are acting on (Delete a post for example)
        const token = jwt.sign({id:data[0].id}, "secretkey");

        //destructure the data arr to separate the password with the other data
        const {password, ...others} = data[0];

        res.cookie("accessToken", token, {
            httpOnly:true //makes sure that random scripts cannot use our cookie
        }).status(200).json(others);
    });

}

export const logout = (req,res)=>{
    res.clearCookie("accessToken",{
        secure:true,
        sameSite:"none"
    }).status(200).json("User has been logged out");
    
}