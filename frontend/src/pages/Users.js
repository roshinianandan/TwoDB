import React, { useEffect, useState } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL;

const Users = () => {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [users, setUsers] = useState([]);

  const fetchUser = async () => {
    try {
      const res = await axios.get(`${API}/auth/users`);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const saveUser = async () => {
    try {
      await axios.post(`${API}/auth/users`, user);
      alert("User Saved in DB");
      setUser({ name: "", email: "", password: "" });
      fetchUser(); // ✅ refresh list
    } catch (e) {
      alert(e.response?.data?.message || "Error saving user");
    }
  };

  return (
    <div>
      <h2>Users</h2>

      <input
        placeholder="Enter Your Name"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />
      <br />

      <input
        placeholder="Enter Your Email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />
      <br />

      <input
        placeholder="Enter Your Password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
      />
      <br />

      <button onClick={saveUser}>Save User</button>

      <h3>Users List</h3>
      {users.length === 0 ? (
        <p>Users Not Found...</p>
      ) : (
        users.map((u) => (
          <div key={u._id}>
            <p>Name: {u.name}</p>
            <p>Email: {u.email}</p>
            <p>Password: {u.password}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default Users;
