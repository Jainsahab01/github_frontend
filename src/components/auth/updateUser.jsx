import React, { useState, useEffect } from "react";
import axios from "axios";
import "./auth.css";
import { Button } from "@primer/react";

const UpdatebyUser = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const path = window.location.pathname;

    const Updater = async () => {

        try {
            const response = await axios.put(
                `http://localhost:3002${path}`, {
                email: email,
                password: password
            });
          //  console.log(response);
            window.location.href="/profile";

        } catch (err) {
            console.error("Cannot fetch user details: ", err);
        }
    };
    return (<>
       
        <div className="login-wrapper">
            <div className="login-logo-container">
                <img className="logo-login" src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png" alt="Logo" />
            </div>

            <div className="login-box-wrapper">
                <div className="login-heading"><b>Update User</b>
                </div>
                <div className="login-box">
                    <div>
                        <label className="label">Email address</label>
                        <input
                            autoComplete="off"
                            name="Email"
                            id="Email"
                            className="input"
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="div">
                        <label className="label">Password</label>
                        <input
                            autoComplete="off"
                            name="Password"
                            id="Password"
                            className="input"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <Button
                        variant="primary"
                        className="login-btn"
                        onClick={() => Updater()}
                    > Change
                    </Button>
                </div>

            </div>
        </div>


    </>);

};
export default UpdatebyUser;