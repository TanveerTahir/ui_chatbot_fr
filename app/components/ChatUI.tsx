"use client";

import { useState } from "react";

export default function ChatUI() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("https://beckend-development-chatbot.onrender.com/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setResponse(data.response);
    } catch (err) {
      setResponse("Error: Could not connect to backend.");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient from-sky-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-3xl p-8 border border-gray-200">
        
        <h1 className="text-3xl font-bold text-center mb-6 text-sky-600">
         🤖 Chat-Assistant
        </h1>


        {/* Response Box */}
        {response && (
          <div className="mt-6 bg-silver-50 border border-silver-200 p-4 rounded-xl text-gray-800 whitespace-pre-wrap">
            <strong className="text-red-600">AI Response:</strong>
            <p>{response}</p>
          </div>
        )}

        {/* Input Field */}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="w-full p-4 h-28 border-2 border-sky-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-sky-200 text-gray-700"
        />

        {/* Send Button */}
        <button
          onClick={sendMessage}
          disabled={loading}
          className="w-full mt-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-xl transition duration-200 shadow-lg disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

      </div>
    </div>
  );
}
