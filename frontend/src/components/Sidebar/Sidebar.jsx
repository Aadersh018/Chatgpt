import { GiHamburgerMenu } from "react-icons/gi";
import { FaPlus } from "react-icons/fa6";
import { FaRegMessage } from "react-icons/fa6";
import "./Sidebar.css";
import { useState } from "react";


function Sidebar(){

  const [extend,setExtend] = useState(false);

  return (
    <>
      <div className="sidebar">  
        <GiHamburgerMenu id="ham" onClick={() => setExtend(!extend)}/>
        <div className="newchat">
          <FaPlus />
          {extend ? <span>New Chat</span> : null} 
        </div>
        <div className="recent">
          <FaRegMessage />
          {extend ? <span>Recent Chats</span> : null}
        </div>
      </div>

    </>
  )
}

export default Sidebar;