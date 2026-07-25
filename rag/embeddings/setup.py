from langchain.embeddings import HuggingFaceEmbeddings

class EmbeddingModel:
    def __init__(self, model_name="all-MiniLM-L6-v2"):
        self.embeddings = HuggingFaceEmbeddings(model_name=model_name)

    def get_embeddings(self):
        return self.embeddings

# Singleton instance for the application
embedding_instance = EmbeddingModel()
