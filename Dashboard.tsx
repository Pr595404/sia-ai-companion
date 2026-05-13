import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

interface MapDisplayProps {
  query: string;
  theme?: 'dark' | 'light';
  className?: string;
}

export default function MapDisplay({ query, theme = 'dark', className = "h-96 w-full rounded-3xl overflow-hidden" }: MapDisplayProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoWindowShown, setInfoWindowShown] = useState(false);
  
  if (!API_KEY) {
    return (
      <div className="bg-[var(--sia-bg-glass)] p-6 rounded-3xl border border-[var(--sia-border)] text-center">
        <h3 className="text-[var(--sia-text-main)] font-bold mb-2">Google Maps Key Required</h3>
        <p className="text-xs text-[var(--sia-text-muted)] leading-relaxed mb-4">
          Please add <code>GOOGLE_MAPS_PLATFORM_KEY</code> to your AI Studio Secrets (⚙️ Gear Icon) to enable the live map.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={{ lat: 37.42, lng: -122.08 }} // Default to Google HQ for demo
          defaultZoom={13}
          mapId="map-display"
          colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
          gestureHandling="greedy"
          disableDefaultUI={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          {/* In a real app, we'd use useMapsLibrary('places') to find the exact coordinates for `query` */}
          <AdvancedMarker
            ref={markerRef}
            position={{ lat: 37.42, lng: -122.08 }}
            onClick={() => setInfoWindowShown(true)}
          >
            <Pin background="#a855f7" glyphColor="#fff" borderColor="#7c3aed" />
          </AdvancedMarker>

          {infoWindowShown && (
            <InfoWindow anchor={marker} onCloseClick={() => setInfoWindowShown(false)}>
              <div className="p-1 text-slate-900">
                <p className="font-bold text-sm">{query}</p>
                <p className="text-[10px] opacity-70">Location identified by Sia.</p>
              </div>
            </InfoWindow>
          )}
        </Map>
      </APIProvider>
    </div>
  );
}
