import React, { useState, useEffect } from "react";
import "./updaterepo.css";
import axios from "axios";

const RepobyUserId = () => {
    const pathnamed = window.location.pathname;
    const [allUser, setAllUser] = useState([]);
    const [userData, setUserData]=useState("");

    const fetchIssue = async (id) => {
        window.location.href = `/all/${id}`;
    }
    const Takedata = async () => {
        try {
            const response = await axios.get(`http://localhost:3002${pathnamed}`);
            //console.log(response);
            
            setUserData(response.data.repositories[0].owner.username);
            setAllUser(response.data.repositories);
            return response;
        }
        catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        Takedata();
    }, []);


    return (
        <>
        <h2 id="unique">All Repo's of {userData}</h2>
            
            {allUser.map((user) => {
                return (
                    <div id="box">
                        <h3>Repo-{user.name}</h3>
                        <p>Description-{user.description}</p>
                        <p>Content-</p>
                        <ul>
                            {user.content.map((cont) => {
                                return (
                                    <li>{cont}</li>
                                );
                            })}
                        </ul>
                        <h3 onClick={() => fetchIssue(user._id)}>See issue</h3>

                    </div>
                );
            })}
        </>
    )

};
export default RepobyUserId;