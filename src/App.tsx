// React
import { useState } from "react";
// components
// styles
import 'leaflet/dist/leaflet.css'
import 'leaflet-draw/dist/leaflet.draw.css'
import type { bounds } from "./types";
import AppHeader from "./components/AppHeader";


export default function App() {
  return (
    <div id="app-container">
      <AppHeader />
      
    </div>
  )
}