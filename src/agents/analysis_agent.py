from .llm import get_llm


def analysis_agent(state):
    llm = get_llm(0.2)

    research = "\n".join(state["research_notes"])

    prompt = f"""
    You are a senior analyst.
    Analyze the research and extract insights.

    Research:
    {research}
    """

    response = llm.invoke(prompt)

    state["analysis_notes"].append(response.content)
    state["next_agent"] = "writer"

    return state