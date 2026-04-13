import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  const fetchPosts = async () => {

    const res = await axios.get(`/api/posts?page=${page}&limit=5`);

    setPosts(res.data.data);
  };

  useEffect(() => {
    fetchPosts();
  }, [page]);

  return (
    <div>

      {posts.map((post) => (
        <div key={post._id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
      ))}

      <button onClick={() => setPage(page - 1)}>
        Previous
      </button>

      <button onClick={() => setPage(page + 1)}>
        Next
      </button>

    </div>
  );
}

export default Dashboard;