


// function Allblog(){
//     return(
//         <div>Allblog</div>
//     )
// }

// export default Allblog

import { useState, useEffect } from 'react';
import axios from 'axios';

function Allblog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/allblogs")
      .then(res => setBlogs(res.data))
      .catch(() => alert("Error fetching blogs"));
  }, []);

  return (
    <div>
      <h2>All Blogs</h2>
      {blogs.map((b, i) => <p key={i}>{b}</p>)}
    </div>
  );
}

export default Allblog;
