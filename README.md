# Asistente de Soporte Documental con n8n, FastAPI, PostgreSQL y OpenAI

## Descripción

Este proyecto implementa un asistente automatizado de soporte capaz de responder preguntas utilizando documentación técnica proporcionada.

Incluye una interfaz web desde la cual el usuario puede escribir consultas de soporte. Estas consultas son enviadas a un Webhook de n8n, que se comunica con una API en Python desarrollada con FastAPI.

La solución utiliza una arquitectura tipo RAG, donde los documentos son procesados, divididos en fragmentos, convertidos en embeddings y almacenados en PostgreSQL usando pgvector. Cuando el usuario realiza una pregunta, el sistema recupera los fragmentos más relevantes de la documentación y genera una respuesta usando OpenAI únicamente a partir del contexto recuperado.


## Tecnologías utilizadas

* n8n
* Python
* FastAPI
* PostgreSQL
* pgvector
* OpenAI API
* Docker Compose

## Arquitectura general

```text
Usuario
  ↓
Interfaz web
  ↓
Webhook n8n
  ↓
HTTP Request hacia API Python
  ↓
FastAPI
  ↓
Búsqueda semántica en PostgreSQL + pgvector
  ↓
OpenAI API
  ↓
Respuesta mostrada en la interfaz
```

## Ejecutar la interfaz web

La interfaz web fue desarrollada con Next.js, React y TypeScript.

Desde la raíz del proyecto, ingresar a la carpeta de la interfaz, instalar dependencias y ejecutar el servidor de desarrollo:

```bash
cd interface
npm install
npm run dev
```

La interfaz estará disponible en:

```text
http://localhost:3000
```

Desde esta interfaz se puede escribir una pregunta de soporte y enviarla al Webhook de n8n para obtener una respuesta del asistente.

![Interfaz del asistente](assets/interface.png)

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`.


## Base de datos

El proyecto utiliza PostgreSQL con la extensión pgvector para almacenar embeddings.

El archivo `database/init.sql` contiene la estructura requerida:

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS documents (
    id SERIAL PRIMARY KEY,
    content TEXT,
    source TEXT,
    embedding VECTOR(1536)
);
```

## Instalación

Desde la raíz del proyecto, crear y activar un entorno virtual:

```bash
python -m venv .venv
source .venv/bin/activate
```

Instalar dependencias:

```bash
pip install -r requirements.txt
```

## Levantar servicios con Docker Compose

Desde la carpeta `n8n-compose`:

```bash
cd n8n-compose
docker compose up -d
```

Esto levanta los servicios necesarios, incluyendo n8n y PostgreSQL.

## Ejecutar la ingesta de documentos

Desde la raíz del proyecto:

```bash
python app/ingest.py
```

Este proceso:

* Lee los archivos dentro de `docs/`
* Limpia y normaliza el texto
* Divide el contenido en fragmentos
* Genera embeddings con OpenAI
* Guarda los fragmentos y embeddings en PostgreSQL

## Ejecutar la API

Desde la raíz del proyecto:

```bash
uvicorn app.api:app --reload --host 0.0.0.0 --port 8000
```

La API quedará disponible en:

```text
http://localhost:8000
```

## Probar la API directamente

Ejemplo:

```bash
curl -X POST "http://localhost:8000/ask" \
  -H "Content-Type: application/json" \
  -d '{"question": "Por qué no se guardan los cambios de un material?"}'
```

Respuesta esperada:

```json
{
  "question": "Por qué no se guardan los cambios de un material?",
  "answer": "..."
}
```

## Workflow de n8n

El workflow exportado se encuentra en:

```text
n8n-compose/workflows/asistente_soporte_documental.json
```

El flujo implementado es:

```text
Recibir Pregunta
  ↓
Consultar API Python
  ↓
Responder al Usuario
```

### Descripción del flujo

1. El nodo Webhook recibe una pregunta mediante HTTP POST.
2. El nodo HTTP Request envía la pregunta a la API en Python.
3. La API busca información relevante en PostgreSQL.
4. La API genera una respuesta usando OpenAI con el contexto recuperado.
5. n8n devuelve la respuesta final al usuario.

## Importar el workflow en n8n

1. Abrir n8n en:

```text
http://localhost:5678
```

2. Importar el archivo:

```text
n8n-compose/workflows/asistente_soporte_documental.json
```


## Probar el Webhook de n8n

Con el workflow publicado, usar:

```bash
curl -X POST "http://localhost:5678/webhook/soporte-documental" \
  -H "Content-Type: application/json" \
  -d '{"question": "Por qué no se guardan los cambios de un material?"}'
```

La respuesta será el texto generado por el asistente.

## Manejo de preguntas sin respuesta

El prompt indica al modelo que debe responder únicamente usando el contexto documental recuperado.

Si la información no existe en la documentación, el asistente responde indicando que no encontró información suficiente en la documentación.

## Consideraciones técnicas

* El modelo de embeddings se configura mediante la variable de entorno `EMBED_MODEL`.
* Los embeddings se generan con `text-embedding-3-small`.
* El modelo de lenguaje para generar respuestas se configura mediante la variable de entorno `LLM_MODEL`.
* Las respuestas se generan con `gpt-4.1-mini`.
* La búsqueda semántica se realiza en PostgreSQL mediante pgvector.
* La API en Python expone el endpoint `/ask` para recibir preguntas y devolver respuestas.

## Comandos útiles

Detener los servicios Docker:

```bash
cd n8n-compose
docker compose stop
```

Vaciar la tabla de documentos antes de reingestar:

```bash
docker exec -it support_postgres psql -U postgres -d support_assistant
```

Dentro de PostgreSQL:

```sql
TRUNCATE TABLE documents RESTART IDENTITY;
```

## Autor

Prueba técnica desarrollada por Krishna Román.
