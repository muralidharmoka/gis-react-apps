import { useEffect, useRef } from "react";

import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer";

import "@arcgis/core/assets/esri/themes/light/main.css";

const INCIDENT_SERVICE_URL = "https://311.memphistn.gov/server/rest/services/311/311_Request_Map_PROD/FeatureServer/0";

export default function Memphis311Map() {
  const mapDiv = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapDiv.current) return;

    // Create the Memphis 311 incident layer
    const incidentLayer = new FeatureLayer({
      url: INCIDENT_SERVICE_URL,

      outFields: [
        "INCIDENT_ID",
        "INCIDENT_NUMBER",
        "REQUEST_SUMMARY"
      ],

      popupTemplate: {
        title: "Incident {INCIDENT_NUMBER}",

        content: [
          {
            type: "fields",
            fieldInfos: [
              {
                fieldName: "INCIDENT_ID",
                label: "Incident ID"
              },
              {
                fieldName: "INCIDENT_NUMBER",
                label: "Incident Number"
              },
              {
                fieldName: "REQUEST_SUMMARY",
                label: "Request Summary"
              }
            ]
          }
        ]
      }
    });

    // Create the map
    const map = new Map({
      basemap: "streets-navigation-vector",
      layers: [incidentLayer]
    });

    // Display the map
    const view = new MapView({
      container: mapDiv.current,
      map,
      center: [-89.9711, 35.1495], // Memphis
      zoom: 11
    });

    // Cleanup when the React component is removed
    return () => {
      view.destroy();
    };
  }, []);

  return (
    <div
      ref={mapDiv}
      style={{
        width: "100%",
        height: "600px"
      }}
    />
  );
}