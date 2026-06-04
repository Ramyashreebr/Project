import { useEffect, useState } from "react";

import axios from "axios";

function Dashboard() {

    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:4000/api/tasks/my-tasks",

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );

            setTasks(response.data.data);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchTasks();

    }, []);

    return (

        <div>

            <h1>Dashboard</h1>

            {

                tasks.map((task) => (

                    <div key={task._id}>

                        <h3>{task.title}</h3>

                        <p>{task.status}</p>

                    </div>

                ))

            }

        </div>

    );

}

export default Dashboard;