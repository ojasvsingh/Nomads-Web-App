import "./leftBar.scss";
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined';
import TravelExploreOutlinedIcon from '@mui/icons-material/TravelExploreOutlined';
import { useContext } from "react";
import { AuthContext } from "../../context/authContext";

const LeftBar = ()=>{

    const {currentUser} = useContext(AuthContext);

    return(
        <div className="leftBar">
            <div className="container">
                <div className="menu">
                    <div className="user">
                        <img src={"/upload/"+currentUser.profilePic}/>
                        <span>{currentUser.name}</span>
                    </div>
                    <div className="item">
                        <PeopleOutlinedIcon />
                        <span>Friends</span>
                    </div>
                    <div className="item">
                        <MapOutlinedIcon/>
                        <span>Map</span>
                    </div>
                    <div className="item">
                        <EditNoteOutlinedIcon/>
                        <span>Blogs</span>
                    </div>
                    <div className="item">
                        <TravelExploreOutlinedIcon/>
                        <span>Explore</span>
                    </div>
                </div>
            </div>
        
        </div>
    );
}

export default LeftBar;