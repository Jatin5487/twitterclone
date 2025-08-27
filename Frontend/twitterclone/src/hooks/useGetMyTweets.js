import axios from "axios";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TWEET_API_END_POINT } from "../utils/constant";
import { getAllTweets } from "../Redux/tweet.Slice";


const useGetMyTweets = (id) => {
    const dispatch = useDispatch();
    const { refresh, isActive } = useSelector(store => store.tweet)


    const fetchMyTweets = async () => {
        try {
            const res = await axios.get(`${TWEET_API_END_POINT}/alltweets/${id}`, {
                withCredentials: true
            });
            console.log(res);

            dispatch(getAllTweets(res.data.tweets));
        } catch (error) {
            console.error("❌ Tweet fetch error:", error.response?.data || error.message);
        }
    }


    const followingTweetHandler = async () => {
        try {
            const res = await axios.get(`${TWEET_API_END_POINT}/followingTweets/${id}`, { withCredentials: true });
            console.log(res);
            dispatch(getAllTweets(res.data.tweets))
        } catch (error) {
            console.log("Error fetching following tweets:", error);

        }
    }
    useEffect(() => {
        if (isActive) {
            if (!id) return;
            fetchMyTweets()
        }else{
             followingTweetHandler()
        }
       
    }, [id, dispatch, refresh, isActive]);
}

export default useGetMyTweets;