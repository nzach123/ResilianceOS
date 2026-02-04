import React, { useState, useEffect } from "react";
import { AlertTriangle, WifiOff } from "lucide-react";

export const OfflineBanner = () => {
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
    <div className="bg-amber-500 text-black px-4 py-3 text-center font-bold flex items-center justify-center gap-2 animate-in slide-in-from-top-2">
      <WifiOff className="w-5 h-5" />
      <span>OFFLINE MODE: Links may not load</span>
    </div>
  );
};
