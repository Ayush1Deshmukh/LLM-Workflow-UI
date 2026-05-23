import { useState, useRef, useEffect } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Sparkles, X, Send, Loader2 } from 'lucide-react';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  setGraph: state.setGraph
});

export const ChatPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const { nodes, edges, setGraph } = useStore(selector, shallow);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, loading]);

  const handleSend = async () => {
    if (!prompt.trim()) return;
    
    const newHistory = [...history, { role: 'user', content: prompt }];
    setHistory(newHistory);
    setPrompt('');
    setLoading(true);
    
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/pipelines/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, nodes, edges, history: newHistory })
      });
      const data = await response.json();
      
      if (data.nodes && data.edges) {
         setGraph(data.nodes, data.edges);
         setHistory([...newHistory, { role: 'ai', content: "I have created/updated the pipeline graph based on your request!" }]);
      } else {
         setHistory([...newHistory, { role: 'ai', content: "I encountered an error: " + (data.error || JSON.stringify(data)) }]);
      }
    } catch (e) {
       setHistory([...newHistory, { role: 'ai', content: "Network error connecting to the backend AI endpoint." }]);
    }
    setLoading(false);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="chat-toggle-btn"
            onClick={() => setIsOpen(true)}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <Sparkles size={20} style={{ marginRight: '8px' }} />
            AI Copilot
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="chat-panel open"
          >
            <div className="chat-header">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bot size={18} />
                AI Architect
              </h3>
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="chat-messages">
              {history.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                  className="chat-welcome"
                >
                  <Bot size={32} style={{ margin: '0 auto 10px', color: '#8a2be2' }} />
                  <p>Hi! I am your AI architect. Describe a pipeline you want to build or update.</p>
                </motion.div>
              )}
              {history.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i} 
                  className={`chat-msg ${msg.role}`}
                >
                  {msg.role === 'ai' && <Bot size={16} style={{ marginBottom: '4px', color: '#9ba1a6' }} />}
                  {msg.role === 'user' && <User size={16} style={{ marginBottom: '4px', color: '#8a2be2' }} />}
                  <div className="msg-bubble">{msg.content}</div>
                </motion.div>
              ))}
              {loading && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="chat-msg ai"
                >
                  <Bot size={16} style={{ marginBottom: '4px', color: '#9ba1a6' }} />
                  <div className="msg-bubble loading" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Loader2 size={14} className="spin" /> Generating magic...
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
              <textarea 
                placeholder="E.g., Create an LLM pipeline..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSend} 
                disabled={loading || !prompt.trim()}
              >
                <Send size={18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
