import { io } from "socket.io-client";
const AuthReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_START":
      return {
     ...state, 
        user: null,
        isFetching: true,
        error: false,
        user2:null,
        count:0,
        notificationname:null,
      pop1:0,
      };
    case "LOGIN_SUCCESS":
      return {

        user: action.payload.user1,
        isFetching: false,
        error: false,
        user2:null,
        count:0,
        notificationname:null,
      socket:action.payload.socket,
    pop1:0,
    };
      case "LOGIN_POP":
      return {
        ...state,
        pop1:1,

        };
    
      case "NOTIFICATION":
        console.log("notification");
      return {
 ...state,
count:1,
notificationname:action.payload,
      };
  
      case "LOGIN_SEARCH":
    
      return {
    
        ...state,
        user2:action.payload,
       
      };
    case "LOGIN_FAILURE":
      return {
        user: null,
        isFetching: false,
        error: true,
        user2:null,
        count:0,
        notificationname:null,
      socket:null
      };
      case "LOGOUT":
        return {
          user: null,
          isFetching: false,
          error: false,
          user2:null,
          count:0,
          notificationname:null,
        socket:null,
        pop1:0,
        };
        
    case "FOLLOW":
      return {
        ...state,
        user: {
          ...state.user,
          followings: [...state.user.followings, action.payload],
        },
      };
    case "UNFOLLOW":
      return {
        ...state,
        user: {
          ...state.user,
          followings: state.user.followings.filter(
            (following) => following !== action.payload
          ),
        },
      };
case "LOGIN_remove":
return{
  ...state,
user:null,
isFetching:false,
error:false,
user2:null,
count:0,
notificationname:null,
pop1:0,
};

    default:
      return state;
  }
};

export default AuthReducer;
