import React from 'react';
import styled from 'styled-components';
import { AuthProvider } from './auth/AuthContext';
import { WorkspaceProvider } from './export/WorkspaceContext';
import AuthWrapper from './auth/AuthWrapper';
import MainWorkspace from './MainWorkspace';
import './auth/setupDemo'; // Initialize demo account

const AppContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background: #1a1a1a;
  color: #ffffff;
  overflow: hidden;
`;

function App() {
  return (
    <AppContainer>
      <AuthProvider>
        <WorkspaceProvider>
          <AuthWrapper>
            <MainWorkspace />
          </AuthWrapper>
        </WorkspaceProvider>
      </AuthProvider>
    </AppContainer>
  );
}

export default App;
