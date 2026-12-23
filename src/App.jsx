import React from "react";
import Post from "./components/post";
import "./App.css";

import image1 from "./images/image1.jpg";
import image2 from "./images/image2.jpg";
import image3 from "./images/image3.jpg";

const App = () => {
  return (
    <div className="posts">
      <h1>Mini Image Feed</h1>

      <Post
        image="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500"
        name="Bujji"
      />

      <Post
        image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500"
        name="Nithin"
      />

      <Post
        image="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500"
        name="Nikitha"
      />
    </div>
  );
};

export default App;