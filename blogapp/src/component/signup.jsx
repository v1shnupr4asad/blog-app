// import { useState } from "react"
// import axios from "axios"
// import {useNavigate} from 'react-router-dom'

// function Signup(){
//     const [username,setUsername]=useState('');
//     const [password,setPassword]=useState('');
//     const navigate=useNavigate();
//     function Addsignup(){
//         axios.post('http://localhost:3000/signup',{
//             username:username,
//             password:password
//         }).then((response)=>{
//             console.log(response.data);
//             navigate('/signin')
//         })
//     }
//     return(
//         <div>
//             <input value={username} onChange={u=>setUsername(u.target.value)} placeholder="username"></input>
//             <input value={password} onChange={u=>setPassword(u.target.value)} placeholder="password" type="password"></input>
//             <button onClick={Addsignup}>SignUp</button>
//         </div>
//     )
// }

// export default Signup

import { useState } from 'react';
import axios from 'axios';

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const signupHandler = () => {
    axios.post("http://localhost:3000/signup", { username, password })
      .then(res => setMessage(res.data))
      .catch(() => setMessage("Error signing up"));
  }

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="username" onChange={(e) => setUsername(e.target.value)} />
      <input placeholder="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={signupHandler}>Signup</button>
      <p>{message}</p>
    </div>
  );
}

export default Signup;
