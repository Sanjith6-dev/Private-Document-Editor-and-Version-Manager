import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import DashboardLayout from "./components/DashboardLayout";
import DocumentList from "./components/DocumentList";
import DocumentEditor from "./components/DocumentEditor";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Routes>
      <Route
        path="/"
        element={<Login setIsAuthenticated={setIsAuthenticated} />}
      />

      {/* Protected Parent Route */}
      <Route
        path="/app"
        element={
          <DashboardLayout
            isAuthenticated={isAuthenticated}
            setIsAuthenticated={setIsAuthenticated}
          />
        }
      >
        <Route index element={<DocumentList />} />
        <Route path="edit" element={<DocumentEditor />} />
      </Route>
    </Routes>
  );
}
