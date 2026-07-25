import os
import chromadb
from sentence_transformers import SentenceTransformer

# Initialize ChromaDB
persist_directory = os.path.join(os.path.dirname(__file__), "chroma_db")
client = chromadb.PersistentClient(path=persist_directory)
collection = client.get_or_create_collection(name="procurement_contracts")

# Initialize Embedding Model (Free local model)
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

def process_and_store_document(file_name, text_content, vendor_id, document_id):
    # Simple chunking logic
    chunks = [text_content[i:i+1000] for i in range(0, len(text_content), 1000)]
    if not chunks:
        return 0
        
    embeddings = embedding_model.encode(chunks).tolist()
    
    ids = [f"{document_id}_chunk_{i}" for i in range(len(chunks))]
    metadatas = [{"vendor_id": vendor_id, "file_name": file_name, "chunk_index": i} for i in range(len(chunks))]
    
    collection.add(
        documents=chunks,
        embeddings=embeddings,
        metadatas=metadatas,
        ids=ids
    )
    return len(chunks)

def query_documents(query_text, top_k=3):
    query_embedding = embedding_model.encode([query_text]).tolist()
    results = collection.query(
        query_embeddings=query_embedding,
        n_results=top_k
    )
    return results
