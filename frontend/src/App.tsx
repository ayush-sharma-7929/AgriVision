import { BrowserRouter, Route, Routes } from "react-router-dom";
import Health from "./pages/Health";
import Home from "./pages/Home";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/home" element={<Home />} />
                <Route path="/health" element={<Health />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
