import {createSlice} from "@reduxjs/toolkit"

const authSlice=createSlice({
    name:"auth",
    initialState:{
        loading:false,
        usersession:localStorage.getItem("user")?
        JSON.parse(localStorage.getItem("user")):null,
    },
    reducers:{
        setUsersession:(state,action)=>{
            state.usersession=action.payload
        },
        logout:(state,action)=>{
            state.usersession=null
            localStorage.removeItem("user")
        },
        // setLoading:(state,action)=>{
        //     state.loading=action.payload
        // }
    }
})
export const{setUsersession,logout}=authSlice.actions
export default authSlice.reducer