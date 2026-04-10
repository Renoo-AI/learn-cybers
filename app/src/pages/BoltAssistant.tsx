import { useState } from 'react';

export default function BoltAssistant() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bolt', text: "Hi Alex! I'm here to help. Stuck on a challenge or just want to learn something new?" }
  ]);

  const handleSend = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: msg }]);
    setInput('');

    // Simulate Bolt response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: 'bolt',
        text: "I'm still learning! But I'll be able to help you with that soon."
      }]);
    }, 1000);
  };

  return (
    <main className="flex-1 mt-8 px-6 flex flex-col max-w-2xl mx-auto w-full">
      {/* Mascot Section */}
      <div className="relative flex flex-col items-center mt-8 mb-12">
        <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary-container rounded-full flex items-center justify-center shadow-xl relative z-10">
          <span className="material-symbols-outlined text-white text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </div>
        {/* Bolt Mascot Decoration */}
        <div className="absolute -top-4 -right-2 bg-tertiary-container p-2 rounded-full rotate-12 shadow-sm">
          <span className="material-symbols-outlined text-on-tertiary-container">auto_awesome</span>
        </div>
      </div>

      {/* Messages Container */}
      <div className="space-y-6 pb-24">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} max-w-[85%] ${msg.sender === 'user' ? 'ml-auto' : ''}`}>
            <div className={`p-6 rounded-xl relative shadow-sm ${msg.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-surface-container-low text-on-surface rounded-tl-none'}`}>
              <p className="text-lg leading-relaxed font-medium">
                {msg.text}
              </p>
            </div>
            <span className={`mt-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest ${msg.sender === 'user' ? 'mr-1' : 'ml-1'}`}>
              {msg.sender === 'bolt' ? 'Bolt' : 'You'} • Just now
            </span>
          </div>
        ))}

        {messages.length === 1 && (
          <div className="flex flex-wrap gap-3 mt-4">
            <button onClick={() => handleSend("How do flags work?")} className="px-5 py-3 bg-surface-container-lowest hover:bg-surface-container-highest border border-outline-variant/20 rounded-full text-primary font-semibold transition-all active:scale-95 text-sm shadow-sm">
              How do flags work?
            </button>
            <button onClick={() => handleSend("Explain URL parameters")} className="px-5 py-3 bg-surface-container-lowest hover:bg-surface-container-highest border border-outline-variant/20 rounded-full text-primary font-semibold transition-all active:scale-95 text-sm shadow-sm">
              Explain URL parameters
            </button>
            <button onClick={() => handleSend("Give me a hint")} className="px-5 py-3 bg-surface-container-lowest hover:bg-surface-container-highest border border-outline-variant/20 rounded-full text-primary font-semibold transition-all active:scale-95 text-sm shadow-sm">
              Give me a hint
            </button>
          </div>
        )}
      </div>

      {/* Sticky Input Area */}
      <div className="fixed bottom-24 left-0 w-full px-6 flex justify-center z-40">
        <div className="max-w-2xl w-full bg-surface-container-lowest/90 backdrop-blur-xl p-2 rounded-xl shadow-2xl flex items-center gap-2 border border-outline-variant/10">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 font-medium outline-none"
            placeholder="Ask Bolt anything..."
            type="text"
          />
          <button onClick={() => handleSend()} className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white shadow-lg hover:brightness-110 active:translate-y-1 transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
          </button>
        </div>
      </div>
    </main>
  );
}
