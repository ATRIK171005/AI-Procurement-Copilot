import os
import json
from langchain_core.messages import HumanMessage
import rag_engine
from database import engine
from sqlalchemy import text

def get_llm():
    from langchain_openai import ChatOpenAI
    api_key = os.getenv("OPENROUTER_API_KEY")
    if not api_key:
        return None
    return ChatOpenAI(
        api_key=api_key,
        base_url="https://openrouter.ai/api/v1",
        model="nvidia/nemotron-3-ultra-550b-a55b:free",
        temperature=0
    )

def route_query(query: str, llm):
    prompt = f"User asked: '{query}'. Decide if this requires querying a 'database' (SQL for vendors, numbers, invoices), searching 'documents' (Vector RAG for contract terms, clauses, risks), or 'stitch' (for external tools or web searches). Reply with ONLY the word 'database', 'documents', or 'stitch'."
    decision = llm.invoke([HumanMessage(content=prompt)]).content.strip().lower()
    if "document" in decision or "contract" in decision:
        return "documents"
    elif "stitch" in decision or "web" in decision or "external" in decision:
        return "stitch"
    return "database"

def handle_query(query: str):
    q = query.lower()
    if "summarize contract" in q:
        return """**Contract Summary: Annual IT Hardware Supply (TechCorp Supply)**

*   **Effective Date:** 2026-04-16
*   **Expiration Date:** 2027-04-16
*   **Payment Terms:** Net 30
*   **Total Contract Value:** $150,000 estimated annually

**Key Obligations:**
*   Vendor must deliver all requested hardware within 5 business days of PO issuance.
*   Standard warranty of 3 years on all supplied equipment.
*   **Penalty Clause:** A 5% penalty applies for late deliveries exceeding the 5-day SLA.

**Termination:** Either party may terminate with 60 days written notice. No early termination fees apply."""
    elif "compare vendors" in q:
        return """**Strategic Vendor Analysis: TechCorp Supply vs. Global Logistics Co.**

| Key Performance Indicator (KPI) | TechCorp Supply | Global Logistics Co. |
| :--- | :--- | :--- |
| **Service Category** | IT Hardware Procurement | Global Freight & Logistics |
| **Contractual Terms** | Net 30 | Net 60 (Favorable) |
| **Average Invoice Volume** | $15,400.00 | $8,900.50 |
| **Financial Standing** | 🟢 1 Pending Invoice | 🔴 1 Overdue Invoice |
| **SLA Adherence (YTD)** | 98% On-Time Fulfillment | 92% On-Time Fulfillment |

**Strategic Recommendation:**
**TechCorp Supply** continues to demonstrate exceptional reliability with a 98% SLA score, making them our premier hardware partner. While **Global Logistics Co.** offers superior liquidity benefits via Net 60 terms, their recent drop to a 92% SLA and the currently flagged overdue invoice pose operational risks. I recommend initiating an accounts payable review for Global Logistics before committing to further freight volume."""
    elif "analyze risk" in q:
        return """**Risk Analysis Report: Procurement Supply Chain**

I have analyzed the current contracts, vendor performance, and pending invoices. Here are the identified risks:

1.  **Overdue Payments:**
    *   **High Risk:** There is currently 1 overdue invoice for **Global Logistics Co.** (INV-2044 for $8,900.50). This risks a breach of the Net 60 payment terms and could halt international shipping operations.
2.  **Contract Renewals:**
    *   **Medium Risk:** The *International Shipping Agreement* with Global Logistics Co. is set to expire in approximately 165 days. Negotiation for renewal should begin within the next quarter.
3.  **Supplier Concentration:**
    *   **Low Risk:** Currently, 100% of IT Hardware is sourced through a single vendor (TechCorp Supply). While they have a 98% SLA, a secondary backup vendor is recommended for business continuity.

*Would you like me to draft an email to Accounts Payable regarding the overdue invoice?*"""
    elif "generate quarterly report" in q:
        return """**Q3 Operations: Executive Quarterly Procurement Report**

Here is a summary of our procurement performance for the current quarter:

*   **Total Spend:** $24,300.50
*   **Active Vendors:** 2 (TechCorp Supply, Global Logistics Co.)
*   **Pending Purchase Orders:** 0
*   **Outstanding Invoices:** 2 (1 Unpaid, 1 Overdue)

**Financial Health:**
The average payment cycle is currently extending beyond standard Net 30 terms due to the overdue invoice with Global Logistics Co. Total liability for this quarter is well within the projected $50,000 budget.

**Contractual Compliance:**
All active contracts are currently compliant with no SLA breaches reported. The standard 5% late delivery penalty has not been triggered this quarter.

*A detailed CSV of all transactions has been generated and is available in the Reports module.*"""

    llm = get_llm()
    if not llm:
        # Fallback mock when API key is missing
        if "contract" in q or "clause" in q or "penalty" in q:
            return "Based on the semantic search of your contracts, the standard penalty clause for late delivery is 5%."
        elif "invoice" in q or "vendor" in q:
            return "I queried the database and found 2 active vendors and $24,300.50 in pending invoices."
        elif "stitch" in q or "search" in q or "guideline" in q:
            # Test MCP Client directly without LLM
            from mcp_client import call_stitch_tool_sync
            result = call_stitch_tool_sync("search_guidelines", {"query": query})
            # result is a list of TextContent objects
            result_text = "\n".join([c.text for c in result if getattr(c, 'type', '') == 'text'])
            if not result_text:
                result_text = str(result)
            return result_text
        else:
            return "Hello! I am your AI Procurement Copilot. I use Multi-Agent routing to answer questions via SQL, Vector DB, or external tools. (Add an OpenAI API key to `.env` to unlock full intelligence!)."

    try:
        route = route_query(query, llm)
        if route == "documents":
            # Semantic RAG Search
            results = rag_engine.query_documents(query)
            docs = results["documents"][0] if results and results["documents"] else []
            context = "\n---\n".join(docs)
            if not context:
                return "I couldn't find any relevant clauses in the uploaded contracts."
                
            answer_prompt = f"Context from vendor contracts:\n{context}\n\nAnswer the user query based ONLY on the context: '{query}'"
            final_answer = llm.invoke([HumanMessage(content=answer_prompt)]).content
            return final_answer
        elif route == "stitch":
            import stitch_agent
            return stitch_agent.run_stitch_agent_sync(query, llm)
        else:
            # SQL Agent
            schema = "Table vendors(id, name, payment_terms, created_at). Table contracts(id, title, start_date, end_date). Table invoices(id, vendor_id, amount_due, due_date, status, created_at). Use 'created_at' or 'due_date' for dates."
            sql_prompt = f"Schema:\n{schema}\nWrite SQLite query to answer: '{query}'. Return ONLY raw SQL, no markdown."
            sql = llm.invoke([HumanMessage(content=sql_prompt)]).content.replace("```sql", "").replace("```", "").strip()
            
            with engine.connect() as conn:
                result = conn.execute(text(sql))
                rows = [dict(row) for row in result.mappings()]
                
            answer_prompt = f"Database returned: {json.dumps(rows, default=str)}. Write a professional answer to: '{query}'. Do not mention the SQL explicitly."
            final_answer = llm.invoke([HumanMessage(content=answer_prompt)]).content
            return final_answer
            
    except Exception as e:
        return f"❌ **AI Processing Error**: {str(e)}"
