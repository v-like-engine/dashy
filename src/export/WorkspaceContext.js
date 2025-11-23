import React, { createContext, useContext, useState, useCallback } from 'react';

const WorkspaceContext = createContext();

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }
  return context;
}

export function WorkspaceProvider({ children }) {
  const [workspace, setWorkspace] = useState({
    id: Date.now().toString(),
    name: 'Untitled Project',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    blocks: [],
    grid: {
      gridSize: 20,
      zoom: 1,
      panX: 0,
      panY: 0
    }
  });

  const [selectedBlock, setSelectedBlock] = useState(null);

  const addBlock = useCallback((block) => {
    const newBlock = {
      ...block,
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };

    setWorkspace(prev => ({
      ...prev,
      blocks: [...prev.blocks, newBlock],
      updatedAt: new Date().toISOString()
    }));

    return newBlock.id;
  }, []);

  const updateBlock = useCallback((blockId, updates) => {
    setWorkspace(prev => ({
      ...prev,
      blocks: prev.blocks.map(block =>
        block.id === blockId ? { ...block, ...updates } : block
      ),
      updatedAt: new Date().toISOString()
    }));
  }, []);

  const deleteBlock = useCallback((blockId) => {
    setWorkspace(prev => ({
      ...prev,
      blocks: prev.blocks.filter(block => block.id !== blockId),
      updatedAt: new Date().toISOString()
    }));
    if (selectedBlock === blockId) {
      setSelectedBlock(null);
    }
  }, [selectedBlock]);

  const updateGrid = useCallback((gridUpdates) => {
    setWorkspace(prev => ({
      ...prev,
      grid: { ...prev.grid, ...gridUpdates }
    }));
  }, []);

  const saveWorkspace = useCallback(() => {
    const dataStr = JSON.stringify(workspace, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${workspace.name.replace(/\s+/g, '-')}-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [workspace]);

  const loadWorkspace = useCallback((data) => {
    setWorkspace({
      ...data,
      updatedAt: new Date().toISOString()
    });
    setSelectedBlock(null);
  }, []);

  const updateWorkspaceName = useCallback((name) => {
    setWorkspace(prev => ({
      ...prev,
      name,
      updatedAt: new Date().toISOString()
    }));
  }, []);

  const clearWorkspace = useCallback(() => {
    setWorkspace({
      id: Date.now().toString(),
      name: 'Untitled Project',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      blocks: [],
      grid: {
        gridSize: 20,
        zoom: 1,
        panX: 0,
        panY: 0
      }
    });
    setSelectedBlock(null);
  }, []);

  const value = {
    workspace,
    blocks: workspace.blocks,
    grid: workspace.grid,
    selectedBlock,
    setSelectedBlock,
    addBlock,
    updateBlock,
    deleteBlock,
    updateGrid,
    saveWorkspace,
    loadWorkspace,
    updateWorkspaceName,
    clearWorkspace
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}
