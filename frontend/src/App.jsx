
import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [task, setTask] = useState("");
  const [activePanel, setActivePanel] = useState("chat");
  const [loading, setLoading] = useState(false);

  const runAgent = () => {
    const currentTask = task.trim();

    if (!currentTask) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { role: "user", content: currentTask },
      { role: "assistant", content: "" },
    ]);

    setTask("");
    setLoading(true);

    // Backend is mapped to localhost:8010
    const eventSource = new EventSource(
      `http://localhost:8010/run-agent-stream?task=${encodeURIComponent(
        currentTask
      )}`
    );

    eventSource.onmessage = (event) => {
      setLoading(false);

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          content: updated[updated.length - 1].content + event.data,
        };
        return updated;
      });
    };

    eventSource.onerror = () => {
      eventSource.close();

      setLoading(false);

      setMessages((prev) => {
        const updated = [...prev];

        if (
          updated.length &&
          updated[updated.length - 1].content === ""
        ) {
          updated[updated.length - 1] = {
            role: "assistant",
            content:
              "❌ Unable to connect to the AI backend. Check Docker and FastAPI.",
          };
        }

        return updated;
      });
    };
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 p-6">
        <h2 className="text-xl font-bold mb-8 text-indigo-400">
          AI Lab
        </h2>

        <div className="space-y-4 text-gray-400">
          <div
            onClick={() => setActivePanel("chat")}
            className="cursor-pointer hover:text-white"
          >
            Chat
          </div>

          <div
            onClick={() => setActivePanel("agents")}
            className="cursor-pointer hover:text-white"
          >
            Agents
          </div>

          <div
            onClick={() => setActivePanel("workflow")}
            className="cursor-pointer hover:text-white"
          >
            Workflow
          </div>

          <div
            onClick={() => setActivePanel("logs")}
            className="cursor-pointer hover:text-white"
          >
            Logs
          </div>
        </div>
      </div>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 border-b border-gray-800 text-3xl font-bold">
          Multi-Agent AI System
        </div>

        {activePanel === "chat" && (
          <>
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`max-w-2xl p-4 rounded-2xl shadow-xl ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 ml-auto"
                      : "bg-gray-800"
                  }`}
                >
                  {msg.content}
                </div>
              ))}

              {loading && (
                <div className="bg-gray-800 p-4 rounded-2xl max-w-2xl animate-pulse">
                  ⏳ AI is thinking...
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-800 flex gap-4">
              <input
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    runAgent();
                  }
                }}
                placeholder="Ask anything..."
                className="flex-1 bg-gray-800 p-3 rounded-xl focus:outline-none"
              />

              <button
                onClick={runAgent}
                className="px-6 py-3 bg-indigo-600 rounded-xl hover:bg-indigo-700 transition"
              >
                Send
              </button>
            </div>
          </>
        )}

        {activePanel === "agents" && (
          <div className="p-10 text-xl">
            Agent Configuration Panel
          </div>
        )}

        {activePanel === "workflow" && (
          <div className="p-10 text-xl">
            Workflow Visualization Panel
          </div>
        )}

        {activePanel === "logs" && (
          <div className="p-10 text-xl">
            System Logs Panel
          </div>
        )}
      </div>
    </div>
  );
}

export default App;