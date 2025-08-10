import axios from "axios";
import { io } from "socket.io-client";


export const loginCall = async (userCredential, dispatch) => {
  dispatch({ type: "LOGIN_START" });
  try {
    const res = await axios.post("/auth/login", userCredential);
    const socket=io("ws://localhost:8900");
    socket.emit("addUser", res.data._id);
    
const user1=res.data;
   dispatch({ type: "LOGIN_SUCCESS", payload: {user1,socket}});
  } catch (err) {
    console.log("failure");

    dispatch({ type: "LOGIN_FAILURE", payload: err });
 
  }
};
export const loginCallremove = async (dispatch) => {
  
    dispatch({ type: "LOGIN_remove"});
  
};