import React from "react";
import { Activity } from "lucide-react";
import { ToolLink } from "./components/ToolCard";
import { Header } from "./components/Header";
import { OfflineBanner } from "./components/OfflineBanner";
import { CategorySection } from "./components/CategorySection";

// --- DATA ---
const TOOLS_DB: ToolLink[] = [
  // Logistics
  { name: "ADS-B Exchange", url: "https://globe.adsbexchange.com/", category: "LOGISTICS", description: "Unfiltered flight data. Identify military/aid air bridges.", warning: "UNFILTERED" },
  { name: "MarineTraffic", url: "https://www.marinetraffic.com/en/ais/home", category: "LOGISTICS", description: "AIS Vessel tracking for port logistics.", warning: "Check for spoofing" },
  { name: "Open Railway Map", url: "https://openrailwaymap.org/index.php", category: "LOGISTICS", description: "Rail infrastructure status and capabilities." },

  // GEOINT
  { name: "Sentinel Browser", url: "https://browser.dataspace.copernicus.eu/", category: "GEOINT", description: "Latest satellite imagery (Optical & SAR).", warning: "Optical useless >20% cloud cover." },
  { name: "Google Earth Pro", url: "https://earth.google.com/", category: "GEOINT", description: "High-res terrain analysis and pre-disaster baselines." },

  // Threat
  { name: "LiveUAMap", url: "https://usa.liveuamap.com/", category: "THREAT", description: "Crowdsourced security incidents map." },
  { name: "S2U Map", url: "https://experience.arcgis.com/experience/ebe374c40c1a4231a06075155b0e8cb9/", category: "THREAT", description: "Situation awareness map (ArcGIS)." },
  { name: "ODIN Guide", url: "https://odin.tradoc.army.mil/WEG", category: "THREAT", description: "Weapon & equipment identification reference." },
  { name: "Broadcastify", url: "https://www.broadcastify.com/listen/", category: "THREAT", description: "Live police/EMS radio scanners." },

  // Infra
  { name: "Downdetector", url: "https://downdetector.com/", category: "INFRA", description: "Telecommunications outage monitoring." },
  { name: "PowerOutage.us", url: "https://poweroutage.us/", category: "INFRA", description: "Grid status and regional blackouts." },
  { name: "ICANN Lookup", url: "https://lookup.icann.org/en", category: "INFRA", description: "Domain registration data for verification." },

  // People
  { name: "WhatsMyName", url: "https://whatsmyname.app/", category: "PEOPLE", description: "Username enumeration for RFL (Restoring Family Links)." },
  { name: "Forebears", url: "https://forebears.io/", category: "PEOPLE", description: "Name distribution & census data." },
  { name: "Maltego", url: "https://app.maltego.com/", category: "PEOPLE", description: "Link analysis and data mining." },

  // Signals
  { name: "WebSDR", url: "http://websdr.org/", category: "SIGNALS", description: "Software Defined Radio receiver network." },
  { name: "HFGCS", url: "https://hfgcs.com", category: "SIGNALS", description: "High Frequency Global Communications System." },
  { name: "SIGID Wiki", url: "https://www.sigidwiki.com/wiki/Signal_Identification_Guide", category: "SIGNALS", description: "Identify unknown radio signal waterfalls." },
  { name: "DeFlock", url: "https://deflock.me/", category: "SIGNALS", description: "ALPR and surveillance camera mapping.", warning: "OPSEC Risk" },
  { name: "YouTube Geofind", url: "https://mattw.io/youtube-geofind/location", category: "SIGNALS", description: "Geolocated video search." },

  // Weather
  { name: "Zoom Earth", url: "https://zoom.earth/", category: "WEATHER", description: "Live weather maps, storm tracking, and near real-time satellite imagery." },
  { name: "WMO Severe Weather", url: "https://severeweather.wmo.int/", category: "WEATHER", description: "Official global warnings and tropical cyclone info." },
];

export const App = () => {
  const [searchQuery, setSearchQuery] = React.useState("");

  // Filter tools based on search query
  const filteredTools = TOOLS_DB.filter(tool => {
    const query = searchQuery.toLowerCase();
    return (
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query)
    );
  });

  const categories = Array.from(new Set(filteredTools.map(t => t.category)));

  return (
    <div className="min-h-screen bg-background text-zinc-100 selection:bg-primary/20 selection:text-primary pb-20">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <OfflineBanner />

      <main className="max-w-7xl mx-auto px-4 pt-8">
        {/* Quick Filter Bar could go here */}

        <div className="mb-12 p-4 rounded-xl bg-surface border border-zinc-800/50 flex items-start gap-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Activity className="w-5 h-5" />
            </div>
            <div>
                <h3 className="text-sm font-semibold text-white mb-1">Operational Note</h3>
                <p className="text-sm text-zinc-400">
                    External tools allocated for deep-dive analysis. Bandwidth heavy.
                    Ensure connection stability before initiating high-res satellite streams.
                </p>
            </div>
        </div>

        <div className="space-y-2">
            {categories.length > 0 ? (
              categories.map(cat => (
                <CategorySection
                    key={cat}
                    title={cat}
                    tools={filteredTools.filter(t => t.category === cat)}
                />
              ))
            ) : (
              <div className="text-center py-20 text-zinc-500">
                <p>No tools found matching "{searchQuery}"</p>
              </div>
            )}
        </div>
      </main>
    </div>
  );
};
