import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Everyvideo from "../../components/everyvideo/Everyvideo";
import Tictaac from "../tictactoe/Tictaac";

import Rightbar from "../../components/rightbar/Rightbar";
import "./showtic.css"

export default function Showtic() {
  return (
    <>
      <Topbar />
      <div className="homeContainer">
        <Sidebar />
        <Tictaac/>
        <Rightbar/>
      </div>
    </>
  );
}
