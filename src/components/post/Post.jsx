import "./post.scss";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import TextsmsOutlinedIcon from "@mui/icons-material/TextsmsOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Link } from "react-router-dom";
import { Share } from "@mui/icons-material";
import Comments from "../comments/Comments";
import { useContext, useState } from "react";
import moment from "moment";
import {useQuery, useQueryClient,useMutation} from '@tanstack/react-query';
import { makeRequest } from "../../axios";
import { AuthContext } from "../../context/authContext";

const Post = ({post}) =>{

    const [commentOpen,setCommentOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const {currentUser} = useContext(AuthContext);

    const { isLoading, error, data } = useQuery({
        queryKey: ["likes",post.id],
        queryFn: () => 
            makeRequest.get("/likes?postId="+post.id).then((res)=>{
                return res.data;
            })
    });

    const queryClient = useQueryClient(); //the queryClient has already been created in the app.jsx file and wrapped the whole project in it so now I can useQueryClient anywhere to get data

  //using a mutation you can make an api request with the mutationFn. Used to create update and delete data. This is a useMutation hook from react query
    const mutation = useMutation({
        mutationFn: (liked)=>{
            if(liked) return makeRequest.delete("/likes?postId="+post.id);
            return makeRequest.post("/likes", {postId: post.id}); //the axios request to call the post route to add it to the posts table
        },
        onSuccess: () => {
        // Invalidate and refetch posts to show the new post as well
        queryClient.invalidateQueries(["likes"]);
        },
    }
);

const deleteMutation = useMutation({
    mutationFn: (postId)=>{
        return makeRequest.delete("/posts/"+postId); //the axios request to call the post route to add it to the posts table
    },
    onSuccess: () => {
    // Invalidate and refetch posts to show the new post as well
    queryClient.invalidateQueries(["posts"]);
    },
}
);

    const handleLike = ()=>{
        mutation.mutate(data.includes(currentUser.id))
    }

    const handleDelete = ()=>{
        deleteMutation.mutate(post.id)
    }

    console.log(post);
    return (
        <div className="post">
            <div className="container">
                <div className="user">
                    <div className="userInfo">
                        <img src={"./upload/"+post.profilePic} />
                        <div className="details">
                            <Link to={`/profile/${post.userId}`} style={{textDecoration:"none", color:"inherit"}}>
                                <span className="name">{post.name}</span>
                            </Link>
                            <span className="date">{moment(post.createdAt).fromNow()}</span>
                        </div>
                    </div>
                    <MoreHorizIcon onClick={()=>setMenuOpen(!menuOpen)}/>
                        {(menuOpen && post.userId === currentUser.id) && <button onClick={handleDelete}>Delete</button>}
                </div>
                <div className="content"> 
                    <p>{post.desc}</p>
                    {post.img && <img src={"./upload/"+post.img}/>}
                </div>
                <div className="info">
                    <div className="item">
                        {isLoading ? "loading" : data.includes(currentUser.id)  ? <FavoriteOutlinedIcon style={{color:"red"}} onClick={handleLike}/> : <FavoriteBorderOutlinedIcon onClick={handleLike}/> }
                        {data? data.length: "0"} Likes
                    </div>
                    <div className="item" onClick={()=>setCommentOpen(!commentOpen)}>
                        <TextsmsOutlinedIcon/>
                        20 Comments
                    </div>
                    <div className="item">
                        <ShareOutlinedIcon/>
                        Share
                    </div>
                </div>
                {commentOpen && <Comments postId={post.id}/>}
            </div>
        </div>
    )
}

export default Post;