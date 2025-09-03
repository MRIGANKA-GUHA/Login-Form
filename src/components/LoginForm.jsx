import { useState } from "react";
import "../components/LoginForm.css";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { app } from "./firebase.js";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = getAuth(app);
  
  const signupUser = () => {
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }
    
    createUserWithEmailAndPassword(auth, email, password)
      .then(value => {
        console.log('User created:', value);
        alert('Success! Account created.');
      })
      .catch(error => {
        console.error('Firebase error:', error);
        alert('Error: ' + error.message);
      });
  };

  return (
    <div className="body-bg">
      <form className="form-container">
        <div className="form-title">
          <h2>Login</h2>
        </div>
        <div className="input-group">
          <input type="text" placeholder="Email" className="input-field" onChange={(e) => setEmail(e.target.value)} value={email} />
        </div>
        <div className="input-group">
          <input type="password" placeholder="Password" className="input-field" onChange={(e) => setPassword(e.target.value)} value={password} />
        </div>
        <div className="options">
          <div>
            <input type="checkbox" className="checkbox" />
            <label className="label-xs"> Remember me</label>
          </div>
          <a href="#" className="forgot-link">Forgot Password?</a>
        </div>
        <div className="input-group" style={{justifyContent: 'center'}}>
          <button className="login-btn" onClick={signupUser} type="button">Login</button>
        </div>
        <div className="inline text-center">
          <label className="label-xs">Don't have an account?</label>
          <a href="#" className="register-link">Register</a>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
