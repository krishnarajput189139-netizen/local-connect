"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { customerConversations } from "@/lib/mock-dashboard-data";
import { cn, initials } from "@/lib/utils";

export default function CustomerMessagesPage() {
  const [activeId, setActiveId] = React.useState<string>(customerConversations[0].id);
  const active = customerConversations.find((c) => c.id === activeId)!;

  return (
    <Card className="grid md:grid-cols-[280px_1fr] h-[calc(100vh-160px)] overflow-hidden">
      <div className="border-r border-border overflow-y-auto">
        {customerConversations.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className={cn(
              "flex w-full items-start gap-3 p-4 text-left border-b border-border hover:bg-muted/50 transition-colors",
              activeId === c.id && "bg-primary-50"
            )}
          >
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarFallback className="text-xs">{initials(c.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium truncate">{c.name}</p>
                <span className="text-[11px] text-muted-foreground shrink-0">{c.time}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate mt-0.5">{c.lastMessage}</p>
            </div>
            {c.unread && <span className="h-2 w-2 rounded-full bg-accent mt-1.5 shrink-0" />}
          </button>
        ))}
      </div>

      <div className="hidden md:flex flex-col">
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="text-xs">{initials(active.name)}</AvatarFallback>
          </Avatar>
          <p className="font-medium text-sm">{active.name}</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="max-w-[70%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm">
            {active.lastMessage}
          </div>
        </div>
        <form className="flex items-center gap-2 p-4 border-t border-border">
          <Input placeholder="Type a message..." className="flex-1" />
          <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </Card>
  );
}
