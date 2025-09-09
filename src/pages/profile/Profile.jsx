import "./profile.scss";
import PlaceIcon from "@mui/icons-material/Place";
import LanguageIcon from "@mui/icons-material/Language";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Posts from "../../components/posts/Posts";
import Update from "../../components/update/Update";
import {useQuery, useQueryClient,useMutation} from '@tanstack/react-query';
import { makeRequest } from "../../axios"; 
import { useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/authContext";


const Profile = () =>{

    const [openUpdate, setOpenUpdate] = useState(false);
    const { currentUser } = useContext(AuthContext);

    //to get the userId useLocation().pathname returns the whole url back and then split it on "/" to get the last value which is the userId
    const userId = parseInt(useLocation().pathname.split("/")[2])

    const { isLoading, error, data } = useQuery({
        queryKey: ["user"],
        queryFn: () => 
            makeRequest.get("/users/find/"+userId).then((res)=>{
                return res.data;
            })
    });

    const { isLoading: rIsLoading, data:relationshipData } = useQuery({
        queryKey: ["relationship"],
        queryFn: () => 
            makeRequest.get("/relationships?followedUserId="+userId).then((res)=>{
                return res.data;
            })
    });

    const queryClient = useQueryClient(); //the queryClient has already been created in the app.jsx file and wrapped the whole project in it so now I can useQueryClient anywhere to get data

  //using a mutation you can make an api request with the mutationFn. Used to create update and delete data. This is a useMutation hook from react query
    const mutation = useMutation({
        mutationFn: (following)=>{
            if(following) return makeRequest.delete("/relationships?userId="+userId);
            return makeRequest.post("/relationships", {userId}); //the axios request to call the post route to add it to the posts table
        },
        onSuccess: () => {
        // Invalidate and refetch posts to show the new post as well
        queryClient.invalidateQueries(["relationship"]);
        },
    }
);

    const handleFollow = ()=>{
        mutation.mutate(relationshipData.includes(currentUser.id))
    }

    return (
        <div className="profile">
            { isLoading ? "Loading" : <>
            <div className="images">
                <img src={"/upload/"+data.coverPic} alt="" className="cover" />
                <img src={"/upload/"+data.profilePic} alt="" className="profilePic" />
            </div>
            <div className="profileContainer">
                <div className="userInfo">
                    <div className="left"></div>
                    <div className="center">
                        <span>{data.name}</span>
                        <div className="info">
                            <div className="item">
                                <PlaceIcon />
                                <span>{data.city}</span>
                            </div>
                            <div className="item">
                                <LanguageIcon />
                                <span>{data.website}</span>
                            </div>
                        </div>
                        {rIsLoading ? "Loading" : userId === currentUser.id ? (<button onClick={()=>setOpenUpdate(true)}>edit</button>):  <button onClick={handleFollow}>{relationshipData.includes(currentUser.id)? "Following" : "Follow"}</button>}
                    </div>
                    <div className="right">
                        <EmailOutlinedIcon/>
                        <MoreVertIcon/>
                    </div>
                </div>
                <Posts userId = {userId} />
            </div></>}
            {openUpdate && <Update setOpenUpdate={setOpenUpdate} user={data}/>}
        </div>
    );
}

export default Profile;