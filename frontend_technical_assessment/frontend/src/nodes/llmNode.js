import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      label="LLM" 
      inputs={[
        { id: 'system', style: { top: `${100/3}%` } },
        { id: 'prompt', style: { top: `${200/3}%` } }
      ]}
      outputs={[{ id: 'response' }]}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
}
