import { useContext } from "react";
import "./stories.scss";
import { AuthContext } from "../../context/authContext";


const Stories = () =>{

    const {currentUser} = useContext(AuthContext);

    //Temp Data
    const stories = [
        {
            id: 1,
            name: "Johnny Dough",
            img: "https://images.pexels.com/photos/14092389/pexels-photo-14092389.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 2,
            name: "Johnny Dough",
            img: "https://images.pexels.com/photos/14092389/pexels-photo-14092389.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 3,
            name: "Johnny Dough",
            img: "https://images.pexels.com/photos/14092389/pexels-photo-14092389.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 4,
            name: "Johnny Dough",
            img: "https://images.pexels.com/photos/14092389/pexels-photo-14092389.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
    ];

    return (
        <div className="stories">
                <div className="story">
                    <img src={"/upload/"+currentUser.profilePic}/>
                    <span>{currentUser.name}</span>
                    <button>+</button>
                </div>
            {stories.map(story=>(
                <div className="story" key={story.id}>
                    <img src={story.img}/>
                    <span>{story.name}</span>
                </div>
            ))}
        </div>
    );
};

export default Stories;