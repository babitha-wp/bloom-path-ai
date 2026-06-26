// app/chat/page.js
"use client";

import { useState, useEffect, useRef } from "react";

const suggestedPrompts = [
  "How can I help my child improve focus? ⏱️",
  "What speech exercises develop communication? 🗣️",
  "How do I use the learning assessment? 📋",
  "What physical stretches are safe for kids? 🧘",
  "Tell me about AWS cloud architecture. ☁️"
];

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I am your BloomPath AI Learning Assistant. How can I help you today? You can ask me questions about learning strategies, communication development, or exercise routines.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of conversation
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend) => {
    const currentText = textToSend || input;
    if (!currentText.trim()) return;

    // Add user message
    const userMsg = {
      sender: "user",
      text: currentText,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMsg]);
    
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentText })
      });

      const data = await response.json();
      if (response.ok && data.reply) {
        setMessages(prev => [
          ...prev,
          {
            sender: "ai",
            text: data.reply,
            timestamp: new Date().toISOString()
          }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            sender: "ai",
            text: "Oops, I encountered a temporary connection issue. Please try resending your message! 🔌",
            timestamp: new Date().toISOString()
          }
        ]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: "I couldn't reach the support server. Please make sure the Next.js backend is running. 🔌",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex-grow flex flex-col h-[calc(100vh-8rem)] animate-fade-in">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">AI Assistant Chatroom</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Receive friendly guidelines on study block routines, visual shapes practice, and safe stretches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-grow min-h-0">
        
        {/* Left Column: Tips and prompts */}
        <div className="lg:col-span-1 flex flex-col space-y-4">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 p-5 rounded-2xl shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              💡 Suggested Questions
            </h3>
            <div className="flex flex-col gap-2">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="text-left text-xs p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-900/30 hover:border-indigo-400 text-slate-650 dark:text-slate-350 hover:text-indigo-650 dark:hover:text-indigo-400 transition-all font-medium cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-orange-50/70 dark:bg-amber-950/20 border border-orange-200/60 dark:border-amber-900/40 p-4 rounded-xl text-xs text-orange-700 dark:text-orange-400 leading-relaxed">
            🌿 <strong>Note:</strong> Advice given is educational, focusing on home-based learning adaptations. Please seek professional advice for diagnostics.
          </div>
        </div>

        {/* Right Column: Chat Window */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl shadow-md flex flex-col overflow-hidden min-h-0">
          
          {/* Active chat header */}
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-150 dark:border-slate-750 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl text-white shadow-sm">
              🤖
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">BloomPath Educational Bot</h2>
              <span className="text-[10px] text-emerald-500 font-semibold flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" />
                Online & Ready
              </span>
            </div>
          </div>

          {/* Messages window area */}
          <div className="flex-grow p-6 overflow-y-auto space-y-4 min-h-0 scrollbar-thin">
            {messages.map((msg, idx) => {
              const isAi = msg.sender === "ai";
              return (
                <div
                  key={idx}
                  className={`flex ${isAi ? "justify-start" : "justify-end"} animate-fade-in`}
                >
                  <div className={`flex items-start space-x-2.5 max-w-[85%] ${isAi ? "" : "flex-row-reverse space-x-reverse"}`}>
                    
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-sm ${
                      isAi
                        ? "bg-slate-100 dark:bg-slate-900 text-slate-650"
                        : "bg-indigo-600 text-white"
                    }`}>
                      {isAi ? "🤖" : "👤"}
                    </div>

                    {/* Bubble body */}
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      isAi
                        ? "bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-800 text-slate-750 dark:text-slate-300 rounded-tl-none"
                        : "bg-indigo-600 text-white rounded-tr-none"
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      <span className={`block text-[9px] mt-1.5 text-right ${
                        isAi ? "text-slate-400 dark:text-slate-500" : "text-indigo-200"
                      }`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}

            {/* Bouncing Loader */}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-800 px-4 py-3.5 rounded-2xl rounded-tl-none">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200" />
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Messages typing input */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-150 dark:border-slate-750">
            <div className="flex items-center space-x-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask me a question (e.g. 'How do I improve concentration?')..."
                className="flex-grow bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl px-4 py-2.5 text-sm resize-none h-11 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!input.trim() || loading}
                className="h-11 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center cursor-pointer"
              >
                Send 🚀
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
