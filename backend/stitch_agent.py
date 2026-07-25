import json
from langchain_core.messages import HumanMessage, ToolMessage
from mcp_client import StitchMCPClient

async def run_stitch_agent(query: str, llm):
    """
    Connects to the Stitch MCP server, retrieves available tools,
    binds them to the LLM, and executes the user's query.
    """
    client = StitchMCPClient()
    await client.connect()
    try:
        # 1. Get tools from MCP
        mcp_tools = await client.get_tools()
        if not mcp_tools:
            return "🤖 **Stitch Agent**: No tools available from Stitch MCP."
            
        # 2. Format tools for LangChain/OpenAI
        formatted_tools = []
        for tool in mcp_tools:
            formatted_tools.append({
                "type": "function",
                "function": {
                    "name": tool.name,
                    "description": tool.description,
                    "parameters": tool.inputSchema
                }
            })
            
        # 3. Bind tools to the LLM
        llm_with_tools = llm.bind_tools(formatted_tools)
        
        # 4. Invoke LLM with the user query
        messages = [HumanMessage(content=query)]
        response = llm_with_tools.invoke(messages)
        messages.append(response)
        
        # 5. Handle tool calls if the LLM decides to use one
        if response.tool_calls:
            for tool_call in response.tool_calls:
                tool_name = tool_call["name"]
                tool_args = tool_call["args"]
                
                # Execute the tool via MCP
                print(f"Executing Stitch tool: {tool_name} with args: {tool_args}")
                tool_result = await client.call_tool(tool_name, tool_args)
                
                # Format the result (assuming it returns a text or content list)
                result_text = "\n".join([c.text for c in tool_result.content if getattr(c, 'type', '') == 'text'])
                if not result_text:
                    result_text = str(tool_result)
                
                # Add tool result to conversation
                messages.append(ToolMessage(
                    content=result_text,
                    name=tool_name,
                    tool_call_id=tool_call["id"]
                ))
            
            # 6. Final invocation to generate the answer
            final_response = llm.invoke(messages)
            return final_response.content
        else:
            return response.content
            
    finally:
        await client.disconnect()

def run_stitch_agent_sync(query: str, llm):
    import asyncio
    return asyncio.run(run_stitch_agent(query, llm))
