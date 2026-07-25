from typing import TypedDict, Annotated, Sequence
import operator
from langchain_core.messages import BaseMessage
from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI # Can be swapped with Claude

class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], operator.add]
    intent: str

def planner_agent(state: AgentState):
    # Determines if the user is asking about docs (RAG) or data (SQL)
    last_message = state['messages'][-1].content
    intent = "sql" if "invoice" in last_message.lower() or "how many" in last_message.lower() else "rag"
    return {"intent": intent}

def retriever_agent(state: AgentState):
    # RAG pipeline placeholder
    return {"messages": ["Retrieved document data based on query..."]}

def sql_agent_node(state: AgentState):
    # SQL querying placeholder
    return {"messages": ["Queried PostgreSQL and found the answer..."]}

def router(state: AgentState):
    return state['intent']

# Build the LangGraph
workflow = StateGraph(AgentState)

workflow.add_node("planner", planner_agent)
workflow.add_node("retriever", retriever_agent)
workflow.add_node("sql_agent", sql_agent_node)

workflow.set_entry_point("planner")
workflow.add_conditional_edges("planner", router, {
    "rag": "retriever",
    "sql": "sql_agent"
})
workflow.add_edge("retriever", END)
workflow.add_edge("sql_agent", END)

app = workflow.compile()
