import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";

function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="p-4">
        {/* This is where Home.tsx or LoginPage.tsx will be injected */}
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* The 'index' route is what shows up at http://localhost:5173/ */}
        <Route index element={<Home />} />
        
        {/* Add more routes here as you build them */}
        {/* <Route path="login" element={<LoginPage />} /> */}
      </Route>
    </Routes>
  );
}