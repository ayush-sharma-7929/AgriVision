import uvicorn


def main() -> None:
    uvicorn.run("agrivision.main:app", host="127.0.0.1", port=8000)
