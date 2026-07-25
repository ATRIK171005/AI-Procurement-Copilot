from sqlalchemy import text
from backend.database import engine

class SQLAgent:
    def __init__(self):
        self.engine = engine

    def query_database(self, query: str):
        with self.engine.connect() as connection:
            result = connection.execute(text(query))
            return [dict(row) for row in result.mappings()]

    def generate_sql_from_natural_language(self, nl_query: str):
        # Placeholder for LLM generation of SQL query
        # Here we would send the schema and nl_query to the LLM to get SQL back
        pass

sql_agent_instance = SQLAgent()
