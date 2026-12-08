#!/usr/bin/env python3
"""
Serve docs/ under /quantum-from-scratch/ path
"""
from http.server import HTTPServer, SimpleHTTPRequestHandler
import os
from pathlib import Path

# Get repo root (parent of site/)
REPO_ROOT = Path(__file__).resolve().parent
DOCS_DIR = REPO_ROOT / "docs"

class CustomHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DOCS_DIR), **kwargs)
    
    def translate_path(self, path):
        # Remove /quantum-from-scratch/ prefix if present
        if path.startswith('/quantum-from-scratch/'):
            path = path[len('/quantum-from-scratch'):]
        elif path.startswith('/quantum-from-scratch'):
            path = path[len('/quantum-from-scratch'):]
        
        # Let parent handle the rest
        return super().translate_path(path)

if __name__ == '__main__':
    PORT = 3002
    server = HTTPServer(('127.0.0.1', PORT), CustomHandler)
    print(f"Serving {DOCS_DIR} at http://127.0.0.1:{PORT}/quantum-from-scratch/")
    server.serve_forever()
