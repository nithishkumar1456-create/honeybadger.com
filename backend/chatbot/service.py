import os
from sqlalchemy import create_engine, text
from dotenv import load_dotenv

load_dotenv()
def generate_sql(query):
    query = query.lower()

    if "how many items" in query:
        return "SELECT SUM(quantity) FROM inventory_stock;"

    if "low stock" in query:
        return "SELECT name, quantity FROM inventory_product JOIN inventory_stock ON product_id=id WHERE quantity < 10;"

    if "top supplier" in query:
        return "SELECT name FROM suppliers_supplier LIMIT 1;"

    return None
def execute_sql(sql):
    with engine.connect() as conn:
        result = conn.execute(text(sql))
        return [dict(row._mapping) for row in result]
    
def chatbot_response(user_query):
    sql = generate_sql(user_query)

    if not sql:
        return {"error": "Query not supported"}

    result = execute_sql(sql)

    return {
        "query": user_query,
        "sql": sql,
        "result": result
    }    

DB_URL = f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"

engine = create_engine(DB_URL)