import axios from "axios";
import { useEffect, useState } from "react";

function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then(res => setUsers(res.data));
    }, []);

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}
const [error, setError] = useState("");

axios.get(url)
    .then(res => setUsers(res.data))
    .catch(err => setError("Failed to fetch data"));

axios.put("https://jsonplaceholder.typicode.com/users/1", {
    name: "Updated Name"
})
    .then(res => console.log(res.data));

export default Users;
