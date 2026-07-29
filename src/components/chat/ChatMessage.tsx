import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ChatMessageProps {
  id: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    isOnline?: boolean;
  };
  timestamp: Date;
  isCurrentUser?: boolean;
}

export function ChatMessage({
  content,
  author,
  timestamp,
  isCurrentUser = false,
}: ChatMessageProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return "now";
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    if (days < 7) return `${days}d`;
    return date.toLocaleDateString();
  };

  return (
    <div className={`flex gap-4 ${isCurrentUser ? "flex-row-reverse" : ""}`}>
      <Avatar className="h-9 w-9 shrink-0">
        <AvatarImage src={author.avatar} />
        <AvatarFallback className="text-xs font-semibold bg-primary/20">
          {getInitials(author.name)}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 space-y-1">
        <div className={`flex items-baseline gap-2 ${isCurrentUser ? "flex-row-reverse" : ""}`}>
          <span className="font-medium text-sm">{author.name}</span>
          <span className="text-xs text-muted-foreground">{formatTimestamp(timestamp)}</span>
        </div>
        <div
          className={`text-sm leading-relaxed ${
            isCurrentUser ? "text-right" : ""
          }`}
        >
          <span className="inline-block max-w-2xl">{content}</span>
        </div>
      </div>
    </div>
  );
}
