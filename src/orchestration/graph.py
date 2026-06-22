from langgraph.graph import StateGraph, END

from ..state import AgentState
from ..agents.supervisor import supervisor
from ..agents.research_agent import research_agent
from ..agents.analysis_agent import analysis_agent
from ..agents.writing_agent import writing_agent


def build_graph():
    builder = StateGraph(AgentState)

    builder.add_node("supervisor", supervisor)
    builder.add_node("research", research_agent)
    builder.add_node("analysis", analysis_agent)
    builder.add_node("writer", writing_agent)

    builder.set_entry_point("supervisor")

    builder.add_conditional_edges(
        "supervisor",
        lambda state: state["next_agent"],
        {
            "research": "research",
            "analysis": "analysis",
            "writer": "writer",
            "end": END,
        },
    )

    builder.add_edge("research", "supervisor")
    builder.add_edge("analysis", "supervisor")
    builder.add_edge("writer", "supervisor")

    return builder.compile()