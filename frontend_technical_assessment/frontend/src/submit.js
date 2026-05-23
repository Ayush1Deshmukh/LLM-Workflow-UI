import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, X, BarChart3, Activity } from 'lucide-react';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('pipeline', JSON.stringify({ nodes, edges }));

            const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000';
            const response = await fetch(`${apiUrl}/pipelines/parse`, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                setResult(data);
                setIsOpen(true);
            } else {
                alert('Error parsing pipeline.');
            }
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert('Error submitting pipeline: ' + error.message);
        }
        setLoading(false);
    };

    return (
        <>
            <div className="submit-container">
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="submit-button" 
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    {loading ? 'Submitting...' : 'Submit Pipeline'}
                </motion.button>
            </div>

            <AnimatePresence>
                {isOpen && result && (
                    <div className="modal-overlay" onClick={() => setIsOpen(false)}>
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 350, damping: 25 }}
                            className="modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header">
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 0 }}>
                                    <Activity size={20} className="pulse-icon" />
                                    Analysis Results
                                </h3>
                                <button className="modal-close" onClick={() => setIsOpen(false)}>
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="modal-body">
                                <div className={`dag-status ${result.is_dag ? 'success' : 'warning'}`}>
                                    {result.is_dag ? (
                                        <>
                                            <CheckCircle2 size={48} color="#10B981" />
                                            <div>
                                                <h4>Valid DAG Verified</h4>
                                                <p>Your pipeline has no cycles and is ready for execution.</p>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <AlertTriangle size={48} color="#EF4444" />
                                            <div>
                                                <h4>Warning: Loop Detected</h4>
                                                <p>Your pipeline contains feedback loops, meaning it is not a Directed Acyclic Graph.</p>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className="metrics-grid">
                                    <div className="metric-card">
                                        <BarChart3 size={20} style={{ color: '#8a2be2' }} />
                                        <div className="metric-val">{result.num_nodes}</div>
                                        <div className="metric-lbl">Total Nodes</div>
                                    </div>
                                    <div className="metric-card">
                                        <BarChart3 size={20} style={{ color: '#8a2be2' }} />
                                        <div className="metric-val">{result.num_edges}</div>
                                        <div className="metric-lbl">Total Connections</div>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button className="modal-btn" onClick={() => setIsOpen(false)}>Close</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
