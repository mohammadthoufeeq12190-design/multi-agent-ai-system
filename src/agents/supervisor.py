def supervisor(state):
    if not state["research_notes"]:
        state["next_agent"] = "research"
    elif not state["analysis_notes"]:
        state["next_agent"] = "analysis"
    elif not state["final_output"]:
        state["next_agent"] = "writer"
    else:
        state["next_agent"] = "end"

    return state