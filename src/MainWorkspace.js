import React, { useState } from 'react';
import styled from 'styled-components';
import Toolbar from './Toolbar';
import Grid from './grid/Grid';
import { useWorkspace } from './export/WorkspaceContext';

const WorkspaceContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
`;

const ContentArea = styled.div`
  flex: 1;
  position: relative;
  overflow: hidden;
`;

function MainWorkspace() {
  const [toolbarVisible, setToolbarVisible] = useState(true);
  const { blocks } = useWorkspace();

  return (
    <WorkspaceContainer>
      <Toolbar
        visible={toolbarVisible}
        onToggle={() => setToolbarVisible(!toolbarVisible)}
      />
      <ContentArea>
        <Grid blocks={blocks} />
      </ContentArea>
    </WorkspaceContainer>
  );
}

export default MainWorkspace;
