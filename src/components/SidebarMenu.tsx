import type { Dispatch, SetStateAction } from "react"
import type { Extent } from "../types";

interface SidebarMenuProps {
  bounds: Extent,
  setBounds: Dispatch<SetStateAction<Extent>>,
}

export default function SidebarMenu({bounds, setBounds}: SidebarMenuProps) {
  const CARDINAL_DIRECTIONS: (keyof Extent)[] = ["north", "south", "east", "west"]
  return (
    <aside className="w-80 flex flex-col">
      {/* Title Strip */}
      <div className="border-b p-4 flex-0">
        <h1 className="font-[700] text-1xl">Data Catalog</h1>
        <p className="text-sm">Select the dataests to include in your download</p>
      </div>
      {/* Scrollable List */}
      <div className="flex-1 border-b">

      </div>
      {/* select extents */}
      <div className="border-b">
        <div className="flex mt-2">
          <h2 className="text-lg pl-3 pt-1 font-bold">Extent</h2>
          <div className="flex-auto"></div>
          <button
            className="border rounded-xl p-1 pl-2 pr-2 mr-3 bg-blue-700 font-bold
            hover:bg-blue-500"
          > Draw Extent</button>
        </div>
        <div className="grid grid-cols-2 grid-rows-2 border m-3">
          {CARDINAL_DIRECTIONS.map(dir => (
            <ExtentInputBox key={dir} name={ dir } bounds={ bounds } setBounds={ setBounds }/>
          ))}
        </div>
      </div>
    </aside>
  )
}

// dont feel like putting this in a different file.
function ExtentInputBox({ name, bounds, setBounds, }: extentInputBoxProps) {
  // helper function for updating one side of the bounds rectangle.
  const updateBound = (item: keyof Extent, value: number) => {
    setBounds({...bounds, [item]: value})
  }

  return (
    <div className="flex border p-1">
      <label htmlFor={ name }>{ name }</label>
      <input
        name={ name } type="number" min="-80" max="180" 
        className="flex-1 pr-1 text-right [appearance:textfield] text-gray-400" 
        onChange={(e) => (updateBound(name, Number(e.target.value)))}
        // TODO: add validation for valid lat/lon
      />
    </div>
  )
}

interface extentInputBoxProps {
  name: keyof Extent,
  bounds: Extent,
  setBounds: Dispatch<SetStateAction<Extent>>,
}