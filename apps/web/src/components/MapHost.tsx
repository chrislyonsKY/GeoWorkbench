/**
 * ArcGIS Map component using ArcGIS Maps SDK for JavaScript.
 * 
 * This is the primary GIS surface for GeoWorkbench.
 */
import { useEffect, useRef } from "react";
import MapView from "@arcgis/core/views/MapView.js";
import Map from "@arcgis/core/Map.js";
import "@arcgis/core/assets/esri/themes/light/main.css";

export function MapHost() {
  const mapRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<MapView | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // TODO: Load API key from config/env
    // TODO: Add esriConfig.apiKey = config.esriApiKey

    const map = new Map({
      basemap: "topo-vector",
    });

    const view = new MapView({
      container: mapRef.current,
      map: map,
      center: [-98.5795, 39.8283], // Center of US
      zoom: 4,
    });

    viewRef.current = view;

    return () => {
      view?.destroy();
    };
  }, []);

  return (
    <div
      ref={mapRef}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
      }}
    />
  );
}
