import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import BlockWrapper from './BlockWrapper';
import { useWorkspace } from '../export/WorkspaceContext';

const TextArea = styled.textarea`
  width: 100%;
  height: 100%;
  min-height: 100px;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 14px;
  font-family: inherit;
  resize: none;
  outline: none;

  &::placeholder {
    color: #666;
  }
`;

const FormatToolbar = styled.div`
  display: flex;
  gap: 5px;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid #3a3a3a;
`;

const FormatButton = styled.button`
  background: ${props => props.$active ? '#3498db' : '#3a3a3a'};
  border: 1px solid ${props => props.$active ? '#2980b9' : '#4a4a4a'};
  color: #ffffff;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.$active ? '#2980b9' : '#4a4a4a'};
  }
`;

const StyledContent = styled.div`
  width: 100%;
  height: 100%;
  min-height: 100px;
  color: #ffffff;
  font-size: ${props => props.$fontSize || '14px'};
  font-weight: ${props => props.$bold ? 'bold' : 'normal'};
  font-style: ${props => props.$italic ? 'italic' : 'normal'};
  text-decoration: ${props => props.$underline ? 'underline' : 'none'};
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-y: auto;
`;

function TextBlock({ block }) {
  const { updateBlock } = useWorkspace();
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(block.data?.content || '');
  const [formatting, setFormatting] = useState({
    bold: block.data?.bold || false,
    italic: block.data?.italic || false,
    underline: block.data?.underline || false,
    fontSize: block.data?.fontSize || '14px'
  });

  useEffect(() => {
    setContent(block.data?.content || '');
    setFormatting({
      bold: block.data?.bold || false,
      italic: block.data?.italic || false,
      underline: block.data?.underline || false,
      fontSize: block.data?.fontSize || '14px'
    });
  }, [block.data]);

  const handleContentChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    updateBlock(block.id, {
      data: { ...block.data, content: newContent, ...formatting }
    });
  };

  const toggleFormat = (format) => {
    const newFormatting = {
      ...formatting,
      [format]: !formatting[format]
    };
    setFormatting(newFormatting);
    updateBlock(block.id, {
      data: { ...block.data, content, ...newFormatting }
    });
  };

  const changeFontSize = (size) => {
    const newFormatting = { ...formatting, fontSize: size };
    setFormatting(newFormatting);
    updateBlock(block.id, {
      data: { ...block.data, content, ...newFormatting }
    });
  };

  return (
    <BlockWrapper block={block} title="Text Block">
      <FormatToolbar>
        <FormatButton
          $active={formatting.bold}
          onClick={() => toggleFormat('bold')}
        >
          B
        </FormatButton>
        <FormatButton
          $active={formatting.italic}
          onClick={() => toggleFormat('italic')}
        >
          I
        </FormatButton>
        <FormatButton
          $active={formatting.underline}
          onClick={() => toggleFormat('underline')}
        >
          U
        </FormatButton>
        <select
          value={formatting.fontSize}
          onChange={(e) => changeFontSize(e.target.value)}
          style={{
            background: '#3a3a3a',
            border: '1px solid #4a4a4a',
            color: '#ffffff',
            padding: '5px',
            borderRadius: '4px',
            fontSize: '12px'
          }}
        >
          <option value="12px">12px</option>
          <option value="14px">14px</option>
          <option value="16px">16px</option>
          <option value="18px">18px</option>
          <option value="20px">20px</option>
          <option value="24px">24px</option>
        </select>
      </FormatToolbar>

      {isEditing ? (
        <TextArea
          value={content}
          onChange={handleContentChange}
          onBlur={() => setIsEditing(false)}
          placeholder="Type your text here..."
          autoFocus
        />
      ) : (
        <StyledContent
          onClick={() => setIsEditing(true)}
          $fontSize={formatting.fontSize}
          $bold={formatting.bold}
          $italic={formatting.italic}
          $underline={formatting.underline}
        >
          {content || 'Click to edit text...'}
        </StyledContent>
      )}
    </BlockWrapper>
  );
}

export default TextBlock;
