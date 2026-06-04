import { useEffect, useState } from "react";

import API from "../services/api";

function Profile() {

    const [user, setUser] = useState({});

    const getProfile = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await API.get(

                "/users/profile",

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );

            console.log(response.data);

            setUser(response.data.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getProfile();

    }, []);

    return (

        <div>

            <h1>Profile</h1>

            <h3>Name: {user.name}</h3>

            <h3>Email: {user.email}</h3>

            <h3>Role: {user.role}</h3>

        </div>

    );
}

export default Profile;