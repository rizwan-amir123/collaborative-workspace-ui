interface TypingIndicatorProps {
  userEmail: string | null;
}

export default function TypingIndicator({ userEmail }: TypingIndicatorProps) {
  if (!userEmail) return null;

  return (
    <div className="flex items-center gap-2 rounded-lg bg-slate-800/40 border border-slate-800/80 p-3 w-fit text-xs text-slate-400 italic mt-2 animate-pulse">
      <span className="font-medium text-indigo-300">{userEmail}</span> is typing
      <span className="flex gap-1 ml-1 items-center">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]"></span>
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]"></span>
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce"></span>
      </span>
    </div>
  );
}
