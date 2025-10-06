import React from 'react';
import { Link } from 'react-router-dom'; 

const NotFound = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      backgroundColor: '#f8f9fa', // Light background
      color: '#343a40', // Dark text
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '6em', margin: '0.2em 0', color: '#dc3545' }}>404</h1>
      <h2 style={{ fontSize: '2em', marginBottom: '1em' }}>Page Not Found</h2>
      <p style={{ fontSize: '1.2em', maxWidth: '600px', lineHeight: '1.5' }}>
        Oops! It looks like you've stumbled upon a page that doesn't exist.
        Don't worry, it happens to the best of us.
      </p>
      <Link to="/" style={{
        marginTop: '2em',
        padding: '0.8em 1.5em',
        backgroundColor: '#007bff',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '5px',
        fontSize: '1.1em',
        transition: 'background-color 0.3s ease'
      }}>
        Go to Homepage
      </Link>
    </div>
  );
};

export default NotFound;
