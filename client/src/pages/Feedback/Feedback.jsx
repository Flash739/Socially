import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Rightbar from "../../components/rightbar/Rightbar";
import "./feedback.css"
import SendMail from "../sendmail/Sendmail"
export default function Home() {
  return (
    <>
      <Topbar />
      <div className="homeContainer">
        <Sidebar />
        <SendMail/>
        <Rightbar/>
      </div>
    </>
  );
}
