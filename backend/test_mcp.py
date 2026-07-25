import asyncio
from mcp.client.sse import sse_client
from mcp.client.session import ClientSession

STITCH_URL = "https://stitch.googleapis.com/mcp"
STITCH_HEADERS = {
    "X-Goog-Api-Key": "YOUR_API_KEY_HERE"
}

async def test():
    print("Connecting to stitch MCP...")
    async with sse_client(url=STITCH_URL, headers=STITCH_HEADERS) as (read_stream, write_stream):
        async with ClientSession(read_stream, write_stream) as session:
            await session.initialize()
            tools = await session.list_tools()
            print("Tools available:")
            for tool in tools.tools:
                print(f"- {tool.name}: {tool.description}")

if __name__ == "__main__":
    asyncio.run(test())
