import React, { useEffect } from "react";
import { useNavigate, useRoutes } from 'react-router-dom'

// Pages List
import Dashboard from "./components/dashboard/Dashboard.jsx";
import Profile from "./components/user/Profile.jsx";
import Reponame from "./components/dashboard/SingleRepo.jsx";
import Login from "./components/auth/Login.jsx";
import Signup from "./components/auth/Signup.jsx";
import Repo from "./components/user/Repo.jsx";
import UpdateRepo from "./components/dashboard/UpdateRepo.jsx";
import AllRepo from "./components/dashboard/SingleRepo.jsx";
import CreateRepo from "./components/dashboard/CreateRepo.jsx";
import IssueRepo from "./components/dashboard/IssueRepo.jsx";
import RepoById from "./components/dashboard/Repoid.jsx";
import UpdatebyId from "./components/auth/updateUser.jsx";
import RepobyUserId from "./components/dashboard/RepobyUserid.jsx";
import AllIssue from "./components/dashboard/allIssue.jsx";
import UpdateIssue from "./components/dashboard/UpdateIssue.jsx";
import SingleIssue from "./components/dashboard/singleIssue.jsx";
import SeeIssue from "./components/dashboard/seeIssue.jsx";
// Auth Context
import { useAuth } from "./authContext.jsx";

export const ProjectRoutes = () => {
    const { currentUser, setCurrentUser } = useAuth();
    const { currentRepo, setCurrentRepo } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const userIdFromStorage = localStorage.getItem("userId");
        const repoIdFromStorage = localStorage.getItem("repositoryID");

        if (userIdFromStorage && !currentUser) {
            setCurrentUser(userIdFromStorage);
        }
        if (repoIdFromStorage && !currentRepo) {
            setCurrentRepo(repoIdFromStorage);
        }

        if (!userIdFromStorage && !["/auth", "/signup"].includes(window.location.pathname)) {
            navigate("/auth");
        }

        // if (!repoIdFromStorage && !["/repo"].includes(window.location.pathname)) {
        //navigate("/repo");
        // }

        if (userIdFromStorage && window.location.pathname == '/auth') {
            navigate("/");
        }


    }, [currentUser, navigate, setCurrentUser]);

    let element = useRoutes([
        {
            path: "/",
            element: <Dashboard />
        },
        {
            path: "/auth",
            element: <Login />
        },
        {
            path: "/signup",
            element: <Signup />
        },
        {
            path: "/profile",
            element: <Profile />
        },
        {
            path: "/repo",
            element: <Repo />
        },

        {
            path: "/reponame",
            element: <Reponame />
        },
        {
            path: "/update/:id",
            element: <UpdateRepo />
        },
        {
            path: "/createrepo",
            element: <CreateRepo />
        },
        {
            path: "/create/:id",
            element: <IssueRepo />
        }, {
            path: "/repo/:id",
            element: <RepoById />
        }, {
            path: "/updateProfile/:id",
            element: <UpdatebyId />
        }, {
            path: "/repo/user/:id",
            element: <RepobyUserId />
        }, {
            path: "/issue/all/:id",
            element: <AllIssue />
        }, {
            path: "/issue/:id",
            element: <SingleIssue />
        },
        {
            path: "/all/:id",
            element: <SeeIssue />
        },
        {
            path: "/issue/update/:id",
            element: <UpdateIssue />
        }

    ]);

    return element;
}

