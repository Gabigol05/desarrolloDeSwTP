import './App.css';
import React, { useState } from 'react';
import Login from './components/Login';
import Menu from './components/Menu';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>   
      {!isLoggedIn ? <Login setIsLoggedIn={setIsLoggedIn} /> : 
      <Menu />
      }
    </>
  );
}

export default App;
