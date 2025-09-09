import moment from "moment";
import {db} from "../connect.js";
import jwt from "jsonwebtoken";

export const getPosts = (req,res)=>{
    const userId = req.query.userId;
    //using the cookie token to get the information for the user that is logged in. Using jsonwebtoken
    const token = req.cookies.accessToken;

    if(!token){
        return res.status(401).json("Not Logged In");
    }

    //verify the token because it expires and make sure it is a valid token. the userInfo is the data that is sent in through auth.js in controllers when you assigned it to "secretkey"
    jwt.verify(token, "secretkey", (err,userInfo)=>{
        if(err){
            return res.status(403).json("Token is not valid");
        }

        //if there is a userId then only select the posts from the user because we are on their profile page otherwise we are on home page and show everything they follow
        const q = userId !=="undefined" ? `SELECT p.*, u.id AS userId, name, profilePic FROM posts AS p JOIN users AS u on (u.id = p.userId) WHERE p.userId = ? ORDER BY p.createdAt DESC`  : `SELECT p.*, u.id AS userId, name, profilePic FROM posts AS p JOIN users AS u on (u.id = p.userId) LEFT JOIN relationships AS r ON (p.userId = r.followedUserId) WHERE r.followerUserId = ? OR p.userId=? ORDER BY p.createdAt DESC`;
        
        //if there is a userId only use that else use the userInfo.id
        db.query(q,[userId!=="undefined" ? userId : userInfo.id, userInfo.id], (err,data)=>{
            if (err) return res.status(500).json(err);
            return res.status(200).json(data);
        });
    });

}

export const addPost = (req,res)=>{
    //using the cookie token to get the information for the user that is logged in. Using jsonwebtoken
    const token = req.cookies.accessToken;

    if(!token){
        return res.status(401).json("Not Logged In");
    }

    //verify the token because it expires and make sure it is a valid token. the userInfo is the data that is sent in through auth.js in controllers when you assigned it to "secretkey"
    jwt.verify(token, "secretkey", (err,userInfo)=>{
        if(err){
            return res.status(403).json("Token is not valid");
        }

        const q = "INSERT INTO posts (`desc`, `img`, `createdAt`, `userId`) VALUES (?)";

        const values = [
            req.body.desc,
            req.body.img,
            moment(Date.now()).format("YYYY-MM-DD HH:mm:ss"), //moment library which makes it easy to format dates
            userInfo.id
        ]

        db.query(q,[values], (err,data)=>{
            if (err) return res.status(500).json(err);
            return res.status(200).json("Post has been created");
        });
    });
}


export const deletePost = (req,res)=>{
    //using the cookie token to get the information for the user that is logged in. Using jsonwebtoken
    const token = req.cookies.accessToken;

    if(!token){
        return res.status(401).json("Not Logged In");
    }

    //verify the token because it expires and make sure it is a valid token. the userInfo is the data that is sent in through auth.js in controllers when you assigned it to "secretkey"
    jwt.verify(token, "secretkey", (err,userInfo)=>{
        if(err){
            return res.status(403).json("Token is not valid");
        }

        const q = "DELETE FROM posts WHERE `id`=? AND `userId`=?";



        db.query(q,[req.params.id, userInfo.id], (err,data)=>{
            if (err) return res.status(500).json(err);
            if(data.affectedRows>0) return res.status(200).json("Post has been deleted");
            return res.status(403).json("You can only delete your posts");
        });
    });
}