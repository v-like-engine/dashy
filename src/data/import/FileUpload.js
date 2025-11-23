/**
 * File Upload Component
 * Drag & drop interface for uploading Excel and CSV files
 */

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import styled from 'styled-components';
import { parseFile, detectFileType } from './fileParsers';
import { DataSourceType, ImportStatus } from '../types';
import { formatFileSize } from '../utils/formatters';

const FileUpload = ({ onFileProcessed, onError }) => {
  const [uploadStatus, setUploadStatus] = useState(ImportStatus.IDLE);
  const [progress, setProgress] = useState(0);
  const [currentFile, setCurrentFile] = useState(null);
  const [error, setError] = useState(null);

  // Import options
  const [importOptions, setImportOptions] = useState({
    hasHeaders: true,
    skipRows: 0,
    delimiter: 'auto',
    encoding: 'UTF-8'
  });

  /**
   * Handle file drop
   */
  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setCurrentFile(file);
    setError(null);
    setUploadStatus(ImportStatus.UPLOADING);
    setProgress(10);

    try {
      // Detect file type
      const fileType = detectFileType(file.name);

      // Parse file
      setUploadStatus(ImportStatus.PROCESSING);
      setProgress(50);

      const result = await parseFile(file, importOptions);

      setProgress(100);
      setUploadStatus(ImportStatus.SUCCESS);

      // Call parent handler
      if (onFileProcessed) {
        onFileProcessed({
          tableData: result,
          sourceConfig: {
            name: file.name.replace(/\.[^/.]+$/, ''),
            type: fileType,
            config: {
              fileName: file.name,
              fileSize: file.size,
              ...importOptions
            },
            metadata: result.metadata
          }
        });
      }

      // Reset after success
      setTimeout(() => {
        setUploadStatus(ImportStatus.IDLE);
        setProgress(0);
        setCurrentFile(null);
      }, 2000);

    } catch (err) {
      setError(err.message);
      setUploadStatus(ImportStatus.ERROR);
      if (onError) onError(err);
    }
  }, [importOptions, onFileProcessed, onError]);

  /**
   * Setup dropzone
   */
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
      'text/tab-separated-values': ['.tsv']
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024 // 50MB
  });

  return (
    <UploadContainer>
      <DropZone {...getRootProps()} $isDragActive={isDragActive} $status={uploadStatus}>
        <input {...getInputProps()} />

        {uploadStatus === ImportStatus.IDLE && (
          <>
            <UploadIcon>📁</UploadIcon>
            <UploadText>
              {isDragActive
                ? 'Drop the file here'
                : 'Drag & drop a file here, or click to select'}
            </UploadText>
            <UploadHint>
              Supports Excel (.xlsx, .xls), CSV, and TSV files (max 50MB)
            </UploadHint>
          </>
        )}

        {uploadStatus === ImportStatus.UPLOADING && (
          <>
            <UploadIcon>⬆️</UploadIcon>
            <UploadText>Uploading...</UploadText>
            <ProgressBar>
              <ProgressFill style={{ width: `${progress}%` }} />
            </ProgressBar>
          </>
        )}

        {uploadStatus === ImportStatus.PROCESSING && (
          <>
            <UploadIcon>⚙️</UploadIcon>
            <UploadText>Processing file...</UploadText>
            {currentFile && (
              <FileInfo>
                {currentFile.name} ({formatFileSize(currentFile.size)})
              </FileInfo>
            )}
            <ProgressBar>
              <ProgressFill style={{ width: `${progress}%` }} />
            </ProgressBar>
          </>
        )}

        {uploadStatus === ImportStatus.SUCCESS && (
          <>
            <UploadIcon>✅</UploadIcon>
            <UploadText>File imported successfully!</UploadText>
            {currentFile && (
              <FileInfo>
                {currentFile.name}
              </FileInfo>
            )}
          </>
        )}

        {uploadStatus === ImportStatus.ERROR && (
          <>
            <UploadIcon>❌</UploadIcon>
            <UploadText>Import failed</UploadText>
            <ErrorMessage>{error}</ErrorMessage>
            <RetryButton onClick={() => {
              setUploadStatus(ImportStatus.IDLE);
              setError(null);
              setCurrentFile(null);
            }}>
              Try Again
            </RetryButton>
          </>
        )}
      </DropZone>

      {uploadStatus === ImportStatus.IDLE && (
        <OptionsPanel>
          <OptionTitle>Import Options</OptionTitle>

          <OptionRow>
            <Checkbox
              type="checkbox"
              id="hasHeaders"
              checked={importOptions.hasHeaders}
              onChange={(e) => setImportOptions(prev => ({
                ...prev,
                hasHeaders: e.target.checked
              }))}
            />
            <OptionLabel htmlFor="hasHeaders">
              First row contains headers
            </OptionLabel>
          </OptionRow>

          <OptionRow>
            <OptionLabel>Skip rows:</OptionLabel>
            <NumberInput
              type="number"
              min="0"
              max="100"
              value={importOptions.skipRows}
              onChange={(e) => setImportOptions(prev => ({
                ...prev,
                skipRows: parseInt(e.target.value) || 0
              }))}
            />
          </OptionRow>

          <OptionRow>
            <OptionLabel>Delimiter:</OptionLabel>
            <Select
              value={importOptions.delimiter}
              onChange={(e) => setImportOptions(prev => ({
                ...prev,
                delimiter: e.target.value
              }))}
            >
              <option value="auto">Auto-detect</option>
              <option value=",">Comma (,)</option>
              <option value=";">Semicolon (;)</option>
              <option value="\t">Tab</option>
              <option value="|">Pipe (|)</option>
            </Select>
          </OptionRow>

          <OptionRow>
            <OptionLabel>Encoding:</OptionLabel>
            <Select
              value={importOptions.encoding}
              onChange={(e) => setImportOptions(prev => ({
                ...prev,
                encoding: e.target.value
              }))}
            >
              <option value="UTF-8">UTF-8</option>
              <option value="ISO-8859-1">ISO-8859-1</option>
              <option value="Windows-1252">Windows-1252</option>
            </Select>
          </OptionRow>
        </OptionsPanel>
      )}
    </UploadContainer>
  );
};

// Styled Components
const UploadContainer = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
`;

const DropZone = styled.div`
  border: 2px dashed ${props =>
    props.$status === ImportStatus.ERROR ? '#e74c3c' :
    props.$status === ImportStatus.SUCCESS ? '#27ae60' :
    props.$isDragActive ? '#3498db' :
    '#bdc3c7'
  };
  border-radius: 12px;
  padding: 60px 20px;
  text-align: center;
  cursor: ${props =>
    props.$status === ImportStatus.UPLOADING ||
    props.$status === ImportStatus.PROCESSING
      ? 'not-allowed' : 'pointer'
  };
  background: ${props =>
    props.$isDragActive ? 'rgba(52, 152, 219, 0.05)' :
    props.$status === ImportStatus.SUCCESS ? 'rgba(39, 174, 96, 0.05)' :
    props.$status === ImportStatus.ERROR ? 'rgba(231, 76, 60, 0.05)' :
    '#fff'
  };
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props =>
      props.$status === ImportStatus.IDLE || props.$status === ImportStatus.ERROR
        ? '#3498db' : undefined
    };
  }
`;

const UploadIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const UploadText = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 8px;
`;

const UploadHint = styled.div`
  font-size: 14px;
  color: #7f8c8d;
`;

const FileInfo = styled.div`
  font-size: 14px;
  color: #34495e;
  margin-top: 12px;
`;

const ProgressBar = styled.div`
  width: 100%;
  max-width: 400px;
  height: 8px;
  background: #ecf0f1;
  border-radius: 4px;
  margin: 20px auto 0;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #3498db, #2ecc71);
  border-radius: 4px;
  transition: width 0.3s ease;
`;

const ErrorMessage = styled.div`
  font-size: 14px;
  color: #e74c3c;
  margin-top: 12px;
  padding: 12px;
  background: rgba(231, 76, 60, 0.1);
  border-radius: 6px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
`;

const RetryButton = styled.button`
  margin-top: 16px;
  padding: 10px 24px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #2980b9;
  }
`;

const OptionsPanel = styled.div`
  margin-top: 32px;
  padding: 24px;
  background: #f8f9fa;
  border-radius: 12px;
  border: 1px solid #e1e8ed;
`;

const OptionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 16px 0;
`;

const OptionRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const OptionLabel = styled.label`
  font-size: 14px;
  color: #34495e;
  margin-right: 12px;
  min-width: 140px;
`;

const Checkbox = styled.input`
  margin-right: 8px;
  cursor: pointer;
`;

const NumberInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 14px;
  width: 80px;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const Select = styled.select`
  padding: 8px 12px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  min-width: 150px;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

export default FileUpload;
