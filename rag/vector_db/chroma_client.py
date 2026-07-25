import chromadb
from chromadb.config import Settings

class ChromaDBClient:
    def __init__(self, persist_directory="./chroma_db"):
        self.client = chromadb.Client(Settings(
            chroma_db_impl="duckdb+parquet",
            persist_directory=persist_directory 
        ))

    def get_collection(self, collection_name="procurement_docs"):
        return self.client.get_or_create_collection(name=collection_name)

# Singleton instance
chroma_client = ChromaDBClient()
