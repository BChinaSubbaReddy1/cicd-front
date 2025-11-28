import React, { Component } from 'react';
import './Login.css'; // <--- THIS IMPORT IS CRITICAL FOR STYLING
import { BASEURL, callApi, setSession } from './Api';
import { useNavigate } from 'react-router-dom';

class LoginComponent extends Component {
  constructor() {
    super();
    this.state = {
      username: '',
      password: '',
      email: '',
      role: '',
      fullname: '',
      signUpPassword: '',
      confirmPassword: '',
      errorMessage: '',
      isSignUp: false,
    };
  }

  handleInputChange = (event) => {
    const { id, value } = event.target;
    this.setState({ [id]: value });
  };

  signIn = () => {
    const { username, password } = this.state;
    if (!username || !password) {
      this.setState({ errorMessage: 'Please fill in both fields' });
      return;
    }
    const data = JSON.stringify({ email: username, password: password });
    callApi('POST', `${BASEURL}users/signin`, data, this.signInResponse);
  };

  signInResponse = (res) => {
    const rdata = res.split('::');
    if (rdata[0] === '200') {
      // 1. Save the Token (for security checks)
      setSession('csrid', rdata[1], 1);
      
      // 2. Save the Username (for display) <--- ADD THIS LINE
      setSession('username', this.state.username, 1);

      this.setState({
        errorMessage: '',
        submittedData: {
          username: this.state.username,
          password: this.state.password
        }
      }, () => {
        this.props.navigate('/dashboard');
      });
    } else {
      this.setState({ errorMessage: rdata[1] });
    }

    // 1. Check if user is logged in on load
  useEffect(() => {
    const token = sessionStorage.getItem("csrid"); // Get Token
    const username = sessionStorage.getItem("username"); // Get Name

    if (!token) {
      // If no token, kick them out
      navigate("/");
    } else {
      // Show the username (or default to "User")
      setUser(username || "User"); 
    }
  }, [navigate]);
  };

  userRegistration = () => {
    const { fullname, email, role, signUpPassword, confirmPassword } = this.state;
    // Basic validation
    if (!fullname || !email || !role || !signUpPassword) {
         this.setState({ errorMessage: 'Please fill all fields' });
         return;
    }
    
    const data = JSON.stringify({
      fullname, email, role, password: signUpPassword
    });
    callApi('POST', `${BASEURL}users/signup`, data, (res) => {
        const rdata = res.split('::');
        alert(rdata[1]);
        if(rdata[0] === '200') {
            this.toggleSignUp();
        }
    });
  };

  toggleSignUp = () => {
    this.setState((prev) => ({ isSignUp: !prev.isSignUp, errorMessage: '' }));
  };

  render() {
    const { isSignUp, username, password, fullname, email, role, signUpPassword, confirmPassword, errorMessage } = this.state;

    return (
      <div className="login-wrapper">
        <div className="container">
          {/* Left Side Text */}
          <div className="header-content">
            <h1>Portfolio</h1>
            <h2>Your portfolio is a reflection of<br />your journey, a story you share with the world.</h2>
          </div>

          {/* Right Side Form */}
          <div className="login-box">
            <div className="popup-header">{isSignUp ? 'Create New Account' : 'Login'}</div>

            {!isSignUp ? (
              <>
                <label>Username</label>
                <input type="text" id="username" value={username} onChange={this.handleInputChange} placeholder="Enter Username" />
                
                <label>Password</label>
                <input type="password" id="password" value={password} onChange={this.handleInputChange} placeholder="Enter Password" />
                
                <div className="forgotpassword">
                  <span>Forgot Password?</span>
                </div>
                
                <button className="login-btn" onClick={this.signIn}>Sign In</button>
                
                {errorMessage && <div className="error-message">{errorMessage}</div>}
                
                <div className="toggle-signup">
                  Don't have an account? <span onClick={this.toggleSignUp}>Sign Up Now</span>
                </div>
              </>
            ) : (
              <>
                <label>Full Name</label>
                <input type="text" id="fullname" value={fullname} onChange={this.handleInputChange} />
                
                <label>Email</label>
                <input type="email" id="email" value={email} onChange={this.handleInputChange} />
                
                <label>Role</label>
                <select id="role" value={role} onChange={this.handleInputChange}>
                  <option value="">Select Role</option>
                  <option value="1">Admin</option>
                  <option value="2">Employee</option>
                  <option value="3">Job Seeker</option>
                </select>
                
                <label>Password</label>
                <input type="password" id="signUpPassword" value={signUpPassword} onChange={this.handleInputChange} />
                
                <label>Confirm Password</label>
                <input type="password" id="confirmPassword" value={confirmPassword} onChange={this.handleInputChange} />
                
                <button className="login-btn" onClick={this.userRegistration}>Register</button>
                
                {errorMessage && <div className="error-message">{errorMessage}</div>}
                
                <div className="toggle-signup">
                  Already have an account? <span onClick={this.toggleSignUp}>Sign In</span>
                </div>
              </>
            )}
          </div>
          
          {/* Footer */}
          <div id="footer">
            <div className="copyrighttext">© 2025 Portfolio. All rights reserved.</div>
            <div className="socialmedia">
               <span style={{margin: '0 10px', cursor:'pointer'}}>Facebook</span>
               <span style={{margin: '0 10px', cursor:'pointer'}}>Twitter</span>
               <span style={{margin: '0 10px', cursor:'pointer'}}>LinkedIn</span>
            </div>
          </div>

        </div>
      </div>
    );
  }
}

function LoginWrapper() {
  const navigate = useNavigate();
  return <LoginComponent navigate={navigate} />;
}

export default LoginWrapper;