import React from "react";
import { ToolCard, ToolLink } from "./ToolCard";

export const CategorySection = ({ title, tools }: { title: string, tools: ToolLink[] }) => {
  return (
    <section className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">
          {title}
        </h2>
        <div className="h-px bg-zinc-800 flex-1" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tools.map(tool => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
};
