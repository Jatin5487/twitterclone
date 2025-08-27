import React, { useState } from "react";
import { CiImageOn } from "react-icons/ci";
import { TWEET_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { getRefresh, getIsActive } from "../Redux/tweet.Slice";


const Posts = () => {
  const [description, setDescription] = useState("");
  const {user} = useSelector(store=>store.user)
  const {isActive} = useSelector(store=>store.tweet)
 const dispatch = useDispatch();

  const submitHandler = async () => {
    try {
      const res = await axios.post(
        `${TWEET_API_END_POINT}/create`,
        { description, id:user?._id},// this is work like a json body which we used in node.js to send data in db.
        { withCredentials: true }
      );
     dispatch(getRefresh())
      if(res.data.success){
        toast.success(res.data.message)
       
      }
    } catch (error) {
        console("the error is", error)
    }
    setDescription("")
  };

  const forYouHandler = () =>{
    dispatch(getIsActive(true));
  }

  const followingHandler = () =>{
    dispatch(getIsActive(false));
  }
  return (
    <div className="w-[100%] ">
      <div>
        <div className="flex items-center justify-evenly border-b border-gray-200">
          <div onClick={forYouHandler}
            className={` ${isActive? "border-b-4 border-blue-600" :"border-b-4 border-transparent"} "border-b-4 border-blue-600" : "border-b-4 border-transparent"} cursor-pointer hover:bg-gray-200 w-full text-center px-4 py-3`}
          >
            <h1 className="font-semibold text-gray-600 text-lg">For you</h1>
          </div>
          <div onClick={followingHandler}
            className={` ${!isActive? "border-b-4 border-blue-600" :"border-b-4 border-transparent"} "border-b-4 border-blue-600" : "border-b-4 border-transparent"} cursor-pointer hover:bg-gray-200 w-full text-center px-4 py-3`}
          >
            <h1 className="font-semibold text-gray-600 text-lg">Following</h1>
          </div>
        </div>
        <div>
          <div className="flex items-center p-4">
            <div>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ1JwsRNNf7LxYyvyBktWykC9CKzbRz8VzRA&s"
                height="40px"
                width="40px"
              />
            </div>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full outline-none border-none text-l ml-2"
              type="text"
              placeholder="What is happening?!"
            />
          </div>
          <div className="flex items-center justify-between p-4 border-b border-gray-300">
            <div>
              <CiImageOn size="24px" />
            </div>
            <button
              onClick={submitHandler}
              className="bg-[#1D9BF0] cursor-pointer px-4 py-1 text-lg text-white text-right border-none rounded-full "
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Posts;
