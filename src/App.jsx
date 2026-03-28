import React, { useState } from "react";
import Home from "./pages/Home";
import ButtonsDemo from "./pages/ButtonsDemo";
import StateDemo from "./pages/StateDemo";
import AsyncDemo from "./pages/AsyncDemo";
import TableDemo from "./pages/TableDemo";
import ChartDemo from "./pages/ChartDemo";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "buttons":
        return <ButtonsDemo goHome={() => setPage("home")} />;
      case "state":
        return <StateDemo goHome={() => setPage("home")} />;
      case "async":
        return <AsyncDemo goHome={() => setPage("home")} />;
      case "table":
        return <TableDemo goHome={() => setPage("home")} />;
      case "chart":
        return <ChartDemo goHome={() => setPage("home")} />;
      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="container">
      <h1>Modular Component Showcase</h1>
      {renderPage()}
    </div>
  );
}

export default App;