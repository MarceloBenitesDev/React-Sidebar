import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Sobre from "./page/Sobre";
import Contato from "./page/Contato";
import Config from "./page/Config";
import Home from "./page/Home";
import Sidebar from "./components/Sidebar";

function App() {
    const [openSidebar, setOpenSidebar] = useState(true);

    const toggleSidebar = () => {
        setOpenSidebar(!openSidebar);
    };

    return (
        <BrowserRouter>
            <div class="m-10 text-2xl flex flex-row">
                <Sidebar openSidebar={openSidebar} toggleSidebar={toggleSidebar} />
                <main class="w-screen h-screen m-2 text-center bg-amber-400 border border-8 border-orange-500 rounded-lg hover:scale-105 transition-transform">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/Sobre" element={<Sobre />} />
                        <Route path="/Contato" element={<Contato />} />
                        <Route path="/Config" element={<Config />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    )
}

export default App
