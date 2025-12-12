import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import ProductsPage from "./pages/ProductsPage";
import { useAuth } from "./context/AuthContext";
import { CssBaseline } from "@mui/material";

function PrivateRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <>
      <CssBaseline />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <ProductsPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}
