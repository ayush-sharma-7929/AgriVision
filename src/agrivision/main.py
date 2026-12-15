from fastapi import FastAPI

app = FastAPI(title="AgriVision")

@app.get("/")
def read_root():
    return {"message": "Welcome to AgriVision!"}

@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
