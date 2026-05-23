import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Take some notes here...');

  return (
    <BaseNode 
      id={id} 
      label="Note" 
      inputs={[]}
      outputs={[]}
      style={{ background: 'rgba(255, 235, 59, 0.1)', borderColor: '#fbc02d' }}
    >
      <textarea 
        value={note} 
        onChange={(e) => setNote(e.target.value)} 
        style={{ resize: 'vertical', minHeight: '60px', background: 'transparent', border: '1px dashed #fbc02d', color: 'var(--text-color)' }}
      />
    </BaseNode>
  );
}
