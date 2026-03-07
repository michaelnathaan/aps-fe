import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 p-4">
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
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        {/* Add more routes here as you build them */}
        {/* <Route path="login" element={<LoginPage />} /> */}
      </Route>
    </Routes>
  );
}