import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


// Inline styles
const styles = {
  wrapper3: {
    marginTop: '100px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#333',
    color: 'black',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    padding: '30px 40px',
  },
  form: {
    width: '420px',
  },
  wrap3: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  h1: {
    fontSize: '35px',
    textAlign: 'center',
    margin: '10px 0',
  },
  inputBox3: {
    borderRadius: '2px',
    borderColor: '#333',
    position: 'relative',
    width: '90%',
    paddingLeft: '8%',
    height: '40px',
    margin: '30px 0',
  },
  input: {
    width: '100%',
    height: '100%',
    outline: 'none',
    fontSize: '16px',
    color: 'black',
    padding: '20px',
    border: '2px solid black',
    borderRadius: '40px',
    boxSizing: 'border-box',
  },
  btn3: {
    border: 'none',
    outline: 'none',
    borderRadius: '40px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    fontSize: '16px',
    color: '#333',
    fontWeight: '600',
  },
  button: {
    marginTop: '20px',
    height: '40px',
    width: '100px',
    borderRadius: '10px',
    cursor: 'pointer',
    border: '1px solid #ccc',
    backgroundColor: 'white',
    transition: 'all 0.3s ease',
  },
  errorMessage3: {
    color: 'red',
    textAlign: 'center',
    marginTop: '10px',
  },
};

function Signin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('❌ Password must be at least 8 characters long.');
      return;
    }
    setError('');
    navigate('/');
  };

  const buttonStyle = isHovered
    ? {
      ...styles.button,
      backgroundImage: 'linear-gradient(to right, orange, white, green)',
      backgroundSize: '100% 100%',
      backgroundRepeat: 'no-repeat',
      color: 'black',
      fontWeight: 'bold',
    }
    : styles.button;

  return (
    <div style={styles.wrapper3}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.wrap3}>
          <h1 style={styles.h1}>Login</h1>
        </div>

        <div style={styles.inputBox3}>
          <input type="text" placeholder="User-id" style={styles.input} required />
        </div>

        <div style={styles.inputBox3}>
          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div style={styles.btn3}>
          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Login
          </button>
        </div>
        {error && <p style={styles.errorMessage3}>{error}</p>}
      </form>
    </div>
  );
}

export default Signin;
