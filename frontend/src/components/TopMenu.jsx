import {Link} from "react-router-dom";
import {API_BASE_URL} from "../services/apiConfig.js";


export default function TopMenu({ user }) {
    const profilePicSrc = user?.profile_pic
        ? `${API_BASE_URL}/uploads/${user.profile_pic}`
        : '/emptyPFP.jpg'; // this fallback must exist in your React public folder

    return (
        <header className="top-header">
            <img src="/Vector.png" alt="Logo" className="logo" />
            <Link to="/Profile">
                <img
                    src={profilePicSrc}
                    alt="pfp"
                    className="profile-icon"
                />
            </Link>
        </header>
    );
}