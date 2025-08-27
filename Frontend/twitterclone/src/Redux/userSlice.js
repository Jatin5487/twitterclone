import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState:{
        user: null,
        otherUsers:null,
        profile:null
 },
 reducers:{
    getUsers:(state, action)=>{
        state.user = action.payload;// This will set the user state to the payload received and tjis will be used to display the user information in the profile page from the frontend
    },
    getOtherUsers:(state, action)=>{
        state.otherUsers = action.payload; // This will set the otherUsers state to the payload received and this will be used to display the other users in the user list page from the frontend
    },
    getMyProfile:(state, action)=>{
        state.profile = action.payload; // This will set the profile state to the payload received and this will be used to display the user profile information in the profile page from the frontend 
    },
    followingUpdate:(state, action)=>{
        //unfollow logic goes here
        if(state.user.following.includes(action.payload)){
            state.user.following = state.user.following.filter((itmeId)=>{
                return itmeId !== action.payload
            })
        }else{
            //follow logic goes here    
            state.user.following.push(action.payload)
        }
    }
 }
});

export const {getUsers, getOtherUsers, getMyProfile, followingUpdate} = userSlice.actions;
export default userSlice.reducer ; // Exporting the reducer to be used in the store