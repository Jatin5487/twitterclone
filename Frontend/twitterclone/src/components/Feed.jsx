import React from "react";
import Posts from "./Posts";
import Tweet from "./Tweet";
import { useSelector } from "react-redux";
const Feed = () => {
  const {tweets} = useSelector(store => store.tweet)
  return (
    <div className="w-[40%] border border-gray-200 rounded-xl">
      <div>
        <Posts />
        {
          tweets?.map((tweet)=><Tweet key={tweet?._id} tweet={tweet}/> )
          
        }
        
      </div>
    </div>
  );
};

export default Feed;
