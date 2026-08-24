
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Collection from "./pages/Collection.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import EventsPage from "./pages/EventsPage.jsx";
import CustomMirror from "./pages/CustomMirror.jsx";
import Contact from "./pages/Contact.jsx";
import Admin from "./Admin.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer-facing site: shares the Navbar + Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/custom" element={<CustomMirror />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin has its own standalone layout */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
