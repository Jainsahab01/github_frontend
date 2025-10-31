import React, { useState, useEffect } from "react";
import "./updaterepo.css";
import axios from "axios";
import { Button } from "@primer/react";

const IssueRepo = () => {

    const [title, setTitle] = useState("");
    const [status, setStatus] = useState("");
    const [description, setDescription] = useState("");
   // const [visibility, setVisibility] = useState("");

    const IssueRepositories = async () => {
       const pathname = window.location.pathname;
      // console.log(pathname);

        try {
            const response = await axios.post(`http://localhost:3002/issue${pathname}`, {
               title:title,
                status:status,
                description: description
                
              
            });
            const newpath = pathname.toString();
            const pathing = newpath.slice(7);
             console.log(pathing)
            //   const data = await response.json();
            //   console.log("data", data);

            window.location.href = `/issue/all${pathing}`;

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
                <div className="login-heading"><b> Repo Issue</b>
                </div>

                <div className="login-box">
                    <div>
                        <label className="label">Title</label>
                        <input
                            autoComplete="off"
                            name="Title"
                            id="Title"
                            value={title}
                            className="input"
                            type="text"
                            required
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="label">Description </label>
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
                        <label className="label">Status</label>
                        <input
                            autoComplete="off"
                            name="Status "
                            id=" Status"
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
                        onClick={() => IssueRepositories()}
                    >submit</Button>

                </div>
            </div>



        </div>
    );
}
export default IssueRepo;