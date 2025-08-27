import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { CiBookmark } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiUser } from "react-icons/ci";
import { CiLogout } from "react-icons/ci";
import { Link,useNavigate } from 'react-router-dom';
import { useSelector,useDispatch } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant"; 
import toast from "react-hot-toast";
import { getOtherUsers, getMyProfile, getUsers } from "../Redux/userSlice";

const Leftsidebar = () => {
   const {user} = useSelector(store=>store.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const logoutHandler = async () => {
        try {
            const res = await axios.post(`${USER_API_END_POINT}/logout`);
            dispatch(getUsers(null));
            dispatch(getOtherUsers(null));
            dispatch(getMyProfile(null));
            navigate('/login');
            toast.success(res.data.message);
        } catch (error) {
            console.log(error);
        }
    }
  return (
    <div className="w-[20%]">
      <div>
        <div>
          <img className="w-[25px] ml-4" src="x-logo.png" alt="" />
        </div>
        <div className="my-4 w-[full]">
          <Link
            to="/"
            className="flex items-center my-2 py-2 px-4  hover:bg-gray-200 cursor-pointer rounded-full"
          >
            <IoHomeOutline size="20px" />
            <h5 className="font-semibold ml-3">Home</h5>
          </Link>

          <div className="flex items-center my-2 py-2 px-4  hover:bg-gray-200 cursor-pointer rounded-full">
            <CiSearch size="20px" />
            <h5 className="font-semibold ml-3">Explore</h5>
          </div>

          <div className="flex items-center my-2 py-2 px-4  hover:bg-gray-200 cursor-pointer rounded-full">
            <IoIosNotificationsOutline size="20px" />
            <h5 className="font-semibold ml-3">Notification</h5>
          </div>

          <Link
            to={`/profile/${user?._id}`}
            className="flex items-center my-2 py-2 px-4  hover:bg-gray-200 cursor-pointer rounded-full"
          >
            <CiUser size="20px" />
            <h5 className="font-semibold ml-3">Profile</h5>
          </Link>

          <div className="flex items-center my-2 py-2 px-4  hover:bg-gray-200 cursor-pointer rounded-full">
            <CiBookmark size="20px" />
            <h5 className="font-semibold ml-3">Bookmarks</h5>
          </div>

          <div onClick={logoutHandler} className="flex items-center my-2 py-2 px-4  hover:bg-gray-200 cursor-pointer rounded-full">
            <CiLogout size="20px" />
            <h5 className="font-semibold ml-3">Logout</h5>
          </div>

          <button className="bg-[#1DA1F2] text-white py-1 px-12 rounded-full ml-3 my-2 font-semibold cursor-pointer">
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default Leftsidebar;
