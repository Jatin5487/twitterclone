import axios from "axios";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getMyProfile } from "../Redux/userSlice";
import { USER_API_END_POINT } from "../utils/constant";

console.log("🔥 useGetProfile file imported"); // ✅ proves import
const useGetProfile = (id) => {
    const dispatch = useDispatch();
   
    useEffect(() => {
         if (!id) {
            return;
         }
           
           
        const fetchMyProfile = async () => {
            try {
                  
                const res = await axios.get(`${USER_API_END_POINT}/profile/${id}`, {
                    withCredentials: true
                });
             console.log("🔍 API user data:", res.data.user);
                dispatch(getMyProfile(res.data.user));
            } catch (error) {
                 console.error("❌ Profile fetch error:", error.response?.data || error.message);
            }
        }
        fetchMyProfile()
    }, [id, dispatch])
}

export default useGetProfile;