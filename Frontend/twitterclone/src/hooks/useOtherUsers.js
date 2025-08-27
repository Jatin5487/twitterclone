import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getMyProfile, getOtherUsers } from "../Redux/userSlice";

const useOtherUsers = (id) => {
    const dispatch = useDispatch();
    useEffect(() => {
        if (!id) return; // wait until we have user id
        const fetchOtherUsers = async () => {
            try {
                const res = await axios.get(`${USER_API_END_POINT}/otherusers/${id}`, {
                    withCredentials: true
                })
          

                dispatch(getOtherUsers(res.data.otherusers))//  this otheruser is come from the backend and this will be used to display the other users in the user list page from the frontend so this is what where we used while calling api.
            } catch (error) {
                console.error("Error fetching other users:", error);
            }
        }
        fetchOtherUsers();
    }, [id])
}

export default useOtherUsers;