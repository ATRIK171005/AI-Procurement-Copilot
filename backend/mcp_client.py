import asyncio
import os
import sys
from contextlib import AsyncExitStack
from mcp.client.stdio import stdio_client, StdioServerParameters
from mcp.client.session import ClientSession

class StitchMCPClient:
    def __init__(self):
        self.session = None
        self._exit_stack = None

    async def connect(self):
        """Connect to the local Stitch MCP server using stdio."""
        self._exit_stack = AsyncExitStack()
        
        server_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "mcp_server", "server.py"))
        server_params = StdioServerParameters(
            command=sys.executable,
            args=[server_path]
        )
        
        try:
            read_stream, write_stream = await self._exit_stack.enter_async_context(
                stdio_client(server_params)
            )
            self.session = await self._exit_stack.enter_async_context(
                ClientSession(read_stream, write_stream)
            )
            await self.session.initialize()
            print("Connected to Local Stitch MCP Server.")
        except Exception as e:
            print(f"Error connecting to Local Stitch MCP Server: {e}")
            await self.disconnect()
            raise

    async def disconnect(self):
        """Disconnect from the MCP server."""
        if self._exit_stack:
            await self._exit_stack.aclose()
            self.session = None

    async def get_tools(self):
        """List available tools from the MCP server."""
        if not self.session:
            raise Exception("Not connected to MCP")
        response = await self.session.list_tools()
        return response.tools

    async def call_tool(self, tool_name: str, arguments: dict):
        """Call a specific tool on the MCP server."""
        if not self.session:
            raise Exception("Not connected to MCP")
        result = await self.session.call_tool(tool_name, arguments)
        return result

def call_stitch_tool_sync(tool_name: str, arguments: dict):
    async def _run():
        client = StitchMCPClient()
        await client.connect()
        try:
            return await client.call_tool(tool_name, arguments)
        finally:
            await client.disconnect()
    
    return asyncio.run(_run())
