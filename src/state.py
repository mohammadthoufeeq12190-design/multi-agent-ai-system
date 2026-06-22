from typing import TypedDict, List, Optional


class AgentState(TypedDict):
    user_input: str
    research_notes: List[str]
    analysis_notes: List[str]
    final_output: Optional[str]
    next_agent: Optional[str]