import React, { useState, useEffect } from "react";
import "./updaterepo.css";
import axios from "axios";
import { Button } from "@primer/react";

const UpdateRepo = () => {

    //console.log("repoid",repoid);
    const [content, setContent] = useState("");
    const [description, setDescription] = useState("");
    const [visibility, setVisibility] = useState("");


    const UpdateRepositories = async () => {

        try {
            //const repoid = "68d96dfb15266c76ec60a011"
            const pathname = window.location.pathname;
            const response = await axios.put(
                `http://localhost:3002/repo${pathname}`, {
                content: content,
                description: description,
                visibility: visibility
            });
            const newpath =pathname.toString();
            const pathing = newpath.slice(7)
            console.log(pathing);
            window.location.href = `/repo${pathing}`;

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
                <div className="login-heading"><b>Edit</b>
                </div>

                <div className="login-box">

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
                        onClick={() => UpdateRepositories()}
                    >Edit</Button>

                </div>
            </div>



        </div>
    );
}
export default UpdateRepo;