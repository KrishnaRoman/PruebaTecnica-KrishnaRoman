import os, json
from pathlib import Path
from dotenv import load_dotenv
import psycopg2
from pypdf import PdfReader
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

cursor = conn.cursor()

EMBED_MODEL = os.getenv("EMBED_MODEL")

DOCS_PATH = BASE_DIR / "docs"


def clean_text(text: str) -> str:
    return " ".join(text.split())


def read_file(file_path: Path) -> str:
    if file_path.suffix in [".txt", ".md"]:
        return file_path.read_text(encoding="utf-8")

    elif file_path.suffix == ".pdf":
        reader = PdfReader(str(file_path))
        text = ""

        for page in reader.pages:
            text += page.extract_text() + "\n"

        return text
    
    elif file_path.suffix == ".json":

        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)

        # Convert JSON into readable text
        return json_to_text(data)

    return ""

# better than return json.dumps(data)
def json_to_text(data, indent=0):

    text = ""

    if isinstance(data, dict):
        for key, value in data.items():
            text += " " * indent + f"{key}: "

            if isinstance(value, (dict, list)):
                text += "\n" + json_to_text(value, indent + 2)
            else:
                text += f"{value}\n"

    elif isinstance(data, list):
        for item in data:
            text += json_to_text(item, indent)

    else:
        text += f"{data}\n"

    return text

def chunk_text(text: str, chunk_size=800, overlap=150):
    chunks = []

    start = 0

    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start += chunk_size - overlap

    return chunks


def generate_embedding(text: str):

    response = client.embeddings.create(
        model=EMBED_MODEL,
        input=text
    )

    return response.data[0].embedding



def save_chunk(chunk: str, source: str, embedding):
    cursor.execute(
        """
        INSERT INTO documents (content, source, embedding)
        VALUES (%s, %s, %s)
        """,
        (chunk, source, embedding)
    )

    conn.commit()


def main():
    for file_path in DOCS_PATH.iterdir():

        if not file_path.is_file():
            continue

        print(f"Processing {file_path.name}")

        text = read_file(file_path)

        if not text:
            continue

        text = clean_text(text)

        chunks = chunk_text(text)

        for chunk in chunks:
            embedding = generate_embedding(chunk)

            save_chunk(
                chunk=chunk,
                source=file_path.name,
                embedding=embedding
            )

    print("Ingestion complete")


if __name__ == "__main__":
    main()