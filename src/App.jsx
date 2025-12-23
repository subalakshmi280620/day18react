import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Users from "./pages/User";
import Products from "./pages/Products";
import Weather from "./pages/Weather";
import Gallery from "./pages/Gallery";
import axios from "axios";

/* Axios Global Config */
axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";
axios.defaults.headers.common["Content-Type"] = "application/json";

/* Axios Interceptors */
axios.interceptors.request.use(config => {
  console.log("Request:", config.url);
  return config;
});

axios.interceptors.response.use(
  response => {
    console.log("Response:", response.status);
    return response;
  },
  error => Promise.reject(error)
);

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <h1>Axios Mini Projects</h1>

        <nav style={{ display: "flex", gap: "15px" }}>
          <Link to="/">Users</Link>
          <Link to="/products">Products</Link>
          <Link to="/weather">Weather</Link>
          <Link to="/gallery">Gallery</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/products" element={<Products />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
