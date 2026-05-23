import { useState, useEffect } from 'react';
import { DraggableNode } from './draggableNode';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export const PipelineToolbar = () => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'light') {
            root.classList.add('light-mode');
            root.classList.remove('dark-mode');
        } else {
            root.classList.add('dark-mode');
            root.classList.remove('light-mode');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <div style={{ padding: '10px' }}>
            <div className="toolbar-container">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', flex: 1 }}>
                    <DraggableNode type='customInput' label='Input' />
                    <DraggableNode type='llm' label='LLM' />
                    <DraggableNode type='customOutput' label='Output' />
                    <DraggableNode type='text' label='Text' />
                    <DraggableNode type='math' label='Math' />
                    <DraggableNode type='note' label='Note' />
                    <DraggableNode type='api' label='API Request' />
                    <DraggableNode type='file' label='File Picker' />
                    <DraggableNode type='display' label='Display' />
                </div>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleTheme}
                    className="theme-toggle-btn"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </motion.button>
            </div>
        </div>
    );
};
