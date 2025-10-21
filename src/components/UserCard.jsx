import React, { useState } from "react";
import EditModal from "./EditModal";

export default function UserCard({ user, onDelete, onEdit }) {
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const [show, setShow] = useState(false);
  const[isFavorite,setIsFavorite]=useState(false);
  const handleSave = (updatedUser) => {
    onEdit(updatedUser); // update user in parent
    setShow(false);      // close modal after saving ✅
  };

  const handleClose = () => setShow(false);
   const onToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <>
      <div className="card">
        <div className="avatar">{initials}</div>
        <div className="info">
          <h3>{user.name}</h3>
          <p><span>📧</span> {user.email}</p>
          <p><span>📞</span> {user.phone}</p>
          <p>
            <span>🌐</span>{" "}
            <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
              {user.website}
            </a>
          </p>
        </div>
        <div className="actions">
          <button
      className={`icon ${isFavorite ? "favorite" : ""}`}
      onClick={onToggleFavorite}
    >
      {isFavorite ? "❤️" : "🤍"}
    </button>
          <button className="icon" onClick={() => setShow(true)}>✏️</button>
          <button className="icon" onClick={onDelete}>🗑️</button>
        </div>
      </div>

      {show && (
        <EditModal
          user={user}
          onSave={handleSave}
          onClose={handleClose}
        />
      )}
    </>
  );
}
