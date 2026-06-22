export default function WorkflowGraph() {
  const stages = [
    "User Input",
    "Supervisor",
    "Research Agent",
    "Analysis Agent",
    "Writing Agent",
    "Final Output"
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full p-10">
      {stages.map((stage, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className="bg-indigo-600 px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition transform">
            {stage}
          </div>

          {index !== stages.length - 1 && (
            <div className="w-1 h-10 bg-gradient-to-b from-indigo-500 to-cyan-400 my-2"></div>
          )}
        </div>
      ))}
    </div>
  );
}