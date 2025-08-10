import "./rightbaronline.css";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useHistory } from "react-router";

import axios from "axios";

export default function Rightbaronline({user}) {
  const PF = process.env.REACT_APP_PUBLIC_FOLDER;
const {user:currentUser}=useContext(AuthContext);
 const history = useHistory();
  
const sendwish=async()=>{
try{
const res1 = await axios.get("/conversations/find/" + currentUser._id +"/"+ user._id);
const res2 = await axios.get("/conversations/find/" + user._id +"/"+ currentUser._id);

if(res1.data==null && res2.data==null){
  const con={
        senderId:currentUser._id,
        receiverId:user._id,
      }
    
      const con1={
        friendId1:currentUser._id,
        friendId2:user._id,
      }
      
      const con2={
        friendId1:user._id,
        friendId2:currentUser._id,
      }
    
      try{
        const res3 = await axios.post("/friends",con1);
      
      
      }catch(err){
      console.log(err);
      }
      
      try{
        const res3 = await axios.post("/friends",con2);
      
      
      }catch(err){
      console.log(err);
      }
      
    
    
    
    
      const res3 = await axios.post("/conversations",con);
            
      
          const message = {
            sender: currentUser._id,
            text: `Happy birthday ${user.username} this is ${currentUser.username}`,
            conversationId: res3.data._id,
          };
      
          try {
            const res = await axios.post("/messages", message);
       history.push("/messenger");
          } catch (err) {
            console.log(err);
          }
}else{
  if(res1.data===null){
const message={
  sender:currentUser._id,
  text: `Happy birthday ${user.username}`,
            conversationId: res2.data._id,
       
}
try {
            const res = await axios.post("/messages", message);
       history.push("/messenger");
          } catch (err) {
            console.log(err);
          }

  }else{
const message={
  sender:currentUser._id,
  text: `Happy birthday ${user.username}`,
            conversationId: res1.data._id,
       
}
try {
            const res = await axios.post("/messages", message);
       history.push("/messenger");
          } catch (err) {
            console.log(err);
          }
  }


}

}catch(err){
console.log(err);            
}



}


  return (
    <li className="rightbarFriend" onClick={sendwish}>
      <div className="rightbarProfileImgContainer">
        <img className="rightbarProfileImg" src={PF+user.profilePicture} alt="" />
        <span className="rightbarOnline"></span>
      </div>
      <span className="rightbarUsername">{user.username}</span>
    </li>
  );
}
