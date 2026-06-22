from .llm import get_llm


def research_agent(state):
    llm = get_llm(0.3)

    prompt = f"""
    You are a research specialist.
    Provide structured background knowledge.

    Task:
    {state['user_input']}
    """

    response = llm.invoke(prompt)

    state["research_notes"].append(response.content)
    state["next_agent"] = "analysis"

    return state