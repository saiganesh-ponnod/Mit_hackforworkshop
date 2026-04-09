"use client";

import { History, User, PlusCircle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const mockHistory = [
  { id: 1, title: "React Hooks Basics", date: "2 mins ago" },
  { id: 2, title: "Next.js 15 Routing", date: "1 hour ago" },
  { id: 3, title: "Tailwind v4 Features", date: "Yesterday" },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-sidebar flex flex-col h-screen fixed left-0 top-0 z-40 transition-transform -translate-x-full lg:translate-x-0">
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
            Q
          </div>
          <span className="font-bold text-xl tracking-tight">Quizzy AI</span>
        </div>

        <Link href="/">
          <Button variant="outline" className="w-full justify-start gap-2 mb-6 shadow-sm">
            <PlusCircle className="w-4 h-4" />
            New Session
          </Button>
        </Link>

        <div className="flex-1 overflow-y-auto">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-4">
            <History className="w-4 h-4" />
            <span>History</span>
          </div>
          <div className="space-y-1">
            {mockHistory.map((item) => (
              <button
                key={item.id}
                className="w-full text-left p-2 rounded-md hover:bg-sidebar-accent transition-colors group"
              >
                <div className="text-sm font-medium truncate">{item.title}</div>
                <div className="text-[10px] text-muted-foreground">{item.date}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-6 space-y-4">
          <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
          <div className="flex items-center gap-3 p-2 rounded-lg border bg-card/50 shadow-sm transition-all hover:shadow-md cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate">Alex Johnson</p>
              <p className="text-[10px] text-muted-foreground truncate">alex@quizzy.ai</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
