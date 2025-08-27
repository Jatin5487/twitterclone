import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { USER_API_END_POINT } from "../utils/constant";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getUsers } from "../Redux/userSlice";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const loginSignupHandler = () => {
    setIsLogin(!isLogin);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log({  email, password });

    if (isLogin) {
      //login
      try {
        const res = await axios.post(
          `${USER_API_END_POINT}/login`,
          { email, password },
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );
        
        dispatch(getUsers(res?.data?.user));
        console.log("login", res?.data?.user);
        if (res.data.success) {
          // save user in localStorage
          localStorage.setItem("user", JSON.stringify(res.data.user));

          dispatch(getUsers(res.data.user));
          navigate("/");
          toast.success(res.data.message);
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
        console.log(error);
      }
    } else {
      //signup
      try {
        const res = await axios.post(
          `${USER_API_END_POINT}/register`,
          { name, username, email, password },
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,
          }
        );
        if (res.data.success) {
          setIsLogin(true);
          toast.success(res.data.message);
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong");
        console.log(error);
      }
    }
  };
  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <div className="flex items-center w-[80%] justify-evenly ">
        <div>
          <img className="w-[300px] ml-4" src="x-logo.png" alt="" />
        </div>

        <div>
          <h1 className="font-bold text-6xl mb-2">Happening Now..</h1>
          <h1 className="font-bold text-3`xl mt-4 mb-2">
            {!isLogin ? "SignUp" : "Login"}
          </h1>
          <form className="flex flex-col" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="w-[50%] rounded-full px-3 py-1 my-1 font-semibold border border-gray-600 outline-blue-400"
                />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-[50%] rounded-full px-3 py-1 my-1 font-semibold border border-gray-600 outline-blue-400"
                />
              </>
            )}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-[50%] rounded-full px-3 py-1 my-1 font-semibold border border-gray-600 outline-blue-400"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-[50%] rounded-full px-3 py-1 my-1 font-semibold border border-gray-600 outline-blue-400"
            />
            <button className="border border-black-1 w-[50%] rounded-full px-2 py-1 mt-2 bg-sky-600 text-white cursor-pointer">
              {" "}
              {!isLogin ? "Create Account" : "Login"}
            </button>
            <h1>
              {isLogin
                ? "Do not have an account? "
                : "Already have an account? "}
              <span
                className="text-blue-400 font-bold cursor-pointer"
                onClick={loginSignupHandler}
              >
                {isLogin ? "SignUp" : "Login"}
              </span>
            </h1>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
