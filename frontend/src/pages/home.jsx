import React from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";

const Home =({error ,user})=>{
    return <div className="min-h-[80vh] flex items-center justify-center">
        < div className="bg-white p-8 rounded shadow-md-full max-w-lg text-center">
        {error && <p className="text-red-500 ">{error}</p>}
        {user ? (<div><h2 className="text-2xl font-bold mb-4 text-gray-800">Welcome, {user.name}!</h2>
        <p className="text-gray-600">Email : {user.email}</p>
        </div>) :
        <div> (<h2 clssName="text-2xl font-bold mb-6 ">Please log in or register. </h2>
            <div calassName=" gap-y-4 justify-center flex flex-col">
                <link className="w-full text-white bg-blue-500 p-3 rounded-md hover:bg-blue-600 font-meduim" to="/login">Login</link>
                <link className="w-full text-gray-800 bg-gray-200 p-3 rounded-md hover:bg-gray-300 font-meduim" to="/register">Register</link>
            </div>
        )</div>}      
       </div>
       </div>
    
}
export default Home;