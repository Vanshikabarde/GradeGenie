import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TypingIndicator = () => (
  <div className="flex items-center gap-1.5 px-1 py-2">
    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-2 h-2 bg-cyan-400 rounded-full" />
    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-2 h-2 bg-cyan-400 rounded-full" />
    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-2 h-2 bg-cyan-400 rounded-full" />
  </div>
);

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: "Hello! I'm GradeGenie, your academic intelligence assistant. 👋\n\nI've analyzed your latest data. I can help you identify at-risk students, discover hidden attendance correlations, or predict upcoming exam outcomes. What's on your mind today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const suggestedPrompts = [
    "Who is at highest risk of failing this semester?",
    "Show me attendance trends for CS Department",
    "What impact do morning lectures have?"
  ];

  const handleSend = async (text) => {
    const query = text || input;
    if (!query.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { id: crypto.randomUUID(), type: 'user', text: query }]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('https://gradegenie-backend-xq5h.onrender.com/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: query })
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        type: 'ai',
        text: data.data.response
      }]);
    } catch (error) {
      console.error('Error fetching chat response:', error);
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        type: 'ai',
        text: "I'm sorry, I'm having trouble connecting to the AI service right now. Please ensure the backend is running."
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto pb-4">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-cyan-400" />
            Chat with GradeGenie
          </h1>
          <p className="text-slate-400 mt-1">Your personal AI data scientist.</p>
        </div>
      </header>

      {/* Suggested Prompts */}
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {suggestedPrompts.map((prompt, idx) => (
          <button 
            key={idx}
            onClick={() => handleSend(prompt)}
            className="whitespace-nowrap px-5 py-2.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-300 hover:bg-cyan-500/20 transition-all text-sm font-medium shadow-sm"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-card overflow-hidden flex flex-col rounded-2xl border border-white/5">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {messages.map((msg) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={msg.id} 
                className={`flex gap-4 max-w-[85%] ${msg.type === 'user' ? 'ml-auto justify-end' : 'mr-auto justify-start'}`}
              >
                {msg.type === 'ai' && (
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-cyan-500/30 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                    <Bot className="w-5 h-5 text-cyan-400" />
                  </div>
                )}
                
                <div className={`p-5 text-[15px] leading-relaxed shadow-sm ${
                  msg.type === 'user' 
                    ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm' 
                    : 'bg-slate-800/80 border border-slate-700/50 text-slate-200 rounded-2xl rounded-tl-sm whitespace-pre-wrap'
                }`}>
                  {/* Simple markdown bold parsing for AI messages */}
                  {msg.type === 'ai' 
                    ? msg.text.split('**').map((chunk, i) => i % 2 === 1 ? <strong key={i} className="text-white">{chunk}</strong> : chunk)
                    : msg.text
                  }
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div 
                layout
                key="typing-indicator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className="flex gap-4 max-w-[80%] mr-auto justify-start"
              >
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-cyan-500/30 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center justify-center">
                  <TypingIndicator />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-slate-900/80 border-t border-slate-800 backdrop-blur-md">
          <div className="relative max-w-4xl mx-auto flex items-end gap-2">
            <div className="relative flex-1 bg-slate-800 border border-slate-700 rounded-2xl shadow-inner focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/50 transition-all">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask about academic trends, specific students, or predictions..."
                className="w-full bg-transparent py-4 pl-6 pr-4 text-white placeholder-slate-500 focus:outline-none resize-none max-h-32 min-h-[56px]"
                rows={1}
              />
            </div>
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className={`shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                input.trim() && !isTyping 
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="text-center mt-2 text-xs text-slate-500">
            GradeGenie AI can make mistakes. Consider verifying important intelligence.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
