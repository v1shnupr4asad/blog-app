// import { useState } from "react"
// import axios from "axios"
// import {useNavigate} from 'react-router-dom'


// function Dashboard(){
//     return(
//         g
//     )    
// }

// export default Dashboard
import { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [blog, setBlog] = useState("");
  const [blogs, setBlogs] = useState([]);

  const token = localStorage.getItem("token");

  const addBlog = () => {
    axios.post("http://localhost:3000/blog", { blog, token })
      .then(() => fetchBlogs())
      .catch(() => alert("Error adding blog"));
  };

  const fetchBlogs = () => {
    axios.post("http://localhost:3000/userblogs", { token })
      .then(res => setBlogs(res.data))
      .catch(() => alert("Error fetching blogs"));
  };

  const deleteBlog = (blogid) => {
    axios.post("http://localhost:3000/delblog", { token, blogid })
      .then(() => fetchBlogs())
      .catch(() => alert("Error deleting blog"));
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div>
      <h2>Your Blogs</h2>
      <input placeholder="Write your blog" onChange={(e) => setBlog(e.target.value)} />
      <button onClick={addBlog}>Add Blog</button>

      <div style={{ marginTop: "20px" }}>
        {blogs.map((b, i) => (
          <div key={i} style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>
            <p>{b.blog}</p>
            <button onClick={() => deleteBlog(b.blogid)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
