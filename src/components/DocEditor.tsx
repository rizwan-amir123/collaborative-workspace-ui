import { useState, useEffect, useRef } from 'react';
import { useSystemSocket } from '../context/SocketContext';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface DocEditorProps {
  documentId: string;
}

export default function DocEditor({ documentId }: DocEditorProps) {
  const socket = useSystemSocket();
  const { token } = useAuth();
  const [content, setContent] = useState('');
  const [savingStatus, setSavingStatus] = useState('Synced');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 1. Initial State Fetching & WebSocket Room Joining
  useEffect(() => {
    if (!socket || !token) return;

    // Pull down the full original document layout from Postgres
    axios.get(`http://localhost:3000/documents/${documentId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      if (res.data) setContent(res.data.content || '');
    })
    .catch(err => console.error('Failed to load document:', err));

    // Command the NestJS gateway to isolate our socket connection inside this specific document channel
    socket.emit('joinDocument', { docId: documentId });

    // Listen for incoming live patch streams from other collaborative peers
    socket.on('documentUpdated', (data: { patch: any; userId: string }) => {
      setSavingStatus('Updating...');
      // In a production engine, you would use a library like Automerge or Yjs here to merge operational diffs.
      // For our foundational architecture, we sync the operational string value safely.
      if (data.patch && typeof data.patch.text === 'string') {
        setContent(data.patch.text);
      }
      setSavingStatus('Synced');
    });

    return () => {
      socket.off('documentUpdated');
    };
  }, [socket, documentId, token]);

  // 2. Handle Document Key Changes (Throttling Updates)
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const updatedText = e.target.value;
    setContent(updatedText);
    setSavingStatus('Typing...');

    if (!socket) return;

    // Instantly emit a lightweight synchronization patch to our collaborative peers
    socket.emit('syncDocument', {
      docId: documentId,
      patch: { text: updatedText },
      fullContent: updatedText // This allows NestJS to safely commit auto-saves in the background
    });

    // Visual feedback processing: clear past save timeouts and set a clean confirmation banner
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setSavingStatus('Synced');
    }, 1000);
  };

  return (
    <div className="flex flex-1 flex-col bg-slate-900 border-l border-slate-800 p-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">
            <span>📄</span> Collaborative Wiki Notepad
          </h2>
          <p className="text-xs text-slate-400">ID: {documentId.substring(0, 8)}...</p>
        </div>
        <span className={`text-xs px-3 py-1 rounded-full font-semibold transition-colors ${
          savingStatus === 'Synced' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
          savingStatus === 'Typing' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
          'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
        }`}>
          ● {savingStatus}
        </span>
      </div>

      <textarea
        value={content}
        onChange={handleTextChange}
        placeholder="Start writing notes collaboratively with your team here... Changes sync instantly down to the server pool."
        className="flex-1 w-full bg-slate-950/60 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 font-mono outline-none focus:border-indigo-500 transition-colors resize-none leading-relaxed shadow-inner"
      />
    </div>
  );
}
