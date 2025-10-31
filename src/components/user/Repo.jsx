import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../authContext.jsx";
import { Link } from "react-router-dom";
import { Button } from "@primer/react";

 
import "./repo.css";

const Repo =async () => {

    const [username, setUsername] = useState("");
    const [description, setDescription] = useState("");
    const [visibility, setVisibility] = useState(["true"]);
    const [content, setContent] = useState([]);
    const [issues, setIssues] = useState([]);
    const { setCurrentRepo } = useAuth();


    const handleRepo = async (e) => {
        e.preventDefault();

        try {

            const res = await axios.post("http://localhost:3002/repo/create", {
                name: username,
                description: description,
                visibility: visibility,
                content: content
            });
            localStorage.setItem("repositoryID", res.data.repositoryID);
           // setCurrentRepo(res.data.repositoryID);

            window.location.href = "/";
        } catch (err) {
            console.error(err);
            alert("Repository Failed!");
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-box-wrapper">
                <div className="login-heading">
                    <b>Repository</b>
                </div>

                <div className="login-box">
                    <div>
                        <label className="label">Username</label>
                        <input
                            autoComplete="off"
                         
                            className="input"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="div">
                        <label className="label">Description</label>
                        <input
                            autoComplete="off"
                            name="Description"
                            id="Description"
                            className="input"
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                    <div className="div">
                        <label className="label">Visibility</label>
                        <input
                            autoComplete="off"
                            name="Visibility"
                            id="Visibility"
                            className="input"
                            type="text"
                            value={visibility}
                            onChange={(e) => setVisibility(e.target.value)}
                        />
                    </div>
                    <div className="div">
                        <label className="label">Content</label>
                        <input
                            autoComplete="off"
                            name="Content"
                            id="Content"
                            className="input"
                            type="text"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                    <Button
                        variant="primary"
                        className="login-btn"

                        onClick={handleRepo}
                    >Create</Button>

                </div>
            </div>
        </div>
    )


};
export default Repo;