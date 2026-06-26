import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CustomerProductPage from "./pages/CustomerProductPage";
import AdminProductPage from "./pages/AdminProductPage";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/product/:id"
          element={<CustomerProductPage />}
        />

        <Route
          path="/admin/product/:id"
          element={<AdminProductPage />}
        />

      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;