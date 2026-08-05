import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import AppHeader from "./components/AppHeader";
import MainMap from "./components/MainMap";
import SidebarMenu from "./components/SidebarMenu";
import { useState } from "react";
// types
import type { Extent } from "./types";

export default function App() {
  const [bounds, setBounds] = useState<Extent>({
    north: null,
    south: null, 
    east: null,
    west: null,
  })


  return (
    <div id="app-container" className="flex h-screen overflow-hidden">
      <AppHeader />
      <div className="min-h-0 flex-1 flex w-full">
        <MainMap bounds={ bounds }/>
        <SidebarMenu bounds={ bounds } setBounds={ setBounds }/>
      </div>
    </div>
  );
}