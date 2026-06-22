from .llm import get_llm


def writing_agent(state):
    llm = get_llm(0.4)

    analysis = "\n".join(state["analysis_notes"])

    prompt = f"""
    You are a professional technical writer.
    Produce a clean final answer.

    Analysis:
    {analysis}
    """

    response = llm.invoke(prompt)

    state["final_output"] = response.content
    state["next_agent"] = "end"

    return state