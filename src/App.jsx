import React, { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import EditModal from "./components/EditModal";
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const[isFavorite,setIsFavorite]=useState(false);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);
  const handleUpdateUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    //  setSelectedUser(null);
  };
  
  return (
    <div className="app-container">
      <div className="user-grid">
        {users.map((user) => (
          console.log(user),
          <UserCard
            key={user.id}
            user={user}
            onEdit={() => setSelectedUser(user)}
            
          />
        ))}
      </div>
     
      {selectedUser && (
        <EditModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onSave={handleUpdateUser}
        />
      )}
    </div>
  );
};

export default App;
