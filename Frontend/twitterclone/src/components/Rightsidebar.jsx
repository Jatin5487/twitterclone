import React from "react";
import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";

const Rightsidebar = ({otherUsers}) => {
  return (
    <div className="w-[20%]">
      <div className="flex items-center p-2 outline-none bg-gray-200 rounded-full">
        <CiSearch size="20px" />
        <input
          type="text"
          placeholder="search"
          className="outline-none px-2 bg-transparent"
        />
      </div>

      <div className="p-4 bg-gray-200 rounded-xl my-2">
        <h1 className="mb-2">Who to follow</h1>

        {
          otherUsers?.map((user=>{
            return(
              <div key ={user?._id} className="flex items-center justify-between my-3">
          <div className="flex">
            <div>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ1JwsRNNf7LxYyvyBktWykC9CKzbRz8VzRA&s"
                className="w-10 h-10 object-cover rounded-full flex-shrink-0"
              />
            </div>
            <div className="ml-2">
              <h1>{user.name}</h1>
              <p className="text-sm">{`@${user.name}`}</p>
            </div>
          </div>
          <div>

            <Link to={`/profile/${user?._id}`}>
            <button className="bg-black text-white rounded-full px-3 py-1 cursor-pointer">
              Profile
            </button>
            </Link>
          </div>
        </div>
            )
          }))
        }
      </div>
    </div>
  );
};

export default Rightsidebar;
