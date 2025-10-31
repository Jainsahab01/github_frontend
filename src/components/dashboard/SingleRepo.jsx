import React, { useState, useEffect } from "react";
import "./singlerepo.css"
import { Link } from "@primer/react";
//import { fetchRepositoryByName } from "../../../../backend/controllers/repoController";

const SingleRepo = () => {
    const [suggestedRepositories, setSuggestedRepositories] = useState([]);

    const fetchRepositories = async (repoid) => {
        try {
            const response = await fetch(
                `http://localhost:3002/repo/delete/${repoid}`, { method: "DELETE" }
            );
            const data = await response.json();
            console.log(data);
            window.location.href = "/";
            // setRepositories(data.repositories);
        } catch (err) {
            console.error("Error while fecthing repositories: ", err);
        }
    };

    const IssueRepositories = async (repoid) => {
        try {

            window.location.href = `/create/${repoid}`;
        } catch (err) {
            console.error("Error while getting repositories: ", err);
        }

    };


    const UpdateRepositories = async (repoid) => {
        try {

            window.location.href = `/update/${repoid}`;
        } catch (err) {
            console.error("Error while getting repositories: ", err);
        }
    };

    useEffect(() => {
        const fetchSuggestedRepositories = async () => {
            try {
                const response = await fetch(`http://localhost:3002/repo/all`);
                const data = await response.json();
                console.log("data", data);
                setSuggestedRepositories(data);

            } catch (err) {
                console.error("Error while fecthing repositories: ", err);
            }
        };



        fetchSuggestedRepositories();
    }, []);



    return (
        <>
            <div>
                {suggestedRepositories.map((repo) => {
                    return (
                        <div className="single" key={repo._id}>
                            <h4>Repo-{repo.name}</h4>
                            <p><b>Description</b> - {repo.description}</p>
                            <h4>Content list :-</h4>
                            <ul>
                                {repo.content.map((repocon) => <li>{repocon}</li>)}
                            </ul>
                            <p>Issue-{repo.issues._id}</p>

                            <p><b>Visibility</b>--{repo.visibility}</p>
                            <p><b>Owner-{repo.owner.username}&nbsp; &nbsp; &nbsp; Email-{repo.owner.email}</b></p>

                            <button id="green" onClick={() => UpdateRepositories(repo._id)}>Update</button>&nbsp; &nbsp;
                            <button id="blue" onClick={() => IssueRepositories(repo._id)}>Issue</button>&nbsp; &nbsp;
                            <button onClick={() => fetchRepositories(repo._id)}>Delete</button>



                        </div>
                    )
                })}


            </div>


        </>
    );
}

export default SingleRepo;