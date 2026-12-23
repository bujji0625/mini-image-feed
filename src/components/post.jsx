import React, { useState } from "react";

const Post = (props) => {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="post">
      <h2>{props.name}</h2>

      <img
        src={props.image}
        alt={props.name}
        className="post-image"
      />

      <p>❤️ Likes: {likes}</p>

      <button onClick={handleLike}>
        Like ❤️
      </button>
    </div>
  );
};

export default Post;
