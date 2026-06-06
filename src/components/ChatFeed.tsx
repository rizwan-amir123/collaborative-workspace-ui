import { useState, useEffect } from 'react';
import { useSystemSocket } from '../context/SocketContext';
import TypingIndicator from './TypingIndicator'; // <-- Import the new indicator

interface ChatFeedProps {
  channelId: string;
  messages: any[];
  onSendMessage: (content: string) => void;
}

export default function ChatFeed({ channelId, messages, onSendMessage }: ChatFeedProps) {
  const socket = useSystemSocket();
  const [typedMessage, setTypedMessage] = useState('');
  const [typingUser, setTypingUser] = useState<string | null>(null);

  useEffect(() => {
    if (!socket) return;

    // Listen for transient typing events traveling through Redis
    socket.on('userTyping', (data: { email: string; isTyping: boolean }) => {
      setTypingUser(data.isTyping ? data.email : null);
    });

    return () => {
      socket.off('userTyping');
    };
  }, [socket, channelId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;
    onSendMessage(typedMessage);
    setTypedMessage('');
    socket?.emit('typing', { channelId, isTyping: false });
  };

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTypedMessage(e.target.value);
    socket?.emit('typing', { channelId, isTyping: e.target.value.length > 0 });
  };

  return (
    <div className="flex flex-1 flex-col justify-between bg-slate-900 p-6">
      {/* Message List Stream */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
        {messages.map((msg, idx) => (
          <div key={msg.id || idx} className="rounded bg-slate-800/60 p-3 border border-slate-800">
            <p className="text-xs text-indigo-300 font-semibold mb-1">{msg.user?.name || msg.user?.email}</p>
            <p className="text-sm text-slate-200">{msg.content}</p>
          </div>
        ))}
        
        {/* Render the clean pulsing dot feed component here! */}
        <TypingIndicator userEmail={typingUser} />
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input 
          type="text" 
          value={typedMessage} 
          onChange={handleTyping} 
          placeholder="Type your message here..." 
          className="flex-1 rounded-lg bg-slate-800 border border-slate-700 p-3 text-sm text-white outline-none focus:border-indigo-500 transition-colors"
        />
        <button type="submit" className="rounded-lg bg-indigo-600 px-6 font-semibold text-white hover:bg-indigo-500 transition-colors">Send</button>
      </form>
    </div>
  );
}
