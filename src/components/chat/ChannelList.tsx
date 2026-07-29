import { Hash, Users, Volume2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Channel {
  id: string;
  name: string;
  type: "text" | "voice";
  unread?: number;
}

interface ChannelCategory {
  name: string;
  channels: Channel[];
}

interface DM {
  id: string;
  name: string;
  avatar?: string;
  status: "online" | "idle" | "offline" | "dnd";
}

const channelCategories: ChannelCategory[] = [
  {
    name: "INFORMATION",
    channels: [
      { id: "welcome", name: "welcome", type: "text" },
      { id: "rules", name: "rules", type: "text" },
      { id: "announcements", name: "announcements", type: "text", unread: 3 },
    ],
  },
  {
    name: "TEXT CHANNELS",
    channels: [
      { id: "general", name: "general", type: "text", unread: 5 },
      { id: "dev-chat", name: "dev-chat", type: "text" },
      { id: "gaming", name: "gaming", type: "text" },
      { id: "ai-tools", name: "ai-tools", type: "text", unread: 12 },
    ],
  },
  {
    name: "VOICE CHANNELS",
    channels: [
      { id: "lounge", name: "Lounge", type: "voice" },
      { id: "gaming", name: "Gaming", type: "voice" },
      { id: "music", name: "Music", type: "voice" },
    ],
  },
];

const dms: DM[] = [
  { id: "1", name: "Alex Chen", status: "online" },
  { id: "2", name: "Sarah Miller", status: "idle" },
  { id: "3", name: "Dev Team", status: "online" },
  { id: "4", name: "Gaming Squad", status: "offline" },
];

function ChannelButton({
  channel,
  isActive,
}: {
  channel: Channel;
  isActive: boolean;
}) {
  const Icon = channel.type === "voice" ? Volume2 : Hash;

  return (
    <button
      className={cn(
        "flex items-center gap-2 px-2 py-1.5 rounded text-sm w-full text-left transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="flex-1 truncate">{channel.name}</span>
      {channel.unread && (
        <span
          className={cn(
            "text-xs px-1.5 rounded-full font-semibold",
            isActive
              ? "bg-primary-foreground/20 text-primary-foreground"
              : "bg-muted text-muted-foreground",
          )}
        >
          {channel.unread}
        </span>
      )}
    </button>
  );
}

function DMButton({ dm, isActive }: { dm: DM; isActive: boolean }) {
  const statusColors = {
    online: "bg-emerald-500",
    idle: "bg-yellow-500",
    dnd: "bg-red-500",
    offline: "bg-gray-400",
  };

  return (
    <button
      className={cn(
        "flex items-center gap-2 px-2 py-1.5 rounded text-sm w-full text-left transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
      )}
    >
      <div className="relative">
        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold">
          {dm.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)}
        </div>
        <div
          className={cn(
            "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background",
            statusColors[dm.status],
          )}
        />
      </div>
      <span className="truncate">{dm.name}</span>
    </button>
  );
}

export function ChannelList() {
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Server Header */}
      <div className="h-12 px-4 flex items-center border-b font-semibold text-sm">
        <Hash className="h-4 w-4 mr-2" />
        DevCollab Server
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-4">
          {channelCategories.map((category) => (
            <div key={category.name}>
              <div className="px-2 mb-1">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {category.name}
                </span>
              </div>
              <div className="space-y-0.5">
                {category.channels.map((channel) => (
                  <ChannelButton
                    key={channel.id}
                    channel={channel}
                    isActive={channel.id === "general"}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* DMs Section */}
          <div>
            <div className="flex items-center justify-between px-2 mb-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Direct Messages
              </span>
              <button className="text-muted-foreground hover:text-accent-foreground">
                <Users className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-0.5">
              {dms.map((dm) => (
                <DMButton key={dm.id} dm={dm} isActive={false} />
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
