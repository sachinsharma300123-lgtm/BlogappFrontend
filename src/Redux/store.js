import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authsSice"
import userReducer from "./userSlice"


export const store=configureStore({
    reducer:{
       auth:authReducer,
       user:userReducer
       
    }
})