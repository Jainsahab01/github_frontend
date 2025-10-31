import React, { useState, useEffect } from "react";
import "./updaterepo.css";
import axios from "axios";
import { Button } from "@primer/react";

const CreateRepo = () => {

    const [name, setName] = useState("");
    const [content, setContent] = useState("");
    const [description, setDescription] = useState("");
    const [visibility, setVisibility] = useState("");


    const CreateRepositories = async () => {
        const userId = window.localStorage.userId;

        try {
            const response = await axios.post(`http://localhost:3002/repo/create`, {
                name: name,
                content: content,
                description: description,
                visibility: visibility,
                owner: userId
            });
            //   const data = await response.json();
            //   console.log("data", data);
            window.location.href = "/";

        } catch (err) {
            console.log("Error while fecthing repositories: ", err);
        }
    };


    return (
        <div className="login-wrapper">

            <div className="login-logo-container">
                <img className="logo-login" src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png" alt="Logo" />
            </div>
            <div className="login-box-wrapper">
                <div className="login-heading"><b>New Repo</b>
                </div>

                <div className="login-box">
                    <div>
                        <label className="label">Repo name</label>
                        <input
                            autoComplete="off"
                            name="Name"
                            id="Name"
                            value={name}
                            className="input"
                            type="text"
                            required
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="label">Description</label>
                        <input
                            autoComplete="off"
                            name="Description"
                            id=" Description"
                            value={description}
                            className="input"
                            type="text"
                            required
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="label">Content</label>
                        <input
                            autoComplete="off"
                            name="Content "
                            id=" Content"
                            value={content}
                            className="input"
                            type="text"
                            required
                            onChange={(e) => setContent(e.target.value)}


                        />
                    </div>

                    <div className="div">
                        <label className="label">Visibility</label>
                        <input
                            autoComplete="off"
                            name="Visibility "
                            id="Visibility "
                            value={visibility}
                            className="input"
                            type="text"
                            required
                            onChange={(e) => setVisibility(e.target.value)}

                        />
                    </div>

                    <Button
                        variant="primary"
                        className="login-btn"
                        onClick={() => CreateRepositories()}
                    >create</Button>

                </div>
            </div>



        </div>
    );
}
export default CreateRepo;