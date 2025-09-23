import React,{useState} from 'react'
import { API_URL } from '../../data/apiPath';

const Register = ({ showLoginHandler }) => {
  const [username,setUsername]=useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

const handleSubmit=async(e)=>{ // using for not page refersh
    e.preventDefault();
  
    try {
      const response = await fetch(`${API_URL}vendor/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
      })
      const data = await response.json();
      if (response.ok) {
        console.log('Registration successful:', data);
        setUsername("");
        setEmail("");
        setPassword("");
        localStorage.setItem("loginToken", data.token);
        alert("Vendor Registration Successful");
        showLoginHandler(); 
      }
    } catch (error) {
      console.error(' registration failed:', error);
      alert("Vendor Registration Failed");
    }
}

  return (
  <div className="registerSection foodapp-section">
    <form className="tableForm professional-card foodapp-card" onSubmit={handleSubmit}>
            <h3>Vendor Register</h3>
            <label className="foodapp-label">UserName:</label>
            <input className="professional-input foodapp-input" type="text"  name='username' value={username} onChange={(e)=>setUsername(e.target.value)} placeholder='enter your name'/><br />
            <label className="foodapp-label">Email:</label>
            <input className="professional-input foodapp-input" type="email" name='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your email'/><br />
            <label className="foodapp-label">Password:</label>
            <input className="professional-input foodapp-input" type="password" name='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='enter your password'/><br />
      <div className="btnSubmit">
        <button className="btnSubmit professional-btn foodapp-btn" type='submit'>Submit</button>
      </div>
        </form>
    </div>
  )
}

export default Register