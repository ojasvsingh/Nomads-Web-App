import { useContext, useState } from "react";
import "./comments.scss";
import { AuthContext } from "../../context/authContext";
import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import { makeRequest } from "../../axios";
import moment from "moment";

const Comments = ({postId}) =>{

    const [desc,setDesc] = useState("");
    const {currentUser} = useContext(AuthContext);
        
    const { isLoading, error, data } = useQuery({
        queryKey: ["comments"],
        queryFn: () => 
            makeRequest.get("/comments?postId="+postId).then((res)=>{
                return res.data;
            })
    });

    const queryClient = useQueryClient(); //the queryClient has already been created in the app.jsx file and wrapped the whole project in it so now I can useQueryClient anywhere to get data

    //using a mutation you can make an api request with the mutationFn. Used to create update and delete data. This is a useMutation hook from react query
    const mutation = useMutation({
        mutationFn: (newComment)=>{
            return makeRequest.post("/comments",newComment); //the axios request to call the post route to add it to the posts table
        },
        onSuccess: () => {
        // Invalidate and refetch posts to show the new post as well
        queryClient.invalidateQueries(["comments"]);
        },
        }
    );

  const handleClick = async (event) =>{
    event.preventDefault();
    mutation.mutate({desc, postId});
    setDesc("");
  }

    return (
        <div className="comments">
            <div className="write">
                <img src={currentUser.profilePic}/>
                <input type="text" placeholder="Write a Comment" value={desc} onChange={(event)=> setDesc(event.target.value)}/>
                <button onClick={handleClick}>Comment</button>
            </div>
            {isLoading ? "Loading" : data.map(comment=>(
                <div className="comment">
                    <img src={comment.profilePic} />
                    <div className="info">
                        <span>{comment.name}</span>
                        <p>{comment.desc}</p>
                    </div>
                    <span className="date">{moment(comment.createdAt).fromNow()}</span>
                </div>
            ))}
        </div>
    );
}

export default Comments;