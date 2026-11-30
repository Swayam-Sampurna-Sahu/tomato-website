import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import { Route,Routes } from "react-router-dom";
import Add from "./pages/Add/Add";


const App=()=>{
  const url="http://localhost:4000"
  return(
    <div>
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
           <Route path="/add" element={<Add url={url} />}/>
        </Routes>
      </div>
    </div>
  )
}
export default App