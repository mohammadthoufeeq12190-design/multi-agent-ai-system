from langchain_ollama import ChatOllama


def get_llm(temperature: float = 0.2):
    return ChatOllama(
       model="phi3:mini",
        temperature=temperature,
        base_url="http://host.docker.internal:11434",
    )