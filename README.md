# 🧠 LLM Workflow UI - AI Pipeline Architect

An intelligent, interactive, node-based DAG (Directed Acyclic Graph) Pipeline architecture editor equipped with an autonomous AI Copilot. Built with **React Flow**, **Zustand**, and **Framer Motion** on the frontend, and secured by a high-performance **FastAPI** Python backend utilizing Google's **Gemini 2.5 Flash** AI model.

![Pipeline Editor Screenshot](./Screenshot.png)

## ✨ Key Features

- **🤖 Autonomous AI Copilot**: Describe your desired pipeline in natural language (e.g., *"Create a pipeline connecting an Input to an LLM and then to a Display node"*), and the AI will autonomously architect, connect, and render the valid React Flow graph for you in real-time.
- **🎨 Cinematic UI & Glassmorphism Aesthetics**: A premium, state-of-the-art interface built with global CSS animations, backdrop filters, and physics-based spring animations (`framer-motion`). 
- **🌗 Smooth Theme Toggling**: Seamlessly switch between dark mode and light mode with a flawless `0.5s` cubic-bezier CSS variable transition over the entire application.
- **🛡️ Secure Backend Validation**: Pipeline structural integrity and DAG (Directed Acyclic Graph) validation are executed on the FastAPI backend.
- **📊 Real-Time Analytics Modal**: Forget jarring browser alerts—pipeline submissions trigger a beautiful Framer Motion modal that visually confirms DAG verification, cycle warnings, and node/edge metrics.

## 🎥 Video Demonstration

Watch the AI Copilot and the dynamic UI in action:

<video src="./demo.mov" controls="controls" style="max-width: 100%; border-radius: 12px; border: 1px solid #3a3f4b;">
  Your browser does not support the video tag.
</video>

## 🚀 Getting Started

### Prerequisites
- Node.js & npm
- Python 3.9+

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in the `backend` directory and add your Google Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
5. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`.

## 🏗️ Technical Architecture
- **Frontend State**: Managed via Zustand. The `setGraph` action cleanly intercepts the LLM's raw JSON generation output and safely injects the nodes and edges seamlessly into React Flow's state context.
- **Backend Graph Validation**: Prevents recursive execution errors by enforcing strict Directed Acyclic Graph (DAG) structural verification on the FastAPI server before runtime.
- **CSS Architecture**: Employs scalable `:root` custom properties mapping out semantic tokens (backgrounds, borders, shadows) which enables a highly performant theme switch.

---
*Built as a frontend technical assessment project.*
