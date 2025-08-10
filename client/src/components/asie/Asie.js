
import Topbar from "../../components/topbar/Topbar";
import Conversation from "../../components/conversations/Conversation";
import Message from "../../components/message/Message";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import ChatOnline from "../../components/onlineuser/Onlineuser";
import axios from "axios";

export default function Asie() {
    const [conversations, setConversations] = useState([]);
    const [currentChat, setCurrentChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [arrivalMessage, setArrivalMessage] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const { user,socket } = useContext(AuthContext);
    const scrollRef = useRef();
  

  useEffect(() => {
    const getConversations = async () => {
 const user1={
userid:"633ec1ebca10aa2470af57b1",
senderId:"6339dfd9e6914d6e6dba9796"
 }
  try{      const res=await axios.post("http://localhost:8800/api/friendsrequest/request",user1)
        setConversations(res.data);
  }catch(err){
    console.log(err);
  }
    }
    getConversations();
    },[]);


  return (
    <>
      <div className="feed">
      <div className="feedWrapper">
         <div className="messageTop">
        <p className="messageText">bjbhvhjvnkjbbkkjbjkbjkbjkbkjbjkbkjbkkjkj</p>
      </div>
      
        
      </div>
    </div>
      </>
  );
}
