import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (<>
    
      <h1>Which Element Are You</h1>
      <p>(based on random things)</p>
      <nav style={{ marginTop: '1rem' }}>
        <Link to="/" style={{ margin: '0 1rem' }}>Home</Link>
        <Link to="/quiz" style={{ margin: '0 1rem' }}>Quiz</Link>
      </nav>
    </>
  );
}

export default Header;
