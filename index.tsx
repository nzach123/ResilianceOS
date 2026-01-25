import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

// --- TYPES ---

interface ToolLink {
  name: string;
  url: string;
  category: "LOGISTICS" | "GEOINT" | "THREAT" | "INFRA" | "PEOPLE" | "SIGNALS" | "WEATHER";
  description: string;
  warning?: string; 
}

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

// --- STYLES ---

const styles = {
  card: {
    backgroundColor: "var(--bg-surface)",
    border: "1px solid var(--bg-surface-raised)",
    borderRadius: "var(--radius)",
    padding: "var(--space-md)",
    textDecoration: "none", 
    color: "inherit", 
    display: "flex", 
    flexDirection: "column" as const,
    height: "100%", // Ensures full height in grid cell
  },
  header: {
    padding: "var(--space-md)", 
    borderBottom: "1px solid var(--bg-surface-raised)", 
    background: "var(--bg-surface)"
  },
  categoryHeader: {
    borderBottom: "1px solid var(--bg-surface-raised)", 
    paddingBottom: "4px",
    marginTop: "var(--space-lg)",
    color: "var(--color-accent)"
  },
  grid: {
    display: "grid", 
    // Responsive grid: Cards are minimum 300px, but will shrink to 100% on smaller screens to avoid horizontal scroll
    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", 
    gap: "var(--space-md)"
  }
};

// --- COMPONENTS ---

const OfflineBanner = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleStatusChange = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div role="alert" style={{ backgroundColor: "var(--color-warning)", color: "#000", padding: "12px", textAlign: "center", fontWeight: "bold" }}>
      ⚠ OFFLINE MODE: Links may not load
    </div>
  );
};

export const App = () => {
  const categories = Array.from(new Set(TOOLS_DB.map(t => t.category)));

  return (
    <>
      <header style={styles.header}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{ marginBottom: "var(--space-xs)" }}>RESILIENCE<span style={{ color: "var(--color-accent)" }}>OS</span></h1>
          <h2 style={{ fontSize: "1rem", color: "var(--text-med)", fontWeight: 400, margin: 0 }}>OSINT Toolbox</h2>
        </div>
      </header>

      <OfflineBanner />

      <main>
        <div style={{ marginBottom: "var(--space-lg)", padding: "var(--space-md)", background: "var(--bg-surface-raised)", borderRadius: "var(--radius)" }}>
          <strong>Note:</strong> External tools for deep-dive analysis. Bandwidth heavy.
        </div>

        {categories.map(cat => (
          <section key={cat}>
            <h3 style={styles.categoryHeader}>{cat}</h3>
            <div style={styles.grid}>
              {TOOLS_DB.filter(t => t.category === cat).map(tool => (
                <a 
                  key={tool.name} 
                  href={tool.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="card-interactive"
                  style={styles.card}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                    <strong style={{ color: "var(--color-info)", fontSize: "1.1rem" }}>{tool.name} ↗</strong>
                    {tool.warning && (
                      <span style={{ 
                        color: "var(--color-warning)", 
                        fontSize: "0.7rem", 
                        border: "1px solid var(--color-warning)", 
                        padding: "2px 6px", 
                        borderRadius: "4px",
                        whiteSpace: "nowrap",
                        marginLeft: "8px",
                        fontWeight: "bold"
                      }}>
                        CAUTION
                      </span>
                    )}
                  </div>
                  <p style={{ margin: "0 0 8px 0", fontSize: "0.95rem", color: "var(--text-med)", flex: 1 }}>{tool.description}</p>
                  {tool.warning && <small style={{ color: "var(--color-warning)", display: "block", fontSize: "0.85rem" }}>⚠ {tool.warning}</small>}
                </a>
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);