import React from "react";
import { Activity } from "lucide-react";
import { SearchBar } from "./SearchBar";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header = ({ searchQuery, setSearchQuery }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Activity className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">
              RESILIENCE<span className="text-primary">OS</span>
            </h1>
            <p className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase mt-0.5">
              OSINT Response Platform
            </p>
          </div>
        </div>

        <div className="hidden md:block w-full max-w-sm mx-8">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-medium text-zinc-400">System Online</span>
            </div>
        </div>
      </div>

      {/* Mobile Search - Visible only on small screens */}
      <div className="md:hidden px-4 pb-4 border-t border-white/5 pt-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>
    </header>
  );
};
