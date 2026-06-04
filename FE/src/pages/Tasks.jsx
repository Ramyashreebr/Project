import { useEffect, useState } from "react";

import API from "../services/api";

function Tasks() {

    const [tasks, setTasks] = useState([]);

    const getTasks = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await API.get(

                "/tasks/mytasks",

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );

            console.log(response.data);

            setTasks(response.data.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getTasks();

    }, []);

    return (

        <div>

            <h1>My Tasks</h1>

            {

                tasks.map((task) => (

                    <div key={task._id}>

                        <h3>{task.title}</h3>

                        <p>{task.status}</p>

                        <hr />

                    </div>

                ))

            }

        </div>

    );
}

export default Tasks;
