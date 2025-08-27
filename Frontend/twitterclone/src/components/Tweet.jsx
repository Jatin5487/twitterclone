import React from "react";
import { FaRegComment } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { CiBookmark } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { TWEET_API_END_POINT } from "../utils/constant";
import { getRefresh } from "../Redux/tweet.Slice";
import toast from "react-hot-toast";

const Tweet = ({ tweet }) => {
  const { user } = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const likeOrDislikeHandler = async (id) => {
    try {
      const res = await axios.put(
        `${TWEET_API_END_POINT}/like/${id}`,
        { id: user?._id },
        { withCredentials: true }
      );
      dispatch(getRefresh());
      toast.success(res.data.message);
    } catch (error) {
      toast.success(error.response.data.message);
      console.log("this error is tweet like message", error);
    }
  };

  const deleteTweetHandler = async (id) => {
    try {
      const res = await axios.delete(`${TWEET_API_END_POINT}/delete/${id}`,{withCredentials:true});
      console.log(res);
      dispatch(getRefresh());
      toast.success(res.data.message);
    } catch (error) {
      toast.success(error.respone.data.message);
      console.log(error);
    }
  };

  return (
    <div className="border-b border-gray-200">
      <div>
        <div className=" flex p-4">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ1JwsRNNf7LxYyvyBktWykC9CKzbRz8VzRA&s"
            className="w-10 h-10 object-cover rounded-full flex-shrink-0"
          />
          <div className="ml-2 w-full">
            <div className="flex items-center">
              <h1 className="font-bold">{tweet?.userDetails[0]?.name}</h1>
              <p className="ml-2">{`@${tweet?.userDetails[0]?.username} . 1m`}</p>
            </div>
            <div>
              <p className="text-sm text-gray-800 mt-1">{tweet?.description}</p>
            </div>
            <div className="flex justify-between my-3">
              <div className="flex items-center">
                <div className="p-2 hover:bg-gray-300 rounded-full cursor-pointer">
                  <FaRegComment />
                </div>
                <p>0</p>
              </div>
              <div className="flex items-center">
                <div
                  onClick={() => likeOrDislikeHandler(tweet?._id)}
                  className="p-2 hover:bg-gray-300 rounded-full cursor-pointer"
                >
                  <CiHeart size="22px" />
                </div>
                <p>{tweet?.like?.length}</p>
              </div>
              <div className="flex items-center">
                <div className="p-2 hover:bg-gray-300 rounded-full cursor-pointer">
                  <CiBookmark size="22px" />
                </div>
                <p>0</p>
              </div>

              {
              user?._id === tweet?.userId && (
                <div
                  onClick={() => deleteTweetHandler(tweet?._id)}
                  className="flex items-center"
                >
                  <div className="p-2 hover:bg-gray-300 rounded-full cursor-pointer">
                    <MdDeleteOutline size="22px" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tweet;
