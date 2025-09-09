import { useState } from "react";
import "./update.scss";
import { makeRequest } from "../../axios";
import { useMutation, useQueryClient } from '@tanstack/react-query';

const Update = ({setOpenUpdate, user}) =>{

    const [cover,setCover] = useState(null);
    const[profile, setProfile] = useState(null);
    const [texts, setTexts] = useState({
        name: "",
        city: "",
        website: "",
    });

    const upload = async (file)=>{
        try{
            //have to create a new FormData object with the info from file bc you cannot just pass in the file
            const formData = new FormData();
            formData.append("file",file);
            const res = await makeRequest.post("/upload", formData);
            return res.data;//this is the url of the file
        }catch (err){
            console.log(err);
        }
    }

    const handleChange = event =>{
        setTexts((prev)=>({...prev, [event.target.name]: [event.target.value]}));
    }

    const queryClient = useQueryClient(); //the queryClient has already been created in the app.jsx file and wrapped the whole project in it so now I can useQueryClient anywhere to get data

  //using a mutation you can make an api request with the mutationFn. Used to create update and delete data. This is a useMutation hook from react query
  const mutation = useMutation({
        mutationFn: (user)=>{
            return makeRequest.put("/users",user); //the axios request to call the post route to add it to the posts table
        },
        onSuccess: () => {
        // Invalidate and refetch posts to show the new post as well
        queryClient.invalidateQueries(["user"]);
        },
    }
);

  const handleClick = async (event) =>{
    event.preventDefault();
    let coverUrl;
    let profileUrl;

    //if there is a new cover or profile pic then upload the new url else use the same old one
    coverUrl = cover ? await upload(cover): user.coverPic;
    profileUrl = profile ? await upload(profile): user.profilePic;

    mutation.mutate({...texts, coverPic: coverUrl, profilePic: profileUrl});
    setOpenUpdate(false);
  }
    return (
        <div className="update">
            Update
            <form>
                <input type="file" onChange={event=>setCover(event.target.files[0])}/>
                <input type="file" onChange={event=>setProfile(event.target.files[0])}/>
                <input type="text" name="name" onChange={handleChange}/>
                <input type="text" name="city" onChange={handleChange}/>
                <input type="text" name="website" onChange={handleChange}/>
                <button onClick={handleClick}>Update</button>
            </form>
            <button onClick={()=>setOpenUpdate(false)}>X</button>
        </div>
    )
}

export default Update;