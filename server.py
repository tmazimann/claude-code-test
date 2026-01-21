#!/usr/bin/env python3
from http.server import HTTPServer, SimpleHTTPRequestHandler
import sys

PORT = 8000

if __name__ == '__main__':
    server = HTTPServer(('localhost', PORT), SimpleHTTPRequestHandler)
    print(f'Server running at http://localhost:{PORT}')
    server.serve_forever()
