import React, { useState, useEffect } from "react";
import "./updaterepo.css";
import axios from "axios";
//import { set } from "mongoose";




const RepoId = () => {

    const pathnamed = window.location.pathname;

   // console.log(id);

    console.log(pathnamed);
    const [repoid, setRepoid] = useState("")
    const [owner, setOwner] = useState("");
    const [description, setDescription] = useState("");
    const [name, setName] = useState("");
    const [visibility, setVisibility] = useState("");
    const [content, setContent] = useState([]);
     



    const fetchRepositories = async (repoid) => {
        try {
            const response = await fetch(
                `http://localhost:3002/repo/delete/${repoid}`, { method: "DELETE" }
            );
            const data = await response.json();
            console.log(data);
            window.location.href = "/allrepo";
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

    const fetchIssue = async (repoid) => {
        try {

            window.location.href = `/issue/all/${repoid}`;
        } catch (err) {
            console.error("Error while getting repositories: ", err);
        }
    }


    const Takedata = async () => {
        const response = await axios.get(`http://localhost:3002${pathnamed}`);
        console.log(response.data[0])
        console.log(response.data[0].name);
        console.log(response.data[0].content);
        setRepoid(response.data[0]._id);
        setName(response.data[0].name);
        setDescription(response.data[0].description);
        setVisibility(response.data[0].visibility);
        setContent(response.data[0].content);
        console.log(response.data[0].owner.username);
        setOwner(response.data[0].owner.username);
        
    }
    //  Takedata();

    useEffect(() => {
        Takedata();
    }, [])

    return (
        <>
            <h2>Repository -
                {name} </h2>
            <p>Repo's Description -<b>{description}</b></p>
            <p>Repo's Visibility -<b>{visibility}</b></p>
            <p>Content:-</p>
            <ul>
                {content.map((cont) => {
                    return (
                        <li><b>{cont}</b></li>
                    )
                })}
            </ul>
         
          
            <p>Created by- <b>{owner}</b></p>
            <h3 onClick={()=>fetchIssue(repoid)}>See issues</h3>
            <button id="green" onClick={() => UpdateRepositories(repoid)}>Update</button>&nbsp; &nbsp;
            <button id="blue" onClick={() => IssueRepositories(repoid)}>Issue</button>&nbsp; &nbsp;
            <button onClick={() => fetchRepositories(repoid)}>Delete</button>





        </>
    );

}
export default RepoId;