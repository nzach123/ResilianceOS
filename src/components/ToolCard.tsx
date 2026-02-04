import React from "react";
import { ExternalLink, AlertTriangle, Satellite, Anchor, Train, Activity, Shield, Radio, CloudRain, Globe, Map as MapIcon, Database, Video } from "lucide-react";
import { clsx } from "clsx";

export interface ToolLink {
  name: string;
  url: string;
  category: "LOGISTICS" | "GEOINT" | "THREAT" | "INFRA" | "PEOPLE" | "SIGNALS" | "WEATHER";
  description: string;
  warning?: string;
}

const getIcon = (name: string, category: string) => {
  // Simple heuristic for icons
  if (category === "WEATHER") return CloudRain;
  if (category === "GEOINT") return Satellite;
  if (category === "SIGNALS") return Radio;
  if (name.includes("Marine")) return Anchor;
  if (name.includes("Rail")) return Train;
  if (name.includes("Video") || name.includes("YouTube")) return Video;
  if (name.includes("Map")) return MapIcon;
  return Globe;
};

export const ToolCard = ({ tool }: { tool: ToolLink }) => {
  const Icon = getIcon(tool.name, tool.category);

  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "group flex flex-col p-4 h-full",
        "bg-surface/50 border border-white/5 hover:border-white/10 rounded-xl",
        "backdrop-blur-sm transition-all duration-200",
        "hover:bg-surface-highlight hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5"
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 bg-zinc-800/50 rounded-lg group-hover:bg-primary/10 transition-colors">
          <Icon className="w-5 h-5 text-zinc-400 group-hover:text-primary transition-colors" />
        </div>
        <div className="flex items-center gap-2">
           {tool.warning && (
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-semibold text-amber-500 tracking-wide uppercase">
              <AlertTriangle className="w-3 h-3" />
              <span>Caution</span>
            </div>
          )}
          <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-zinc-200 transition-colors opacity-0 group-hover:opacity-100" />
        </div>
      </div>

      <div className="mt-auto">
        <h3 className="text-base font-semibold text-zinc-200 group-hover:text-white transition-colors mb-1">
          {tool.name}
        </h3>
        <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">
          {tool.description}
        </p>
      </div>

      {tool.warning && (
        <div className="mt-3 pt-3 border-t border-white/5">
          <p className="text-xs text-amber-500/80 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            {tool.warning}
          </p>
        </div>
      )}
    </a>
  );
};
