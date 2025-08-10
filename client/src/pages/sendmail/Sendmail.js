import { useContext, useRef} from "react";
import { loginCall } from "../../apiCalls";
import { AuthContext } from "../../context/AuthContext";
import { CircularProgress } from "@material-ui/core";
import { useHistory } from "react-router-dom";
import "./sendmail.css";

import axios from "axios";
import { Alert } from "reactstrap"
import { useState,useEffect } from "react";
import MuiAlert from "@material-ui/lab/Alert";
//var nodemailer = require('nodemailer');

export default function Sendmail() {
  const email=useRef();
  const passcode=useRef();
        
  const feedbac=useRef();
  const mail = async (e) => {
 console.log(email.current.value);
      
const user1={
  from:email.current.value,
  feedback:feedbac.current.value,
  passcode1:passcode.current.value,
    };
   try{
const res=await axios.post("http://localhost:8800/api/mail/feedback", user1);
     
window.location.reload();
}catch(err){
console.log(err);
}
  }
  return (

<div>

    <div className="login">
      <div className="loginWrapper">
        <div className="loginLeft">

          <h3 className="loginLogo">Lamasocial</h3>
          <span className="loginDesc">
            Connect with friends and the world around you on Lamasocial.
          </span>
        </div>
        <div className="loginRight">
          <form className="loginBox" onSubmit={mail} id="newform">
            <input
              placeholder="Email"
              type="email"
              required
              className="loginInput"
              ref={email}
              id="myemail"
            />
            <textarea id="feeback"  ref={feedbac} placeholder="Write to us"></textarea>
            <input
              placeholder="passcode"
              type="text"
              required
              className="loginInput"
              ref={passcode}
              id="myemail"
            />

            <button className="loginButton" type="submit">Send
              </button>
          </form>
        </div>
      </div>
    </div>

    </div>





  );
}
