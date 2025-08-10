import { createContext, useEffect, useReducer } from "react";
import AuthReducer from "./AuthReducer";
import { io } from "socket.io-client";



const INITIAL_STATE = {
  user:JSON.parse(localStorage.getItem("user")) || null,
  isFetching: false, 
    error: false,
  user2:null,
  count:0,
  notificationname:null,
socket:io("ws://localhost:8900"),
pop1:0,
};



export const AuthContext = createContext(INITIAL_STATE);

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, INITIAL_STATE);
  
  useEffect(()=>{
    localStorage.setItem("user", JSON.stringify(state.user))
  },[state.user])
  
  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isFetching: state.isFetching,
        error: state.error,
       user2:state.user2,
  count:state.count,
  notificationname:state.notificationname,
  socket:state.socket,
  pop1:state.pop1,   
  dispatch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
