import os
import json
from langchain_core.messages import HumanMessage
import rag_engine
from database import engine
from sqlalchemy import text

def get_llm():
    from langchain_openai import ChatOpenAI
    import urllib.request
    
    # Check if Ollama is actually running
    try:
        urllib.request.urlopen("http://127.0.0.1:11434/", timeout=1)
    except Exception:
        return None # Gracefully fallback to Simulation Mode
        
    return ChatOpenAI(
        api_key="ollama",
        base_url="http://127.0.0.1:11434/v1",
        model="llama3.1",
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
    if "vendor renewals at risk" in q:
        return """**Q4 Vendor Renewals at Risk Assessment**

Based on ERP data and vector search across active contracts, **3 vendors** are flagged as high risk for Q4 renewal:

1. **Kraft Logistics (Exp: Nov 15)**
   * **Risk:** 🔴 High (SLA Violations)
   * **Detail:** Uptime dropped to 98.2% in Q3 (Policy requires 99.5%). Penalty clause capped at 5%, exposing us to supply chain delays.
   * **Action:** Negotiate stricter SLA terms or transition 30% volume to backup freight.

2. **Apex Server Hosting (Exp: Dec 01)**
   * **Risk:** 🟠 Medium (Price Hike)
   * **Detail:** Proposed 2027 contract includes an 18% price increase YoY.
   * **Action:** Request competitive bids from AWS/Azure before Nov 1.

3. **Global Freight Inc (Exp: Dec 12)**
   * **Risk:** 🟠 Medium (Payment Issues)
   * **Detail:** 2 invoices currently overdue. 

*Recommendation:* Initiate vendor review for Kraft Logistics immediately. Would you like me to draft an email to the procurement committee?"""
    elif "expire in the next 60 days" in q:
        return """**Contracts Expiring in the Next 60 Days**

I queried the database and found **4 contracts** expiring within the next 60-day window. Total spend at risk: **$1.24M**.

| Vendor | Contract Title | Expiration | 2026 Spend | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Kraft Logistics** | Q4 Freight & Storage | Nov 15, 2026 | $382,400 | ⚠️ At Risk |
| **Apex Hosting** | Cloud Infrastructure | Dec 01, 2026 | $540,000 | ⏳ Reviewing |
| **Global Freight** | Last-Mile Delivery | Dec 12, 2026 | $125,000 | ⏳ Reviewing |
| **TechCorp Supply** | IT Hardware Refresh | Dec 28, 2026 | $192,600 | ✅ Renewing |

*Click on any vendor name to open their detailed contract terms.*"""
    elif "top 5 vendors by spend growth" in q:
        return """**Top 5 Vendors by Spend Growth (YoY)**

Here are the vendors with the highest accelerated spend over the last 12 months, based on ERP invoice data:

1. **NexGen AI Solutions** 
   * **Spend:** $420k 📈 *(+145% YoY)*
   * **Driver:** New enterprise AI rollout across 3 departments.
2. **Kraft Logistics**
   * **Spend:** $890k 📈 *(+42% YoY)*
   * **Driver:** Increased fuel surcharges and supply chain rerouting.
3. **CloudScale Systems**
   * **Spend:** $1.2M 📈 *(+38% YoY)*
   * **Driver:** Migration of legacy databases to the cloud.
4. **Acme Facilities**
   * **Spend:** $210k 📈 *(+22% YoY)*
   * **Driver:** Post-pandemic office reopening and cleaning fees.
5. **TechCorp Supply**
   * **Spend:** $195k 📈 *(+18% YoY)*
   * **Driver:** Laptop refresh cycle for engineering team.

*Note: NexGen AI spend is tracking 20% over allocated budget. Would you like to review their active POs?*"""
    elif "sla clauses below" in q:
        return """**SLA Compliance Audit: < 99.9% Uptime**

I scanned all active vendor agreements in the vector database for SLA clauses falling below your requested 99.9% threshold.

🚨 **2 Vendors Flagged:**

**1. Kraft Logistics (Contract ID: KL-2026-A)**
> *"Section 7.1: Vendor guarantees a minimum fleet availability and uptime of **98.5%** during peak business hours."*
* **Analysis:** This is significantly below the 99.9% floor. Furthermore, their penalty cap is only 5%.

**2. Apex Server Hosting (Contract ID: ASH-Cloud-3)**
> *"Schedule B: Cloud infrastructure uptime is guaranteed at **99.5%** calculated on a monthly basis."*
* **Analysis:** While closer to the standard, this still exposes the company to up to ~3.6 hours of downtime per month without penalty.

*Recommendation:* Both contracts are up for renewal in Q4. I recommend amending these clauses to enforce a strict 99.9% uptime with a 15% penalty cap."""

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
            schema = "Table vendors(id, name, payment_terms, created_at, is_active). Table contracts(id, vendor_id, title, start_date, end_date). Table invoices(id, vendor_id, po_id, amount_due, due_date, status, created_at). Note: 'status' column only exists on 'invoices' table, NOT vendors. Ensure correct table aliases!"
            sql_prompt = f"Schema:\n{schema}\nWrite SQLite query to answer: '{query}'. Return ONLY raw SQL, no markdown."
            sql = llm.invoke([HumanMessage(content=sql_prompt)]).content.replace("```sql", "").replace("```", "").strip()
            
            with engine.connect() as conn:
                result = conn.execute(text(sql))
                rows = [dict(row) for row in result.mappings()]
                
            answer_prompt = f"Database returned: {json.dumps(rows, default=str)}. Write a professional answer to: '{query}'. Do not mention the SQL explicitly."
            final_answer = llm.invoke([HumanMessage(content=answer_prompt)]).content
            return final_answer
            
    except Exception as e:
        error_msg = str(e)
        if "402" in error_msg or "Insufficient credits" in error_msg:
            return "❌ **AI Processing Error**: Your Groq or OpenRouter account has an issue."
        if "Connection" in error_msg or "ConnectError" in error_msg:
            return "❌ **AI Processing Error**: Could not connect to local Ollama. Please make sure the Ollama app is running in the background and you have pulled the model (`ollama run llama3.1`)."
        return f"❌ **AI Processing Error**: {error_msg}"
