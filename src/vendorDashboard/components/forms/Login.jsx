import React,{useState} from 'react'
import { API_URL } from '../../data/apiPath';

const Login = ({showWelcomeHandler}) => {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const loginHandler = async(e)=>{
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}vendor/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) {
        alert(data.error || "Login Failed");
        return;
      }
      alert("Login Successful");
      localStorage.setItem('loginToken', data.token);
      setEmail("");
      setPassword("");
      showWelcomeHandler();

      const vendorId = data.vendorId;
      const vendorResponse = await fetch(`${API_URL}vendor/single-vendor/${vendorId}`)
      const vendorData = await vendorResponse.json();
      if(vendorResponse.ok){
        const vendorFirmId = vendorData.vendorFirmId;
        console.log("checking for firmId",vendorFirmId);
        const vendorFirmName = vendorData.vendor.firm && vendorData.vendor.firm.length > 0 ? vendorData.vendor.firm[0].firmname : "";
        localStorage.setItem('firmId', vendorFirmId);
        localStorage.setItem('firmName', vendorFirmName);
        localStorage.setItem('showWelcome', 'true');
        window.location.reload();
      }
    } catch (error) {
      console.error('Login failed:', error);
      alert("Login Failed");
    }
}

  return (
  <div className="loginSection foodapp-section">
        
    <form className="tableForm professional-card foodapp-card" onSubmit={loginHandler}>
            <h3>Vendor Login</h3>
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

export default Login