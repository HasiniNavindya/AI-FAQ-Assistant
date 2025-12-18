import { useEffect, useState } from "react";
import { askQuestion, getHistory } from "./services/api";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await askQuestion(input);
      const aiMessage = { role: "assistant", content: res.data.answer };
      setMessages((prev) => [...prev, aiMessage]);
      loadHistory();
    } catch (error) {
      const errorMessage = { role: "assistant", content: "Sorry, something went wrong. Please try again." };
      setMessages((prev) => [...prev, errorMessage]);
    }
    setLoading(false);
  };

  const loadHistory = async () => {
    const res = await getHistory();
    setHistory(res.data);
  };

  const startNewChat = () => {
    setMessages([]);
  };

  const categorizeHistory = (items) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const categories = {
      today: [],
      yesterday: [],
      previousWeek: [],
      older: [],
    };

    items.forEach((item) => {
      const itemDate = new Date(item.createdAt);
      if (itemDate.toDateString() === today.toDateString()) {
        categories.today.push(item);
      } else if (itemDate.toDateString() === yesterday.toDateString()) {
        categories.yesterday.push(item);
      } else if (itemDate > weekAgo) {
        categories.previousWeek.push(item);
      } else {
        categories.older.push(item);
      }
    });

    return categories;
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const categorizedHistory = categorizeHistory(history);

  return (
    <div className="h-screen w-screen flex bg-slate-950 text-white overflow-hidden">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-0'} flex-shrink-0 bg-slate-900 flex flex-col transition-all duration-300 overflow-hidden`}>
        {/* New Chat Button */}
        <div className="p-3">
          <button
            onClick={startNewChat}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="font-medium">New Chat</span>
          </button>
        </div>

        {/* History */}
        <div className="flex-1 overflow-y-auto px-3 pb-3">
          {categorizedHistory.today.length > 0 && (
            <div className="mb-4">
              <p className="text-xs text-slate-500 font-medium px-3 py-2">Today</p>
              {categorizedHistory.today.map((item) => (
                <button
                  key={item._id}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <p className="text-sm text-slate-300 truncate group-hover:text-white">{item.question}</p>
                </button>
              ))}
            </div>
          )}

          {categorizedHistory.yesterday.length > 0 && (
            <div className="mb-4">
              <p className="text-xs text-slate-500 font-medium px-3 py-2">Yesterday</p>
              {categorizedHistory.yesterday.map((item) => (
                <button
                  key={item._id}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <p className="text-sm text-slate-300 truncate group-hover:text-white">{item.question}</p>
                </button>
              ))}
            </div>
          )}

          {categorizedHistory.previousWeek.length > 0 && (
            <div className="mb-4">
              <p className="text-xs text-slate-500 font-medium px-3 py-2">Previous 7 Days</p>
              {categorizedHistory.previousWeek.map((item) => (
                <button
                  key={item._id}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <p className="text-sm text-slate-300 truncate group-hover:text-white">{item.question}</p>
                </button>
              ))}
            </div>
          )}

          {categorizedHistory.older.length > 0 && (
            <div className="mb-4">
              <p className="text-xs text-slate-500 font-medium px-3 py-2">Older</p>
              {categorizedHistory.older.map((item) => (
                <button
                  key={item._id}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <p className="text-sm text-slate-300 truncate group-hover:text-white">{item.question}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User Section */}
        <div className="p-3 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
              <span className="text-sm font-bold">U</span>
            </div>
            <span className="text-sm text-slate-300">User</span>
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex-shrink-0 h-14 border-b border-slate-800 flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-semibold">AI FAQ Assistant</span>
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold mb-2">How can I help you today?</h1>
              <p className="text-slate-500 text-center max-w-md">
                I'm your AI assistant powered by Groq. Ask me anything!
              </p>

              {/* Suggestion Cards */}
              <div className="grid grid-cols-2 gap-3 mt-8 max-w-2xl">
                <button
                  onClick={() => setInput("How can I apply for an internship?")}
                  className="p-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors text-left"
                >
                  <p className="text-sm font-medium mb-1">💼 Career Advice</p>
                  <p className="text-xs text-slate-500">How can I apply for an internship?</p>
                </button>
                <button
                  onClick={() => setInput("Explain machine learning in simple terms")}
                  className="p-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors text-left"
                >
                  <p className="text-sm font-medium mb-1">🤖 Tech Concepts</p>
                  <p className="text-xs text-slate-500">Explain machine learning simply</p>
                </button>
                <button
                  onClick={() => setInput("Give me 5 productivity tips")}
                  className="p-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors text-left"
                >
                  <p className="text-sm font-medium mb-1">⚡ Productivity</p>
                  <p className="text-xs text-slate-500">Give me 5 productivity tips</p>
                </button>
                <button
                  onClick={() => setInput("Write a professional email template")}
                  className="p-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors text-left"
                >
                  <p className="text-sm font-medium mb-1">✉️ Writing Help</p>
                  <p className="text-xs text-slate-500">Write a professional email</p>
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto py-6 px-4">
              {messages.map((msg, index) => (
                <div key={index} className={`mb-6 ${msg.role === 'user' ? 'flex justify-end' : ''}`}>
                  <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                      msg.role === 'user' 
                        ? 'bg-blue-600' 
                        : 'bg-gradient-to-br from-orange-500 to-red-500'
                    }`}>
                      {msg.role === 'user' ? (
                        <span className="text-sm font-bold">U</span>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      )}
                    </div>
                    <div className={`rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-blue-600 rounded-tr-sm'
                        : 'bg-slate-800 rounded-tl-sm'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="mb-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex-shrink-0 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                        <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                        <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="flex-shrink-0 p-4">
          <form onSubmit={handleAsk} className="max-w-3xl mx-auto">
            <div className="relative flex items-center bg-slate-800 rounded-2xl border border-slate-700 focus-within:border-slate-600">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message AI FAQ Assistant..."
                disabled={loading}
                className="flex-1 bg-transparent px-4 py-4 outline-none text-white placeholder-slate-500 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="m-2 p-2 rounded-xl bg-white text-slate-900 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
            <p className="text-center text-xs text-slate-600 mt-2">
              AI FAQ Assistant powered by Groq • Responses may not always be accurate
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
