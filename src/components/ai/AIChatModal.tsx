import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  Flame, 
  ShieldCheck, 
  Heart, 
  RotateCcw, 
  Copy, 
  Check, 
  MessageSquare,
  Compass,
  ArrowRight
} from 'lucide-react';
import { aiService } from '../../services/aiService';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
  onSelectDestination?: (slug: string) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AIChatModal: React.FC<AIChatModalProps> = ({
  isOpen,
  onClose,
  initialPrompt,
  onSelectDestination
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Namaste & Welcome! I am your **YatraAI Spiritual Companion & Pilgrimage Assistant**.\n\nI can help you with:\n* **Aarti & Darshan timings** for Jyotirlingas, Char Dham, and holy shrines\n* **Senior-citizen accessibility**, wheelchair assistance & Sugam Darshan passes\n* **Dress codes & locker rules** (unstitched dhotis, saree rules, electronics policy)\n* **Custom multi-city pilgrimage circuits** and pure Satvik dining\n\nHow may I guide your sacred journey today?",
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'How do I book Ujjain Mahakal Bhasma Aarti online?',
    'What is the senior citizen queue process at Tirupati Balaji?',
    'Explain the dress code rules for Kashi Vishwanath Garbhagriha.',
    'Best 3-day itinerary for Amritsar Golden Temple and Langar Seva.',
    'Which gates have wheelchair ramps in Somnath and Dwarka?'
  ];

  // Auto-fill and send initial prompt if passed
  useEffect(() => {
    if (isOpen && initialPrompt) {
      handleSend(initialPrompt);
    }
  }, [isOpen, initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      // Build conversation history for context
      const history = messages
        .filter(m => m.id !== 'welcome')
        .map(m => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text
        }));

      const reply = await aiService.askSpiritualAssistant(text, history);

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "I apologize, but I encountered a momentary connection issue. Please check that your network is active and try asking your spiritual question again.",
        timestamp: 'Just now'
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: "Namaste! I am ready for your next devotional query or pilgrimage question.",
        timestamp: 'Just now'
      }
    ]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl h-[92vh] max-h-[720px] bg-[#FDFBF7] rounded-3xl border border-[#E8E2D9] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#E8E2D9] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-serif text-lg font-bold text-[#2D241E]">
                  YatraAI Spiritual Companion
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  Live
                </span>
              </div>
              <p className="text-[11px] text-[#5D544D]">
                Powered by Gemini • Verified Sacred Knowledge
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={clearChat}
              className="p-2 rounded-xl text-[#5D544D] hover:bg-[#FDFBF7] hover:text-[#2D241E] transition-colors"
              title="Reset conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#5D544D] hover:bg-[#FDFBF7] hover:text-[#2D241E] transition-colors"
              title="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 relative group shadow-2xs ${
                  msg.sender === 'user'
                    ? 'bg-[#7C2D12] text-white rounded-br-xs'
                    : 'bg-white text-[#2D241E] border border-[#E8E2D9] rounded-bl-xs'
                }`}
              >
                {/* Header tag */}
                <div className="flex items-center justify-between text-[10px] font-medium opacity-80 pb-1 border-b border-black/10">
                  <span>{msg.sender === 'user' ? 'Devotee' : 'YatraAI Guide'}</span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Message Body */}
                <div className="whitespace-pre-line prose-xs">
                  {msg.text}
                </div>

                {/* Copy Button */}
                {msg.sender === 'assistant' && (
                  <div className="pt-1 flex justify-end">
                    <button
                      onClick={() => handleCopy(msg.text, msg.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-[#FDFBF7] text-[#5D544D] text-[10px] flex items-center gap-1"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white rounded-2xl p-4 border border-[#E8E2D9] rounded-bl-xs flex items-center space-x-2 text-xs text-[#5D544D]">
                <Sparkles className="w-4 h-4 text-[#D97706] animate-spin" />
                <span>Consulting sacred lore and verified temple schedules...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Questions */}
        {messages.length <= 2 && (
          <div className="px-4 py-2 bg-white/70 border-t border-[#E8E2D9] flex items-center space-x-1.5 overflow-x-auto">
            <span className="text-[11px] text-[#9A8F85] shrink-0 font-medium">Try:</span>
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="px-2.5 py-1 rounded-full bg-white border border-[#E8E2D9] text-[11px] text-[#5D544D] hover:bg-[#FDFBF7] hover:border-[#D97706] whitespace-nowrap transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-[#E8E2D9]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            <input
              id="ai-chat-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about dress codes, VIP passes, senior queues, or puja rituals..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#E8E2D9] bg-[#FDFBF7] text-xs sm:text-sm text-[#2D241E] placeholder-[#9A8F85] focus:ring-2 focus:ring-[#D97706] focus:outline-hidden"
            />

            <button
              id="ai-chat-send-btn"
              type="submit"
              disabled={!inputText.trim() || loading}
              className="btn-saffron-primary p-2.5 sm:px-4 sm:py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
          
          <p className="text-[10px] text-center text-[#9A8F85] mt-2">
            Sacred guidance provided with devotion. Temple timings are verified directly from official trust notices.
          </p>
        </div>

      </div>
    </div>
  );
};
