import {Link} from "react-router-dom"
import "./NavBar.css"
import {useNavigate} from "react-router-dom"

export const NavigationBar = () => {
    const navigate = useNavigate()
    return (
        <ul className="navbar">
            <li className="navbar-item">
                <Link to="/AllPosts">All Posts</Link>
            </li>
            <li className="navbar-item">
                <Link to="/MyPosts">My Posts</Link>
            </li>
            <li className="navbar-item">
            <Link to="/Favorites">Favorites</Link>
            </li>
            <li className="navbar-item">
                <Link to="/NewPost">New Post</Link>
            </li>
            <li className="navbar-item">
                <Link to="/Profile">Profile</Link>
            </li>
             <li className="navbar-item navbar-logout">
            <Link className="navbar-item"
            to=""
            onClick={() => {
                localStorage.removeItem("honey_user")
                navigate("/",{replace: true})
            }}
            >
                Logout 
                </Link>
                </li>
        </ul>
    )
}