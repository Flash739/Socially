import { useContext, useEffect, useState } from "react";
import Post from "../post/Post";
import Share from "../share/Share";
import "./listbirthday.css";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

export default function Listbirthday() {
  
    return (
        <>    
        
   <div class="card pg3">
  <div class="content">
    <div class="wish">
     Assalamu-walimum,
      Wishing you a very Happy Birthday, Ma!!!!
   </div> 
   </div> 
  
   </div> 
 
  </>
 
    );
  }