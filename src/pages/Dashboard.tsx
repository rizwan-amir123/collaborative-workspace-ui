import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSystemSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import ChatFeed from '../components/ChatFeed';
import DocEditor from '../components/DocEditor'; // <-- Import the document editor module

export default function Dashboard() {
  const { token } = useAuth();
  const socket = useSystemSocket();
  const [channelId, setChannelId] = useState('cfcdb69c-23c2-4111-93cf-6dad5ac4d03b');
  
  // PASTE YOUR NEW DOCUMENT UUID RECORD COPIED FROM PRISMA STUDIO HERE:
  const [documentId] = useState('cfcdb69c-13c2-4111-93cf-6dad5ac9d03b');
  
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    if (!socket || !token) return;

    socket.emit('joinChannel', { channelId });

    axios.get(`http://localhost:3000/channels/${channelId}/messages`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setMessages(res.data)).catch(() => {});

    socket.on('newMessage', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      socket.off('newMessage');
    };
  }, [socket, channelId, token]);

  const handleSendMessage = (content: string) => {
    socket?.emit('sendMessage', { channelId, content });
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100">
      <Sidebar currentChannel={channelId} onChannelSelect={setChannelId} />
      
      {/* Dynamic Main Workspace Split Layout Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Side Pane: Chat Channels */}
        <ChatFeed channelId={channelId} messages={messages} onSendMessage={handleSendMessage} />
        
        {/* Right Side Pane: Collaborative Real-Time Documentation Area */}
        <DocEditor documentId={documentId} />
      </div>
    </div>
  );
}
