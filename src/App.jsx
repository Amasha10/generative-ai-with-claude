import { useState } from 'react';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';

function App() {
  const [currentPage, setCurrentPage] = useState('login'); 

  const goToSignup = () => setCurrentPage('signup');
  const goToLogin = () => setCurrentPage('login');

  return (
    <>
      {currentPage === 'login' ? (
        <LoginPage onSwitchToSignup={goToSignup} />
      ) : (
        <SignupPage onSwitchToLogin={goToLogin} />
      )}
    </>
  );
}

export default App;
