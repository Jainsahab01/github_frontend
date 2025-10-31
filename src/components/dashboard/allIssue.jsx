import React, { useState, useEffect } from "react";
import "./singlerepo.css";
import { Link } from "@primer/react";

const AllIssue = () => {
    const path = window.location.pathname;
    const [issues, setIssues] = useState([]);
    const [repodata, setRepodata] = useState({});

    const fetching = async (id) => {
        window.location.href = `/issue/${id}`;
    }

    const fetchAllIssue = async () => {
        try {
            const response = await fetch(
                `http://localhost:3002${path}`
            );
            const data = await response.json();
            console.log(data[0]);
            //  console.log(data.repository.name);
            setIssues(data);
            //setRepodata(data.repository);
            // setRepocontent(data.repository.content);
            //  window.location.href = "/allrepo";

        } catch (err) {
            console.error("Error while fecthing repositories: ", err);
        }
    };

    useEffect(() => {
        fetchAllIssue();
    }, [])
    return (
        <>

            <h2 id="unique">All Issue here!</h2>
            <div>       
                    {issues && issues.map((issue) => {

                        return (
                        <>
                            <li className="single" id="thar" onClick={() => fetching(issue._id)}><b>{issue.title}</b></li>
                            <br/>
                        </>);

                    })}
                
            </div>
        </>
    );
}
export default AllIssue;