import os

OKF_DIR = os.path.join(os.path.dirname(__file__), "okf_memory")

def query_okf_documents(query: str):
    """
    Simulates querying OKF (Open Knowledge Format) files.
    Instead of probabilistic vector chunk search (like RAG), OKF provides
    deterministic retrieval by reading curated markdown files with YAML metadata.
    """
    if not os.path.exists(OKF_DIR):
        return {"documents": []}
        
    query_lower = query.lower()
    retrieved = []
    
    for filename in os.listdir(OKF_DIR):
        if not filename.endswith(".md"):
            continue
            
        with open(os.path.join(OKF_DIR, filename), "r", encoding="utf-8") as f:
            content = f.read()
            
        # Parse YAML frontmatter roughly
        metadata = {}
        if content.startswith("---"):
            parts = content.split("---", 2)
            if len(parts) >= 3:
                frontmatter_text = parts[1]
                for line in frontmatter_text.strip().split("\n"):
                    if ":" in line:
                        key, val = line.split(":", 1)
                        metadata[key.strip().lower()] = val.strip().lower()
                        
        # Basic OKF routing logic: check if query mentions the vendor or title
        title = metadata.get("title", "")
        vendor = metadata.get("vendor", "")
        
        # If it's a general policy question, or mentions the specific vendor
        if "policy" in query_lower and "policy" in title:
            retrieved.append(content)
        elif vendor and vendor in query_lower:
            retrieved.append(content)
        elif "sla" in query_lower and "sla" in title:
            retrieved.append(content)
            
    # If no strict matches found, return everything as context for LLM
    if not retrieved:
        for filename in os.listdir(OKF_DIR):
            if filename.endswith(".md"):
                with open(os.path.join(OKF_DIR, filename), "r", encoding="utf-8") as f:
                    retrieved.append(f.read())
                    
    return {"documents": [retrieved]}
