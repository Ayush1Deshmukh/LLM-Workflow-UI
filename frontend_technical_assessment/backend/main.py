from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import json
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GenerateRequest(BaseModel):
    prompt: str
    nodes: list
    edges: list
    history: list

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    data = json.loads(pipeline)
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    adj = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in adj:
            adj[source].append(target)
            
    visited = {}
    
    def is_cyclic(v):
        visited[v] = 1
        for neighbor in adj.get(v, []):
            if visited.get(neighbor) == 1:
                return True
            if visited.get(neighbor) != 2:
                if is_cyclic(neighbor):
                    return True
        visited[v] = 2
        return False
        
    is_dag = True
    for node in nodes:
        node_id = node['id']
        if visited.get(node_id) != 2:
            if is_cyclic(node_id):
                is_dag = False
                break
                
    return {'num_nodes': num_nodes, 'num_edges': num_edges, 'is_dag': is_dag}

@app.post('/pipelines/generate')
def generate_pipeline(req: GenerateRequest):
    try:
        api_key = os.environ.get("GEMINI_API_KEY")
        if not api_key or api_key == "your_gemini_api_key_here":
            return {"error": "API key not configured in backend .env file."}
            
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        system_prompt = """
        You are an AI that builds ReactFlow graphs for a pipeline editor.
        Available Node Types: customInput, llm, customOutput, text, math, note, api, file, display.
        
        The current graph has these nodes: {current_nodes}
        And these edges: {current_edges}
        
        Given the user's request, you must output ONLY a valid JSON object with the updated graph. 
        Format:
        {{
           "nodes": [
              {{"id": "api-1", "type": "api", "position": {{"x": 100, "y": 100}}, "data": {{"id": "api-1", "nodeType": "api"}}}}, ...
           ],
           "edges": [
              {{"id": "reactflow__edge-api-1response-text-2input", "source": "api-1", "sourceHandle": "api-1-response", "target": "text-2", "targetHandle": "text-2-input", "type": "smoothstep", "animated": true}}, ...
           ]
        }}
        
        CRITICAL INSTRUCTIONS:
        - ALWAYS return valid JSON without any markdown formatting like ```json ... ```. Just the raw JSON object.
        - Ensure nodes have unique IDs formatted as `type-Number` (e.g., `llm-1`, `customInput-2`).
        - Position nodes logically in x,y space. Spread them out horizontally or vertically.
        - Edges MUST map exactly to the handles available on the nodes.
          - customInput outputs: `value`
          - customOutput inputs: `value`
          - llm inputs: `system`, `prompt`
          - llm outputs: `response`
          - math inputs: `a`, `b`
          - math outputs: `result`
          - api inputs: `url`, `body`
          - api outputs: `response`, `error`
          - text outputs: `output`. text inputs: dynamic based on variables.
          - display inputs: `value`
          - note has no inputs or outputs.
        - Make sure source and target handles in edges perfectly match the ID format: `{{nodeId}}-{{handleId}}`.
        - Use the user's instructions to completely recreate or modify the graph as requested.
        """
        
        full_prompt = system_prompt.format(current_nodes=req.nodes, current_edges=req.edges) + "\n\nUser Request: " + req.prompt
        
        response = model.generate_content(full_prompt)
        raw_text = response.text.strip()
        
        if raw_text.startswith("```json"):
            raw_text = raw_text[7:-3]
        elif raw_text.startswith("```"):
            raw_text = raw_text[3:-3]
            
        graph_data = json.loads(raw_text.strip())
        return graph_data
    except Exception as e:
        return {"error": str(e)}
