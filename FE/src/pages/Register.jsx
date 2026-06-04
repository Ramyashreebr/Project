import { useState } from "react";

import API from "../services/api";

function Register() {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleRegister = async () => {

        try {

            const response = await API.post(

                "/users/register",

                {
                    name,
                    email,
                    password
                }

            );

            console.log(response.data);

            alert("Registration Successful");

        }

        catch (error) {

            console.log(error);

            alert("Registration Failed");

        }

    };

    return (

        <div>

            <h1>Register</h1>

            <input
                type="text"
                placeholder="Enter Name"
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
                type="email"
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Enter Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={handleRegister}>
                Register
            </button>

        </div>

    );
}

export default Register;