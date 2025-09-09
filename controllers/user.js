import {db} from "../connect.js";
import jwt from "jsonwebtoken";
 // make all of the functions here that are called through the server request

export const getUser = (req,res) =>{
    const userId = req.params.userId;
    const q = "SELECT * FROM users WHERE id=?";

    db.query(q, [userId], (err,data)=>{
        if(err) return res.status(500).json(err);
        const {password, ...info} = data[0];
        return res.json(info);
    });
}

export const updateUser = (req,res) =>{
    const token = req.cookies.accessToken;
    if(!token) return res.status(401).json("Not authenticated");

    jwt.verify(token, "secretkey", (err,userInfo)=>{
        if(err) return res.status(403).json("Token is not valid");

        const q = "UPDATE users SET `name`=?, `city`=?, `website`=?, `profilePic`=?, `coverPic`=? WHERE id=?";

        db.query(q, [
            req.body.name,
            req.body.city,
            req.body.website,
            req.body.coverPic,
            req.body.profilePic,
            userInfo.id
        ], (err,data)=>{
            if(err) res.status(500).json(err);
            //if updated the user then return the updated response
            if(data.affectedRows>0) return res.json("Updated");
            return res.status(403).json("You can only update your posts");
        });
    });
}

//UPDATING THE USER PROFILE. HAVE TO GET THE TOKEN STILL WORKING ON THAT getUser function. 
//No big issues just the image issue-- images not showing up on posts page or profile page. Will fix later I think. 