import react from "react"
import { Link } from "react-router-dom"
import axios from "axios" 
import { useNavigate } from "react-router-dom"

function NavBar({user,setUser}){
    const navigate = useNavigate();
    const handleLogout = async ()=>{
        await axios.post("/api/auth/logout");
        setUser(null);
        navigate("/login");
      
    }
return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between items-center flex justify-between items-center">
    <Link to="/" clssName="font-bold">Pern Auth</Link>
    <div>
        {user ? (
            <button onClick={handleLogout} className="cursor-pointer bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" >Logout</button>
        ) : (
            <>
            <Link to="/login" className="cursor-pointer mx-2">Login</Link>
            <Link to="/register" className="cursor-pointer mx-2">Register</Link>
            </>
        )}
    </div>

    </nav>
)
}
export default NavBar;