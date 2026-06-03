import os, psycopg2
from pathlib import Path

from fastapi import FastAPI
from pydantic import BaseModel

from dotenv import load_dotenv

from pgvector.psycopg2 import register_vector
from openai import OpenAI


BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

conn = psycopg2.connect(
    host=os.getenv("DB_HOST"),
    port=os.getenv("DB_PORT"),
    dbname=os.getenv("DB_NAME"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD")
)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

register_vector(conn)

cursor = conn.cursor()

LLM_MODEL = os.getenv("LLM_MODEL")
EMBED_MODEL = os.getenv("EMBED_MODEL")


app = FastAPI()


class QuestionRequest(BaseModel):
    question: str


def generate_embedding(text: str):

    response = client.embeddings.create(
        model=EMBED_MODEL,
        input=text
    )

    return response.data[0].embedding


def search_documents(query: str, limit: int = 3):

    embedding = generate_embedding(query)

    cursor.execute(
        """
        SELECT
            content,
            source,
            embedding <=> %s::vector AS distance
        FROM documents
        ORDER BY distance
        LIMIT %s
        """,
        (embedding, limit)
    )

    return cursor.fetchall()


def generate_answer(question: str, context: str):

    prompt = f"""
Eres un asistente técnico especializado en soporte documental.

Responde únicamente usando la información proporcionada en el contexto.
Utiliza el formato en viñetas para enlistar o cuando sea conveniente.

Si la respuesta no está en el contexto, indica:
"No encontré información suficiente en la documentación."

Contexto:
{context}

Pregunta:
{question}

Respuesta:
"""

    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content


@app.post("/ask")
def ask_question(request: QuestionRequest):

    results = search_documents(request.question)

    context = "\n\n".join(
        [result[0] for result in results]
    )

    answer = generate_answer(request.question, context)

    return {
        "question": request.question,
        "answer": answer
    }