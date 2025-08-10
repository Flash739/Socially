import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Feed from "../../components/feed/Feed";
import Rightbar from "../../components/rightbar/Rightbar";
import Asie from "../../components/asie/Asie";

import "./home.css"
import Popup from 'reactjs-popup';
import axios from "axios";

import 'reactjs-popup/dist/index.css';
import { useEffect,useState,useRef } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";
import Update from "../updatepage/Update";
import { useHistory } from "react-router";
export default function Home() {
 
const [open, setOpen] = useState(false);

const username = useRef();
  const email = useRef();
  const password = useRef();
  const passwordAgain = useRef();
  const city = useRef();
  const desc = useRef();
  const relation=useRef();
  const ddd=useRef();
  const [query,setQuery]=useState("");
  const { user,pop1,dispatch } = useContext(AuthContext);
  const history = useHistory();
  const [file, setFile] = useState(null);

const closeModal = () =>{ setOpen(false);
};
const popstop=()=>{
  console.log("stop");
dispatch({type:"LOGIN_POP"});

}

  const handleClick = async (e) => {
    e.preventDefault();
   
    if (passwordAgain.current.value !== password.current.value) {
      passwordAgain.current.setCustomValidity("Passwords don't match!");
    } else {

      if (file) {
        const data = new FormData();
        const fileName = Date.now() + file.name;
        data.append("name", fileName);
        data.append("file", file);
        try {
          await axios.post("/upload", data);
        } catch (err) {}
      let str=ddd.current.value;
        var res = str.split("-", 2);
var res1=res[0]+","+res[1];
        const user1 = {
        username: username.current.value,
        email: email.current.value,
        password: password.current.value,
    desc:desc.current.value,
    city:city.current.value,
    userId:user._id,
    profilePicture:fileName,
   coverPicture:fileName, 
   relationship:relation.current.value,
   birthday:res1,
  };
    try {
     
      const res=await axios.put("http://localhost:8800/api/users/" + user._id, user1);
      closeModal();
     window.location.reload();
      history.push("/");
      } catch (err) {
        console.log(err);
      }
    }
  }
  };

  useEffect(()=>{
    const Popupshow=async () =>{
     
      const res=await axios.get("http://localhost:8800/api/users/ff/" + user._id);
  console.log(res.data); 
    if(res.data.profilePicture===""){
      setOpen(true);
      
    }else{
      setOpen(false);
    }
    
    
    };
     Popupshow();
    },[]);
  return (
    <>
    {/*
    {console.log(pop1)}
    {(open===true  &&
  <div>   
      <Popup open={open}  closeOnDocumentClick>  <form className="loginBox" onSubmit={handleClick}>
            <input
              placeholder="Username"
              required
              ref={username}
              className="loginInput"
            type="text"
            />
            <input
              placeholder="Email"
              required
              ref={email}
              className="loginInput"
              type="email"
            />
            <input
              placeholder="Password"
              required
              ref={password}
              className="loginInput"
              type="password"
              minLength="6"
            />
            <input
              placeholder="Password Again"
              required
              ref={passwordAgain}
              className="loginInput"
              type="password"
            />
            
            <input
              placeholder="city"
              required
              ref={city}
              className="loginInput"
              type="text"
            />
             <input
              placeholder="desc"
              required
              ref={desc}
              className="loginInput"
              type="text"
            />
<input
              placeholder="relation"
              required
              ref={relation}
              className="loginInput"
              type="text"
            />
            
<input
              placeholder="Date"
              ref={ddd}
              className="loginInput"
              type="text"
            />
            <div className="filedesign">
<input
required
              type="file"
              id="file"
              accept=".png,.jpeg,.jpg"
              onChange={(e) => setFile(e.target.files[0])}
className="loginInput1"
            />
</div>
            <button className="loginButton" type="submit">
              Update
            </button>
          </form>
        </Popup></div>



//Second one
*/}

{(open===true && pop1===0) &&
<div>
<Popup open={open}  closeOnDocumentClick>
<form onSubmit={handleClick}>
    <h1>Profile update</h1>
    <div className="content">
      <div className="input-field">      <input
      placeholder="Username"
      required
      ref={username}
      
    type="text"
    />
  </div>
  <div class="input-field">
    <input
      placeholder="Email"
      required
      ref={email}
      className=""
      type="email"
    />
  </div>
  <div class="input-field">
  
    <input
      placeholder="Password"
      required
      ref={password}
      className="loginInput"
      type="password"
      minLength="6"
    />
  </div>
    <div class="input-field">
  
    <input
      placeholder="Password Again"
      required
      ref={passwordAgain}
      className="loginInput"
      type="password"
    />
  </div>
  <div class="input-field">
  
    <input
      placeholder="city"
      required
      ref={city}
      className="loginInput"
      type="text"
    />
    </div>
    <div class="input-field">
    
     <input
      placeholder="desc"
      required
      ref={desc}
      className="loginInput"
      type="text"
    />
  </div>
  <div class="input-field">
  
  <input
      placeholder="relation"
      required
      ref={relation}
      className="loginInput"
      type="text"
    />
  </div>  
  <div class="input-field">
 
  <input
      placeholder="Date of birth"
      ref={ddd}
      className="loginInput"
      type="text"
    />
 </div>
    <div class="input-field">
 
    <div className="filedesign">
<input
required
      type="file"
      id="file"
      accept=".png,.jpeg,.jpg"
      onChange={(e) => setFile(e.target.files[0])}
      />
  </div>

  <div class="action">
      <button type="submit">Update</button>
    </div>
  
</div>
  </div>
  </form>
  </Popup>
</div>
}

  





<div>

<Topbar />
      <div className="homeContainer">
        <Sidebar />
        <Feed/>
        <Rightbar/>
      </div>






</div>





    
    
      

</>  );
}
