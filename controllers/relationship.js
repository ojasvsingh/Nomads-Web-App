import {db} from "../connect.js";
import jwt from "jsonwebtoken";

export const getRelationships = (req,res)=>{
    const q = "SELECT followerUserId FROM relationships WHERE followedUserId = ?";

    db.query(q,[req.query.followedUserId], (err,data)=>{
        if (err) return res.status(500).json(err);
        return res.status(200).json(data.map(relationship=>relationship.followerUserId));
    });
}

export const addRelationship = (req,res)=>{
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

        const q = "INSERT INTO relationships (`followerUserId`,`followedUserId`) VALUES (?)";

        const values = [
            userInfo.id,
            req.body.userId
        ];

        db.query(q,[values], (err,data)=>{
            if (err) return res.status(500).json(err);
            return res.status(200).json("Following");
        });
    });
}

export const deleteRelationship = (req,res)=>{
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

        const q = "DELETE FROM relationships WHERE `followerUserId` = ? AND `followedUserId` = ?";

        db.query(q,[userInfo.id, req.query.userId], (err,data)=>{
            if (err) return res.status(500).json(err);
            return res.status(200).json("User has been unfollowed");
        });
    });
}