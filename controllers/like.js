import {db} from "../connect.js";
import jwt from "jsonwebtoken";

export const getLikes = (req,res)=>{
    const q = "SELECT userId FROM likes WHERE postId = ?";

    db.query(q,[req.query.postId], (err,data)=>{
        if (err) return res.status(500).json(err);
        return res.status(200).json(data.map(like=>like.userId));
    });
}

export const addLike = (req,res)=>{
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

        const q = "INSERT INTO likes (`userId`,`postId`) VALUES (?)";

        const values = [
            userInfo.id,
            req.body.postId
        ];

        db.query(q,[values], (err,data)=>{
            if (err) return res.status(500).json(err);
            return res.status(200).json("Post has been liked");
        });
    });
}

export const deleteLike = (req,res)=>{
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

        const q = "DELETE FROM likes WHERE `userId` = ? AND `postId` = ?";

        db.query(q,[userInfo.id, req.query.postId], (err,data)=>{
            if (err) return res.status(500).json(err);
            return res.status(200).json("Post has been disliked");
        });
    });
}