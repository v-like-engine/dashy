import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useAuth } from './AuthContext';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  color: #cccccc;
  font-size: 14px;
  font-weight: 500;
`;

const Input = styled.input`
  background: #1a1a1a;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  color: #ffffff;
  padding: 12px 16px;
  font-size: 14px;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
  }

  &::placeholder {
    color: #666;
  }
`;

const Button = styled(motion.button)`
  background: #3498db;
  border: none;
  border-radius: 8px;
  color: #ffffff;
  padding: 14px 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #2980b9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled(motion.div)`
  background: rgba(231, 76, 60, 0.1);
  border: 1px solid #e74c3c;
  border-radius: 8px;
  color: #e74c3c;
  padding: 12px 16px;
  font-size: 14px;
`;

const DemoInfo = styled.div`
  background: rgba(52, 152, 219, 0.1);
  border: 1px solid #3498db;
  border-radius: 8px;
  color: #3498db;
  padding: 12px 16px;
  font-size: 13px;
  margin-top: 10px;

  strong {
    display: block;
    margin-bottom: 4px;
  }
`;

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, error } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  };

  const handleDemoLogin = async () => {
    setEmail('demo@dashy.com');
    setPassword('demo123');
    setLoading(true);
    await login('demo@dashy.com', 'demo123');
    setLoading(false);
  };

  return (
    <>
      <Form onSubmit={handleSubmit}>
        {error && (
          <ErrorMessage
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </ErrorMessage>
        )}

        <InputGroup>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </InputGroup>

        <InputGroup>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </InputGroup>

        <Button
          type="submit"
          disabled={loading}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </Button>
      </Form>

      <DemoInfo>
        <strong>Demo Account</strong>
        Click here to try without registration:
        <Button
          type="button"
          onClick={handleDemoLogin}
          disabled={loading}
          whileTap={{ scale: 0.98 }}
          style={{ marginTop: '10px', fontSize: '14px', padding: '10px' }}
        >
          Use Demo Account
        </Button>
      </DemoInfo>
    </>
  );
}

export default Login;
