import React, { useState, useEffect } from "react";
import "./dashboard.css";
//import repobyId from "./repobyId.jsx";
import Navbar from "../Navbar.jsx";
import { Link } from "react-router-dom";
//import { fetchRepositoryById } from "../../../../backend/controllers/repoController.js";
const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [allUser, setAllUser] = useState([]);
   
  const fetchRepositoriesByUserId = async(id)=>{

    window.location.href=`/repo/user/${id}`;
 
  }

  const fetchRepositoriesById = async (repoid) => {
    try {

      window.location.href = `/repo/${repoid}`;
    } catch (err) {
      console.error("Error while id fetching repositories: ", err);
    }
  };

  useEffect(() => {
    const userId = localStorage.getItem("userId");

  //  window.localStorage.removeItem("userId");

    const fetchRepositories = async () => {
      try {
        const response = await fetch(
          `http://localhost:3002/repo/user/${userId}`
        );
        const data = await response.json();
        setRepositories(data.repositories);
      } catch (err) {
        console.log("Error while fecthing repositories: ", err);
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        const response = await fetch(`http://localhost:3002/repo/all`);
        const data = await response.json();
        setSuggestedRepositories(data);
        console.log(suggestedRepositories);
      } catch (err) {
        console.error("Error while fecthing repositories: ", err);
      }
    };

    const UserAll = async () => {
      try {
        const response = await fetch(
          `http://localhost:3002/allUsers`
        );
        const data = await response.json();
        setAllUser(data);
      } catch (err) {
        console.log("all repo is not found", err);
      }
    }

    fetchRepositories();
    fetchSuggestedRepositories();
    UserAll();
  }, []);

  useEffect(() => {
    if (searchQuery == "") {
      setSearchResults(repositories);
    } else {
      const filteredRepo = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filteredRepo);
    }
  }, [searchQuery, repositories]);

  return (
    <>
      <Navbar />

      <section id="dashboard">
        <aside>
          <h2>Suggested Repositories</h2>
          {suggestedRepositories && suggestedRepositories.map((repo) => {

            return (
              <div key={repo._id}>
                <h4 >{repo.name}</h4>

              </div>
            );
          })}
        </aside>
        <main>
          <h2>Your Repositories</h2>
          <div id="search">
            <input
              type="text"
              value={searchQuery}
              placeholder="Search..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {searchResults && searchResults.map((repo) => {
            return (
              <div key={repo._id}>
                <p id="repoids" onClick={() => fetchRepositoriesById(repo._id)} >{repo.name}</p>

              </div>
            );
          })}
        </main>
        <aside>
          <h2>All Users</h2>
           

          
         
            {allUser && allUser.map((user) => {
              return(
                <div id="alluser">
              <h4 onClick={()=>fetchRepositoriesByUserId(user._id)}>{user.username}</h4>
              </div>
              );
            })}
         
        </aside>
      </section>
    </>
  );
};

export default Dashboard;