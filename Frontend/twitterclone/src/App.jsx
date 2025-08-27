import React, { useEffect } from 'react'
import Body from './components/Body'
import { Toaster } from "react-hot-toast"
import { useDispatch } from 'react-redux'
import { getUsers } from './Redux/userSlice'

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      dispatch(getUsers(JSON.parse(storedUser)));
    }
  }, [dispatch]);

  return (
    <div>
      <Body />
      <Toaster />
    </div>
  )
}

export default App
