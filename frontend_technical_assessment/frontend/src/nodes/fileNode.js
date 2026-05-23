import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FileNode = ({ id, data }) => {
  const [fileName, setFileName] = useState(data?.fileName || 'document.txt');

  return (
    <BaseNode 
      id={id} 
      label="File Picker" 
      inputs={[]}
      outputs={[{ id: 'file' }]}
    >
      <label>
        File Name:
        <input 
          type="text" 
          value={fileName} 
          onChange={(e) => setFileName(e.target.value)} 
        />
      </label>
      <button style={{ padding: '6px', marginTop: '4px', background: '#333', color: '#fff', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}>
        Select File
      </button>
    </BaseNode>
  );
}
