import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './auth/AuthContext';
import { useWorkspace } from './export/WorkspaceContext';
import { exportToJSON, exportToPDF, exportToPNG } from './export/exportUtils';

const ToolbarContainer = styled(motion.div)`
  background: #2a2a2a;
  border-bottom: 1px solid #3a3a3a;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  z-index: 1000;
`;

const ToggleButton = styled.button`
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%) ${props => props.$visible ? 'rotate(0deg)' : 'rotate(180deg)'};
  background: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-top: none;
  border-radius: 0 0 8px 8px;
  padding: 5px 15px;
  cursor: pointer;
  color: #ffffff;
  font-size: 16px;
  transition: transform 0.3s ease;
  z-index: 999;

  &:hover {
    background: #3a3a3a;
  }
`;

const ToolbarSection = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Button = styled.button`
  background: ${props => props.$primary ? '#3498db' : '#3a3a3a'};
  color: #ffffff;
  border: 1px solid ${props => props.$primary ? '#2980b9' : '#4a4a4a'};
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.$primary ? '#2980b9' : '#4a4a4a'};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Logo = styled.div`
  font-size: 20px;
  font-weight: bold;
  color: #3498db;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #cccccc;
`;

const Dropdown = styled.div`
  position: relative;
`;

const DropdownButton = styled(Button)`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const DropdownMenu = styled(motion.div)`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 5px;
  background: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-radius: 6px;
  min-width: 200px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 1001;
`;

const DropdownItem = styled.button`
  width: 100%;
  background: transparent;
  border: none;
  color: #ffffff;
  padding: 12px 16px;
  text-align: left;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s ease;

  &:hover {
    background: #3a3a3a;
  }

  &:first-child {
    border-radius: 6px 6px 0 0;
  }

  &:last-child {
    border-radius: 0 0 6px 6px;
  }
`;

const Separator = styled.div`
  width: 1px;
  height: 30px;
  background: #3a3a3a;
  margin: 0 10px;
`;

function Toolbar({ visible, onToggle }) {
  const { user, logout } = useAuth();
  const { addBlock, saveWorkspace, loadWorkspace, workspace } = useWorkspace();
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [addBlockMenuOpen, setAddBlockMenuOpen] = useState(false);

  const handleExportJSON = async () => {
    await exportToJSON(workspace);
    setExportMenuOpen(false);
  };

  const handleExportPDF = async () => {
    await exportToPDF(workspace);
    setExportMenuOpen(false);
  };

  const handleExportPNG = async () => {
    await exportToPNG(workspace);
    setExportMenuOpen(false);
  };

  const handleLoadProject = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (file) {
        const text = await file.text();
        const data = JSON.parse(text);
        loadWorkspace(data);
      }
    };
    input.click();
  };

  const handleAddBlock = (type) => {
    addBlock({
      type,
      x: 100,
      y: 100,
      width: 300,
      height: 200,
      data: type === 'text' ? { content: 'New text block' } :
            type === 'stats' ? { formula: 'mean', values: [] } :
            type === 'math' ? { expression: '2 + 2' } :
            {}
    });
    setAddBlockMenuOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <ToolbarContainer
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            transition={{ duration: 0.3 }}
          >
            <ToolbarSection>
              <Logo>Dashy</Logo>
              <Separator />

              <Dropdown>
                <DropdownButton onClick={() => setAddBlockMenuOpen(!addBlockMenuOpen)}>
                  Add Block ▾
                </DropdownButton>
                <AnimatePresence>
                  {addBlockMenuOpen && (
                    <DropdownMenu
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <DropdownItem onClick={() => handleAddBlock('text')}>
                        Text Block
                      </DropdownItem>
                      <DropdownItem onClick={() => handleAddBlock('stats')}>
                        Statistics Block
                      </DropdownItem>
                      <DropdownItem onClick={() => handleAddBlock('math')}>
                        Math Block
                      </DropdownItem>
                    </DropdownMenu>
                  )}
                </AnimatePresence>
              </Dropdown>

              <Button onClick={handleLoadProject}>Load Project</Button>
              <Button onClick={saveWorkspace}>Save Project</Button>

              <Dropdown>
                <DropdownButton onClick={() => setExportMenuOpen(!exportMenuOpen)}>
                  Export ▾
                </DropdownButton>
                <AnimatePresence>
                  {exportMenuOpen && (
                    <DropdownMenu
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <DropdownItem onClick={handleExportJSON}>
                        Export as JSON
                      </DropdownItem>
                      <DropdownItem onClick={handleExportPDF}>
                        Export as PDF
                      </DropdownItem>
                      <DropdownItem onClick={handleExportPNG}>
                        Export as PNG
                      </DropdownItem>
                    </DropdownMenu>
                  )}
                </AnimatePresence>
              </Dropdown>
            </ToolbarSection>

            <ToolbarSection>
              <UserInfo>
                <span>{user?.email || 'Guest'}</span>
                <Button onClick={logout}>Logout</Button>
              </UserInfo>
            </ToolbarSection>

            <ToggleButton onClick={onToggle} $visible={visible}>
              ▲
            </ToggleButton>
          </ToolbarContainer>
        )}
      </AnimatePresence>

      {!visible && (
        <ToggleButton onClick={onToggle} $visible={visible}>
          ▲
        </ToggleButton>
      )}
    </>
  );
}

export default Toolbar;
