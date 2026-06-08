import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Homepage from "./Page/Home.jsx";
import Terms from "./Directives/Terms.jsx";
import PrivacyPolicy from "./Directives/Privacy.jsx";
import Footer from "./Directives/Footer.jsx";
import Disclaimer from "./Directives/Disclaimer.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";
function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<PrivacyPolicy/>}/>
        <Route path="/disclaimer" element={<Disclaimer />}/>
      </Routes>

      {/* Footer stays visible on all pages */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
