import { useState } from "react";
import axios from "axios";

function CreatePost() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("/api/posts", {
      title,
      content
    });

    alert("Post created");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />

      <button>Create Post</button>
    </form>
  );
}

export default CreatePost;