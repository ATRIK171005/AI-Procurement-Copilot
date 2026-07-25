import asyncio
import os
import sys
from dotenv import load_dotenv
load_dotenv()
from multi_agent import handle_query

# Fix for Windows console emoji printing
if sys.stdout.encoding.lower() != 'utf-8':
    sys.stdout.reconfigure(encoding='utf-8')

def test():
    query = "Search the web for the latest procurement guidelines."
    print(f"Testing Query: '{query}'")
    response = handle_query(query)
    print("\nResponse:")
    print(response)

if __name__ == "__main__":
    test()
