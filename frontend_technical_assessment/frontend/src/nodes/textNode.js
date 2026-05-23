import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    let match;
    const vars = new Set();
    while ((match = regex.exec(currText)) !== null) {
      vars.add(match[1]);
    }
    setVariables(Array.from(vars));

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      textareaRef.current.style.width = 'auto';
      const minWidth = 174;
      textareaRef.current.style.width = `${Math.max(minWidth, textareaRef.current.scrollWidth)}px`;
    }
  }, [currText]);

  const inputs = variables.map((v) => ({
    id: v
  }));

  return (
    <BaseNode 
      id={id} 
      label="Text" 
      inputs={inputs}
      outputs={[{ id: 'output' }]}
      style={{ width: 'auto', height: 'auto', minWidth: 200 }}
    >
      <label>
        Text:
        <textarea 
          ref={textareaRef}
          value={currText} 
          onChange={(e) => setCurrText(e.target.value)} 
          style={{ resize: 'none', overflow: 'hidden', minHeight: '40px' }}
        />
      </label>
    </BaseNode>
  );
}
