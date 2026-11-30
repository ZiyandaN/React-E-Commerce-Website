import { useState } from "react"
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"

function App() {
  const [search, setSearch] = useState('')
  return (
    <div className="flex min-h-screen bg-page">
      <Sidebar />
      <div className="flex-1 p-4">
        <Navbar />
        {/* add navbar function  */}
      </div>
    </div>
  )
}

export default App

