import React from "react";
import Leftsidebar from "./Leftsidebar";
import Rightsidebar from "./Rightsidebar";
import Feed from "./Feed";
import { Outlet } from "react-router-dom";
import useOtherUsers from "../hooks/useOtherUsers";
import { useSelector } from "react-redux";
import useGetMyTweets from "../hooks/useGetMyTweets";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Home = () => {
  
  const {user, otherUsers} = useSelector(store=>store.user)
 const navigate = useNavigate();

  useEffect(()=>{
    if (!user) {
      navigate("/login");
    }
  },[]);

  useOtherUsers(user?._id)
  useGetMyTweets(user?._id)
  return (
    <div className="flex justify-between w-[80%] m-auto mt-1.5">
      <Leftsidebar />
      <Outlet />
      <Rightsidebar otherUsers={otherUsers}/>
    </div>
  );
};

export default Home;
