interface SidebarProps {
  currentChannel: string;
  onChannelSelect: (id: string) => void;
}

export default function Sidebar({ currentChannel, onChannelSelect }: SidebarProps) {
  // Hardcoded channel list for layout layout purposes, we can hook up dynamic GET arrays next
  const channels = [{ id: 'YOUR-REAL-CHANNEL-UUID', name: 'general' }];

  return (
    <div className="w-64 bg-slate-950 p-4 border-r border-slate-800 flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold text-indigo-400 mb-6 flex items-center gap-2">
          <span>🚀</span> Workspace HQ
        </h1>
        
        <div className="mb-4">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Channels</p>
          <div className="space-y-1">
            {channels.map(chan => (
              <div 
                key={chan.id}
                onClick={() => onChannelSelect(chan.id)}
                className={`rounded p-2 text-sm font-medium cursor-pointer transition-colors ${
                  currentChannel === chan.id 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                # {chan.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
