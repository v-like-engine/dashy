import React from 'react';
import { useAuth } from './AuthContext';
import AuthPage from './AuthPage';
import styled from 'styled-components';

const LoadingContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a;
  color: #ffffff;
  font-size: 18px;
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 4px solid #3a3a3a;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

function AuthWrapper({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <LoadingContainer>
        <Spinner />
      </LoadingContainer>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return children;
}

export default AuthWrapper;
