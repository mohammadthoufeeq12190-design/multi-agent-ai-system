from src.orchestration.graph import build_graph


if __name__ == "__main__":
    user_input = input("Enter your task: ")

    graph = build_graph()

    initial_state = {
        "user_input": user_input,
        "research_notes": [],
        "analysis_notes": [],
        "final_output": None,
        "next_agent": None,
    }

    result = graph.invoke(initial_state)

    print("\n=== FINAL OUTPUT ===\n")
    print(result["final_output"])