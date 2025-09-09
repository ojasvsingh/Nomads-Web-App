import { db } from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

//this is the part function that actually queries and gets the information from the sql database

export const getComments = (req,res)=>{    
            const q = `SELECT c.*, u.id AS userId, name, profilePic FROM comments AS c JOIN users AS u on (u.id = c.userId)
            WHERE c.postId = ?
            ORDER BY c.createdAt DESC`;
    
            db.query(q,[req.query.postId], (err,data)=>{
                if (err) return res.status(500).json(err);
                return res.status(200).json(data);
            });
}

export const addComment = (req,res)=>{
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

        const q = "INSERT INTO comments (`desc`, `createdAt`, `userId`, `postId`) VALUES (?)";

        const values = [
            req.body.desc,
            moment(Date.now()).format("YYYY-MM-DD HH:mm:ss"), //moment library which makes it easy to format dates
            userInfo.id,
            req.body.postId
        ];

        db.query(q,[values], (err,data)=>{
            if (err) return res.status(500).json(err);
            return res.status(200).json("Comment has been created");
        });
    });
}