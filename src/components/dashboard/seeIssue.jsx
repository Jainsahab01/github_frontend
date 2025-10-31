import React, { useState, useEffect, use } from "react";
import "./singlerepo.css"
//import { Link } from "@primer/react";
//import { updateIssueById } from "../../../../backend/controllers/issueController";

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
                `http://localhost:3002/issue${path}`
            );
            const data = await response.json();
            console.log(data);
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
            <h2  >All Issue here!</h2>
            {issues.map((issued) => {
                return (
                    <div className="single">
                        <h4>Title-  <b> {issued.title}</b></h4>
                        <p>Status-  {issued.status}</p>
                        <p>Description-  {issued.description}</p>
                      
                    </div>
                );



            })};
        </>
    );
}
export default AllIssue;