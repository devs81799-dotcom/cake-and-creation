import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageCircle, 
  X, 
  Send, 
  Sparkles, 
  Check, 
  ChevronRight,
  Cake,
  ArrowRight
} from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIChatBotProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategoryName?: string | null;
  onClearSelectedCategory?: () => void;
}

export default function AIChatBot({ 
  isOpen, 
  onClose, 
  selectedCategoryName, 
  onClearSelectedCategory 
}: AIChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! 🎂 I'm your Cakes & Creations AI assistant.\n\nI can help you plan your perfect 100% eggless customized cake, cupcakes, or brownies! I will ask you about the category, flavor, weight, and pickup date/time.\n\nThen, I can format everything into a neat list to send directly to Rajshree Bakal on WhatsApp.\n\nWhat kind of celebration dessert are you looking to order today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-fill and start conversation when category is selected
  useEffect(() => {
    if (selectedCategoryName && isOpen) {
      const userMessage = `Hi! I want to order a fresh eggless "${selectedCategoryName}" please.`;
      
      const newMessages = [
        ...messages,
        { role: "user" as const, content: userMessage }
      ];
      setMessages(newMessages);
      setLoading(true);
      
      if (onClearSelectedCategory) {
        onClearSelectedCategory();
      }

      fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      })
      .then(res => res.json())
      .then(data => {
        setMessages([...newMessages, { role: "assistant" as const, content: data.reply }]);
      })
      .catch(error => {
        console.error("AI order initialization error:", error);
        setMessages([
          ...newMessages,
          { role: "assistant", content: "Oops! I encountered an issue initializing the order helper. Please type what flavor and customization you would like." }
        ]);
      })
      .finally(() => {
        setLoading(false);
      });
    }
  }, [selectedCategoryName, isOpen]);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    
    // Append user message
    const updatedMessages = [...messages, { role: "user" as const, content: userMessage }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response from AI assistant");
      }

      const data = await response.json();
      setMessages([...updatedMessages, { role: "assistant" as const, content: data.reply }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([
        ...updatedMessages,
        { 
          role: "assistant", 
          content: "Oops! I hit a snag connecting to our server. Please check your internet connection or click below to directly text Rajshree on WhatsApp!" 
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Generate formatted order summary for WhatsApp
  const handleGenerateSummary = async () => {
    if (messages.length < 2 || isSummarizing) return;
    setIsSummarizing(true);
    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages }),
      });

      if (!response.ok) {
        throw new Error("Failed to summarize order");
      }

      const data = await response.json();
      setSummary(data.summary);
    } catch (error) {
      console.error("Summarization error:", error);
      // Fallback: build a quick manual text summary
      const manualSummary = `🎂 *Cakes & Creations Order Inquiry* 🎂\n----------------------------------------\n*Chatted Details:* Please refer to our chat logs.\n----------------------------------------\nGenerated automatically via Cakes & Creations AI Assistant.`;
      setSummary(manualSummary);
    } finally {
      setIsSummarizing(false);
    }
  };

  // Launch WhatsApp with summary
  const handleSendToWhatsApp = () => {
    if (!summary) return;
    const whatsappUrl = `https://wa.me/919057270695?text=${encodeURIComponent(summary)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-end p-0 sm:p-6 pointer-events-none">
            {/* Dark background backdrop for mobile screens */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-chocolate sm:hidden pointer-events-auto"
            />

            {/* Chat Dialog container */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-full sm:max-w-[420px] h-[100dvh] sm:h-[600px] bg-white sm:rounded-3xl shadow-2xl border-0 sm:border border-blush/60 flex flex-col overflow-hidden pointer-events-auto relative"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-berry to-chocolate p-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-gold/15">
                    <Cake className="w-5.5 h-5.5 text-gold-light" />
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-white text-base leading-tight">
                      Order Assistant
                    </h3>
                    <p className="text-[10px] text-gold-light font-sans font-bold tracking-widest uppercase flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Cakes &amp; Creations AI
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Order Status / Action banner at top */}
              {messages.length >= 3 && !summary && (
                <div className="bg-blush/60 border-b border-blush p-2.5 px-4 flex items-center justify-between text-xs gap-3">
                  <span className="text-chocolate/80 font-medium">Ready to format your cake order?</span>
                  <button
                    onClick={handleGenerateSummary}
                    disabled={isSummarizing}
                    className="bg-berry hover:bg-chocolate text-white px-3 py-1.5 rounded-lg font-bold text-[10px] uppercase tracking-wider transition-all shadow-sm shrink-0 flex items-center gap-1"
                  >
                    {isSummarizing ? (
                      <span>Formatting...</span>
                    ) : (
                      <>
                        <span>Review Order</span>
                        <ChevronRight className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Chat Messages Panel */}
              <div 
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream/30"
              >
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-berry text-white rounded-tr-none shadow-sm shadow-berry/10"
                          : "bg-white text-chocolate border border-blush/60 rounded-tl-none shadow-sm whitespace-pre-line"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                ))}

                {/* AI Loading Bubble */}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-chocolate border border-blush/60 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-berry animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 rounded-full bg-berry animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 rounded-full bg-berry animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                      <span className="text-xs text-chocolate/50 font-sans pl-1">Baking reply...</span>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Summary Overlay (Before sending to WhatsApp) */}
              <AnimatePresence>
                {summary && (
                  <motion.div
                    initial={{ opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: "100%" }}
                    className="absolute inset-0 bg-white z-20 flex flex-col overflow-hidden"
                  >
                    {/* Summary Header */}
                    <div className="bg-chocolate p-4 flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-gold-light animate-pulse" />
                        <h4 className="font-serif font-bold text-sm text-gold-light">
                          Review Your Cake Order
                        </h4>
                      </div>
                      <button
                        onClick={() => setSummary(null)}
                        className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Summary Content */}
                    <div className="flex-1 overflow-y-auto p-5 space-y-4">
                      <p className="text-xs text-chocolate/70 leading-relaxed">
                        Here is the structured details extracted by our AI. Click "Confirm &amp; Send to WhatsApp" to connect directly with Rajshree Bakal to finalize!
                      </p>
                      
                      <div className="bg-cream/50 border border-blush p-4 rounded-xl font-sans text-xs font-semibold tracking-normal text-chocolate whitespace-pre-wrap leading-relaxed shadow-inner max-h-[300px] overflow-y-auto">
                        {summary}
                      </div>

                      <div className="p-3 bg-blush/30 rounded-xl border border-dashed border-berry/20 text-center text-xs text-berry font-medium">
                        🍰 Custom topper and special design requests will be finalized in chat.
                      </div>
                    </div>

                    {/* Summary Actions */}
                    <div className="p-4 border-t border-blush/60 bg-cream/10 space-y-2">
                      <button
                        onClick={handleSendToWhatsApp}
                        className="w-full bg-berry hover:bg-chocolate text-white font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                      >
                        <MessageCircle className="w-4.5 h-4.5 fill-current text-gold-light" />
                        <span>Confirm &amp; Send to WhatsApp</span>
                      </button>
                      
                      <button
                        onClick={() => setSummary(null)}
                        className="w-full text-chocolate/60 hover:text-berry text-xs font-bold py-2 rounded-lg transition-colors text-center"
                      >
                        Back to Chat
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Chat Footer Input */}
              <form 
                onSubmit={handleSend}
                className="p-3 border-t border-blush/60 bg-white flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask for pineapple, chocolate, theme cakes..."
                  disabled={loading}
                  className="flex-1 bg-cream/40 border border-blush/50 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-berry text-chocolate placeholder:text-chocolate/40 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 shrink-0 rounded-xl bg-berry hover:bg-chocolate text-white disabled:bg-cream/80 disabled:text-chocolate/30 flex items-center justify-center shadow-sm hover:shadow transition-all duration-200"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Persistent floating launcher bubble with custom attention alert */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Little alert box to prompt ordering */}
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              onClick={onClose} // Open when clicking the alert box too!
              className="bg-white text-chocolate text-xs border border-blush shadow-lg px-4 py-2.5 rounded-2xl pointer-events-auto cursor-pointer max-w-[190px] text-right font-medium relative animate-bounce"
              style={{ animationDuration: "3s" }}
            >
              <div className="absolute right-4 bottom-[-6px] w-3 h-3 bg-white border-r border-b border-blush rotate-45" />
              <p className="leading-tight text-chocolate/85">
                🎂 Order with <span className="text-berry font-serif font-black">AI Assistant</span>!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl pointer-events-auto transition-all ${
            isOpen 
              ? "bg-chocolate rotate-90" 
              : "bg-berry shadow-berry/20 hover:shadow-berry/40"
          }`}
          title="Consult AI Cake Planner"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-gold-light" />
          ) : (
            <div className="relative">
              <MessageCircle className="w-6 h-6 text-gold-light fill-current" />
              <span className="absolute top-[-5px] right-[-5px] w-3.5 h-3.5 rounded-full bg-gold border border-berry text-[8px] font-bold text-chocolate flex items-center justify-center animate-pulse">
                ✦
              </span>
            </div>
          )}
        </motion.button>
      </div>
    </>
  );
}
