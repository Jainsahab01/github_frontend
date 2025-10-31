import React, { useState, useEffect } from "react";
import "./updaterepo.css";
import axios from "axios";
import { Button } from "@primer/react";

const UpdateRepo = () => {

    const pathname = window.location.pathname;
    //console.log("repoid",repoid);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");

    const UpdateIssues = async () => {

        try {
            //const repoid = "68d96dfb15266c76ec60a011"

            const response = await axios.put(
                `http://localhost:3002${pathname}`, {
             
                title: title,
                description: description,
                status: status,
            });
                let newpath= window.location.pathname;
                let pathing= newpath.toString().slice(13);
                console.log(pathing)
                window.location.href=`/issue${pathing}`
           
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
                <div className="login-heading"><b>Edit Issue</b>
                </div>

                <div className="login-box">
                    <div>
                        <label className="label">Title</label>
                        <input
                            autoComplete="off"
                            name="Title "
                            id=" Title"
                            value={title}
                            className="input"
                            type="text"
                            required
                            onChange={(e) => setTitle(e.target.value)}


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



                    <div className="div">
                        <label className="label">Status</label>
                        <input
                            autoComplete="off"
                            name="Status "
                            id="Status"
                            value={status}
                            className="input"
                            type="text"
                            required
                            onChange={(e) => setStatus(e.target.value)}

                        />
                    </div>

                    <Button
                        variant="primary"
                        className="login-btn"
                        onClick={() => UpdateIssues()}
                    >Update</Button>

                </div>
            </div>



        </div >
    );
}
export default UpdateRepo;