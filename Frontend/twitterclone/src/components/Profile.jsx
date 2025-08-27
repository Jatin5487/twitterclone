import React from "react";
import { IoMdArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import useGetProfile from "../hooks/useGetProfile";
import { followingUpdate } from "../Redux/userSlice";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import { getRefresh } from "../Redux/tweet.Slice";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, profile } = useSelector((store) => store.user);
  const { id } = useParams();
  useGetProfile(id); // ✅ only runs when user exists
  const dispatch = useDispatch();

  if (!user) {
    return <p>Loading user...</p>; // 🔴 user itself not ready
  }
  if (!profile) {
    return <p>Loading profile...</p>; // ✅ Show loader until profile fetched
  }

  const followAndUnfollowHandler = async () => {
    if (user?.following?.includes(id)) {
      //unfollow
      try {
        const res = await axios.post(
          `${USER_API_END_POINT}/unfollow/${id}`,
          { id: user?._id },
          { withCredentials: true }
        );
        console.log(res);
        dispatch(followingUpdate(id));
        dispatch(getRefresh());
        toast.success(res.data.message);
      } catch (error) {
        toast.error(error.response.data.message);
        console.log(error);
      }
    } else {
      //follow
      try {
        const res = await axios.post(
          `${USER_API_END_POINT}/follow/${id}`,
          { id: user?._id },
          { withCredentials: true }
        );
        console.log(res);
        dispatch(followingUpdate(id));
        dispatch(getRefresh());
        toast.success(res.data.message);
      } catch (error) {
        toast.error(error.response.data.message);
        console.log(error);
      }
    }
  };

  return (
    <div className="w-[50%] border-l border-r border-gray-200">
      <div>
        <div className="flex items-center py-2">
          <Link
            to="/"
            className="p-2 rounded-full hover:bg-gray-100 hover:cursor-pointer"
          >
            <IoMdArrowBack size="24px" />
          </Link>
          <div className="ml-2">
            <h1 className="font-bold text-lg">{profile?.name}</h1>
            <p className="text-gray-500 text-sm">10 post</p>
          </div>
        </div>
        <img
          src="https://pbs.twimg.com/profile_banners/1581707412922200067/1693248932/1080x360"
          alt="banner"
        />
        <div className="absolute top-60 ml-2 border-4 rounded-full border-white  ">
          <img
            className="rounded-full"
            src="https://media.licdn.com/dms/image/v2/D5603AQFTqaV896AVbA/profile-displayphoto-shrink_100_100/B56ZQoMgfcHoAY-/0/1735841158879?e=1757548800&v=beta&t=k9wz70tZLSHiee2HWFBAfhf5ZsvzCmtHIlIGeqnqq2k"
            height="100px"
            width="100px"
          />
        </div>

        <div className="text-right m-4">
          {(() => {
            console.log("👤 profile._id:", profile?._id, typeof profile?._id);
            console.log("🙋 user.following:", user?.following);
            console.log("Full User Object:", user);

            if (profile?._id === user?._id) {
              return (
                <button className="px-4 py-1 cursor-pointer hover:bg-gray-200 rounded-full border border-gray-400">
                  Edit Profile
                </button>
              );
            } else {
              return (
                <button
                  onClick={followAndUnfollowHandler}
                  className="px-4 py-1 cursor-pointer bg-black text-white  rounded-full border"
                >
                  {user.following.includes(id) ? "Following" : "Follow"}
                </button>
              );
            }
          })()}
        </div>

        <div></div>
        <div className="m-4">
          <h1 className="font-bold text-xl">{profile?.name}</h1>
          <p>{`@${profile?.username}`}</p>
        </div>
        <div className="m-4 text-sm">
          <p>
            🌐 Exploring the web's endless possibilities with MERN Stack 🚀 |
            Problem solver by day, coder by night 🌙 | Coffee lover ☕ | Join me
            on this coding journey!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
