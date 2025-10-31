import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">
        <div id="first">
          <img
            src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png"
            alt="GitHub Logo"
          /><div>GitHub</div>
      
        </div>
      </Link>
      <div>
         
        <Link to="/createrepo">
          Create a Repository
        </Link>
        <Link to="/profile">
          Profile
        </Link>
      </div>
    </nav>
  );
};
  
export default Navbar