import React from "react";

function ToyCard({ toy, onDeleteToy, onUpdateToy }) {
  const { id, name, image, likes } = toy;

  function handleLikeClick() {
    const updatedToy = {
      likes: likes + 1
    };

    fetch(`http://localhost:3001/toys/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedToy)
    })
      .then((response) => response.json())
      .then((toyWithUpdatedLikes) => {
        onUpdateToy(toyWithUpdatedLikes);
      })
      .catch((error) => console.error("Error updating likes:", error));
  }

  function handleDelete() {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE"
    })
      .then((response) => {
        if (response.ok) {
          onDeleteToy(id);
        }
      })
      .catch((error) => console.error("Error deleting toy:", error));
  }
  return (
    <div className="card" data-testid="toy-card">
      <h2>{name}</h2>
      <img
        src={image}
        alt={name}
        className="toy-avatar"
      />
      <p>{likes} Likes </p>
      <button className="like-btn" onClick={handleLikeClick}>
        Like {"<3"}
      </button>
      <button className="del-btn" onClick={handleDelete}>
        Donate to GoodWill
      </button>
    </div>
  );
}

export default ToyCard;
