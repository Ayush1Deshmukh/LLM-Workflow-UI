import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, label, children, inputs = [], outputs = [], style = {} }) => {
  return (
    <div className="custom-node" style={style}>
      {inputs.map((input, index) => (
        <Handle
          key={`${id}-input-${input.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={input.style || { top: `${((index + 1) * 100) / (inputs.length + 1)}%` }}
        />
      ))}
      <div className="node-header">
        <span>{label}</span>
      </div>
      <div className="node-content">
        {children}
      </div>
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-output-${output.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={output.style || { top: `${((index + 1) * 100) / (outputs.length + 1)}%` }}
        />
      ))}
    </div>
  );
};
