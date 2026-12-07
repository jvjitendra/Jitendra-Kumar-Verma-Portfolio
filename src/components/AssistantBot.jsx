import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { generateEngineeringResponse } from '../data/assistantKnowledgeBase';

export default function AssistantBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm my portfolio assistant. Ask me about my Marvedge internship, DevPilot, Vaani AI, or technical skills.",
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { role: 'user', text: trimmed };
    const replyText = generateEngineeringResponse(trimmed);
    const botMsg = { role: 'assistant', text: replyText };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {isOpen ? (
        <div className="w-[340px] sm:w-[380px] rounded-3xl bg-[#0B3048] border border-[#B9F12F]/40 shadow-2xl overflow-hidden flex flex-col max-h-[500px]">
          {/* Header */}
          <div className="bg-[#1C253D] px-5 py-4 flex items-center justify-between border-b border-[#F2F0E9]/12">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#B9F12F]/20 text-[#B9F12F] flex items-center justify-center">
                <Sparkles size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#F2F0E9]">
                  Portfolio Assistant
                </h4>
                <p className="text-[11px] font-mono text-[#B9F12F]">
                  Verified Knowledge Base
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 rounded-lg text-[#F2F0E9]/65 hover:text-[#F2F0E9] hover:bg-[#0B3048]/60 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0B3048]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#B9F12F] text-[#FFFFFF] font-medium'
                      : 'bg-[#1C253D] text-[#F2F0E9] border border-[#F2F0E9]/10'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-[#1C253D] border-t border-[#F2F0E9]/12 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="flex-1 bg-[#0B3048] border border-[#F2F0E9]/15 rounded-xl px-3.5 py-2 text-xs text-[#F2F0E9] placeholder-[#F2F0E9]/50 focus:outline-none focus:border-[#B9F12F]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-[#B9F12F] text-[#FFFFFF] hover:bg-[#E8493D] transition-colors cursor-pointer"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
          className="w-13 h-13 rounded-2xl bg-[#B9F12F] text-[#FFFFFF] shadow-[0_12px_30px_-6px_rgba(255,90,78,0.55)] hover:bg-[#E8493D] hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
        >
          <MessageSquare size={22} />
        </button>
      )}
    </div>
  );
}
