import React, { useEffect, useState } from "react";

import Loader from "./Loader";

const Fetch = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setUsers(data.slice(0, 5)))
      .catch((e) => console.log(e));
  }, []);

  return (
    <>
      <h2>Fetched Data</h2>

      {users.length > 0 ? (
        users.map((user) => (
          <div key={user.id}>
            <h3>{user.title}</h3>

            <p>{user.body}</p>
          </div>
        ))
      ) : (
        <Loader />
      )}
    </>
  );
};

export default Fetch;
