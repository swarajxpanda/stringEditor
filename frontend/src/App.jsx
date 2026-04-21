import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const sendToBackend = async () => {
    const res = await fetch(
      `http://127.0.0.1:8000/process?text=${input}`
    );
    const data = await res.json();
    setResult(data.processed);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-96">
        <h1 className="text-xl font-bold mb-4">
          String Editor
        </h1>

        <input
          className="w-full p-2 rounded bg-gray-700 mb-3"
          placeholder="Enter text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={sendToBackend}
          className="w-full bg-blue-500 hover:bg-blue-600 p-2 rounded"
        >
          Send to Backend
        </button>

        {result && (
          <p className="mt-4 text-green-400">
            Result: {result}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;