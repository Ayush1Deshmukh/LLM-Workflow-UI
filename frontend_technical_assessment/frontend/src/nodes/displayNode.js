import { BaseNode } from './BaseNode';

export const DisplayNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      label="Display" 
      inputs={[{ id: 'value' }]}
      outputs={[]}
    >
      <div style={{ padding: '8px', background: '#000', borderRadius: '4px', minHeight: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f0' }}>
        <em>Output will appear here</em>
      </div>
    </BaseNode>
  );
}
