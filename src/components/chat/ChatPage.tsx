import { useState, useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { Button } from "@/components/ui/button";
import {
  Settings,
  Star,
  Archive,
  Search,
  Plus,
  ChevronDown,
  Edit3,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  timestamp: Date;
  isCurrentUser?: boolean;
}

const mockMessages: Message[] = [
  {
    id: "1",
    content: "Hey everyone! Welcome to DevCollab! 🎉",
    author: { name: "System" },
    timestamp: new Date(Date.now() - 3600000 * 24),
  },
  {
    id: "2",
    content: "Thanks! Anyone working on cool projects?",
    author: { name: "Alex" },
    timestamp: new Date(Date.now() - 3600000 * 2),
  },
  {
    id: "3",
    content: "Building an AI code completion tool. Challenging but fun!",
    author: { name: "Sarah" },
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: "4",
    content: "That sounds awesome! Would love to try it.",
    author: { name: "Dev Team" },
    timestamp: new Date(Date.now() - 1800000),
  },
  {
    id: "5",
    content: "This interface is looking great! Love the minimal aesthetic.",
    author: { name: "GameDev" },
    timestamp: new Date(Date.now() - 300000),
  },
];

const conversations = [
  { id: "1", name: "General Team", unread: 5, lastMsg: "Building AI tools..." },
  { id: "2", name: "Parneet", unread: 0, lastMsg: "Sounds good!" },
  { id: "3", name: "Harshimran", unread: 2, lastMsg: "Let me know..." },
  { id: "4", name: "Pooja", unread: 0, lastMsg: "Meeting tomorrow" },
];

export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [selectedChat, setSelectedChat] = useState("1");
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      author: { name: "You" },
      timestamp: new Date(),
      isCurrentUser: true,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex h-full bg-background">
      {/* Conversations Sidebar - Minimal */}
      <div className="w-72 border-r bg-card flex flex-col">
        {/* Header - Fixed */}
        <div className="px-4 py-3 border-b shrink-0">
          <div className="flex items-center justify-between mb-3">
            <h1 className="font-semibold text-lg">Messages</h1>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Edit3 className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              className="w-full h-9 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>

        {/* Scrollable List - Takes remaining space */}
        <ScrollArea className="flex-1">
          <div className="p-3">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground mb-3 font-medium text-sm hover:opacity-90 transition-opacity">
              <Plus className="h-4 w-4" />
              <span>New Conversation</span>
            </button>

            <div className="space-y-0.5">
              {conversations.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-colors ${
                    selectedChat === chat.id
                      ? "bg-accent"
                      : "hover:bg-accent/50"
                  }`}
                >
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold">
                      {chat.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    {chat.unread > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm truncate">
                        {chat.name}
                      </span>
                      <span className="text-xs text-muted-foreground">2m</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {chat.lastMsg}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </ScrollArea>

        {/* Bottom Actions - Fixed at bottom */}
        <div className="p-1 border-t bg-card shrink-0">
          <div className="flex items-center justify-around">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors">
              <Star className="h-4 w-4" />
              <span className="text-xs font-medium">Starred</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors">
              <Archive className="h-4 w-4" />
              <span className="text-xs font-medium">Archived</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-accent transition-colors">
              <Settings className="h-4 w-4" />
              <span className="text-xs font-medium">Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area - Clean & Centered */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Minimal Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b bg-card/50 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold">
              GT
            </div>
            <div>
              <h2 className="font-semibold">General Team</h2>
              <p className="text-xs text-muted-foreground">
                5 members · 3 online
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages - More Spacing, Cleaner */}
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="max-w-3xl space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} {...message} />
            ))}
          </div>
        </ScrollArea>

        {/* Input - Floating Style */}
        <div className="p-6">
          <div className="max-w-3xl">
            <ChatInput
              onSend={handleSendMessage}
              placeholder="Write a message..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
