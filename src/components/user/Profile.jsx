import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./profile.css";
import Navbar from "../Navbar";
import { UnderlineNav } from "@primer/react";
import { BookIcon, RepoIcon } from "@primer/octicons-react";
import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";

const Profile = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({ username: "username" });
  const { setCurrentUser } = useAuth();
  const userId = localStorage.getItem("userId");


  const updateProfile = async (userprofileId) => {

      window.location.href=`/updateProfile/${userprofileId}`;
    
  }

  useEffect(() => {
    const fetchUserDetails = async () => {
      //const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `http://localhost:3002/userProfile/${userId}`
          );
          setUserDetails(response.data);
        } catch (err) {
          console.error("Cannot fetch user details: ", err);
        }
      }
    };
    fetchUserDetails();
  }, []);

  return (
    <>
      <Navbar />
      <UnderlineNav aria-label="Repository">
        <UnderlineNav.Item
          aria-current=""
          onClick={()=> updateProfile(userId)}
          icon={BookIcon}
          sx={{
            backgroundColor: "transparent",
            color: "black",
            "&:hover": {
              textDecoration: "underline",
              color: "black",
            },
          }}
        >
         Update User
        </UnderlineNav.Item>

        <UnderlineNav.Item
          onClick={() => navigate("/")}
          icon={RepoIcon}
          sx={{
            backgroundColor: "transparent",
            color: "black",
            "&:hover": {
              textDecoration: "underline",
              color: "black",
            },
          }}
        >
         Home
        </UnderlineNav.Item>
      </UnderlineNav>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("userId");
          setCurrentUser(null);

          window.location.href = "/auth";
        }}
        style={{ position: "fixed", bottom: "50px", right: "50px" }}
        id="logout"
      >
        <b>Logout</b>
      </button>

      <div className="profile-page-wrapper">
        <div className="user-profile-section">
          <div className="profile-image">
            <img className="logo-login" src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png" alt="Logo" />
          </div>

          <div className="name">
            <h3>{userDetails.username}</h3>
            <h4>Email- {userDetails.email}</h4>
          </div>

          <button className="follow-btn">Follow</button>

          <div className="follower">
            <p  >10 Follower</p>
            <p>3 Following</p>
          </div>
        </div>

        <div className="heat-map-section">
          <HeatMapProfile />
        </div>
      </div>
    </>
  );
};

export default Profile;