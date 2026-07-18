import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
export const ProtectedRoute=({children})=>{
    const {usersession}=useSelector((state)=>state.auth)
    if(usersession){
        return children
    }
    else{
        return <Navigate to={"/login"}/>
    }
}