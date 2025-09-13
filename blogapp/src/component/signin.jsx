// import { useState } from "react"
// import axios from "axios"
// import {useNavigate} from 'react-router-dom'

// function Signin(){
//     const [username,setUsername]=useState('');
//     const [password,setPassword]=useState('');
//     const navigate=useNavigate();
//     function Addsignin(){
//         axios.post('http://localhost:3000/signin',{
//             username:username,
//             password:password
//         }).then((response)=>{
//             if(response.data.token ==='not signed up'){
//                 alert('not signed up');
//                 navigate('/signup');
//             }
//             else{
//                 localStorage.setItem("token",response.data.token);
//                 alert('successfully signed in');
//                 navigate('/dashboard');
//             }
//         })
//     }
//     return(
//         <div>
//             <input value={username} onChange={u=>setUsername(u.target.value)} placeholder="username"></input>
//             <input value={password} onChange={u=>setPassword(u.target.value)} placeholder="password" type="password"></input>
//             <button onClick={Addsignin}>SignIn</button>
//         </div>
//     )
// }

// export default Signin

import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Signin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const signinHandler = () => {
    axios.post("http://localhost:3000/signin", { username, password })
      .then(res => {
        if (res.data.token !== "not signed up") {
          localStorage.setItem("token", res.data.token);
          navigate("/Dashboard");
        } else {
          setMessage("Not signed up");
        }
      })
      .catch(() => setMessage("Error signing in"));
  }

  return (
    <div>
      <h2>Signin</h2>
      <input placeholder="username" onChange={(e) => setUsername(e.target.value)} />
      <input placeholder="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={signinHandler}>Signin</button>
      <p>{message}</p>
    </div>
  );
}

export default Signin;
