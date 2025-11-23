import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Login from './Login';
import Register from './Register';

const PageContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(52, 152, 219, 0.1) 0%, transparent 70%);
    animation: pulse 20s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(1.1); }
  }
`;

const AuthBox = styled(motion.div)`
  background: rgba(42, 42, 42, 0.95);
  border: 1px solid #3a3a3a;
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 450px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  z-index: 1;
`;

const Logo = styled.div`
  text-align: center;
  margin-bottom: 30px;

  h1 {
    font-size: 32px;
    color: #3498db;
    margin-bottom: 8px;
  }

  p {
    color: #999;
    font-size: 14px;
  }
`;

const TabContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 1px solid #3a3a3a;
`;

const Tab = styled.button`
  flex: 1;
  background: transparent;
  border: none;
  color: ${props => props.$active ? '#3498db' : '#999'};
  padding: 12px 20px;
  font-size: 16px;
  font-weight: ${props => props.$active ? 'bold' : 'normal'};
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;

  &:hover {
    color: #3498db;
  }

  ${props => props.$active && `
    &::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 0;
      right: 0;
      height: 2px;
      background: #3498db;
    }
  `}
`;

function AuthPage() {
  const [mode, setMode] = useState('login');

  return (
    <PageContainer>
      <AuthBox
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Logo>
          <h1>Dashy</h1>
          <p>Evaluation Circles Dashboard</p>
        </Logo>

        <TabContainer>
          <Tab
            $active={mode === 'login'}
            onClick={() => setMode('login')}
          >
            Login
          </Tab>
          <Tab
            $active={mode === 'register'}
            onClick={() => setMode('register')}
          >
            Register
          </Tab>
        </TabContainer>

        {mode === 'login' ? <Login /> : <Register />}
      </AuthBox>
    </PageContainer>
  );
}

export default AuthPage;
