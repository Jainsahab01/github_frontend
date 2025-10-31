import React, { useState, useEffect, use } from "react";
import "./singlerepo.css"
//import { Link } from "@primer/react";
//import { updateIssueById } from "../../../../backend/controllers/issueController";

const SingleIssue = () => {
    const path = window.location.pathname;
    const [issued, setIssued] = useState({});
    const [repodata, setRepodata] = useState({});
    const [repocontent, setRepocontent] = useState([]);


    const UpdateIssue = async (repoid) => {
        window.location.href = `/issue/update/${repoid}`;

    }

    const DeleteIssue = async (issueid) => {
        try {
            const response = await fetch(
                `http://localhost:3002/issue/delete/${issueid}`, { method: "DELETE" }
            );
            const data = await response.json();
            console.log(data);
            window.location.href = `/issue/all/${issueid}`;


        } catch (err) {
            console.error("Error while DELETING issues", err);
        }
    }


    const singleIssue = async () => {
        try {
            const response = await fetch(
                `http://localhost:3002${path}`
            );
            const data = await response.json();

            setIssued(data);
            setRepodata(data.repository);
            setRepocontent(data.repository.content);    //  window.location.href = "/allrepo";

        } catch (err) {
            console.error("Error while fecthing  single repositories: ", err);
        }
    }

    useEffect(() => {
        singleIssue();
    }, [])

    return (
        <>
            <h2>Edit Issue here!</h2>

            <div className="single">



                <p>Title-  {issued.title}</p>
                <p>Status-  {issued.status}</p>
                <p>Description-  {issued.description}</p>
                <h5>Repository:-</h5>
                <ul>
                    <p>Repo Name:-{repodata.name}</p>
                    <p>Repo Description:-{repodata.description}</p>
                    <h5>Content:-</h5>
                    {repocontent.map((content) => {
                        return (
                            <ul>
                                <li>{content}</li>
                            </ul>
                        );
                    })}
                </ul>

                <button id="green" onClick={() => UpdateIssue(issued._id)}>Update</button>&nbsp;
                &nbsp;    
                
                <button onClick={() => DeleteIssue(issued._id)}>Delete</button>

            </div>
        </>
    )
};
export default SingleIssue;