import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import ProductCreate from "./pages/ProductCreate";
import ProductEdit from "./pages/ProductEdit";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";

import { ThemeProvider } from "./contexts/ThemeContext";
import { ProductsProvider } from "./contexts/ProductsContext";
import { CartProvider } from "./contexts/CartContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProtectedAdmin({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== "admin") {
    return <Home />;
  }
  return children;
}

export default function App() {
  return (
    <>
      <AuthProvider>
        <ThemeProvider>
          <ProductsProvider>
            <CartProvider>
              <BrowserRouter>

                <Navbar />

                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<ProductList />} />
                  <Route path="/producto/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                  <Route path="/login" element={<Login />} />

                  <Route
                    path="/products/create"
                    element={
                      <ProtectedAdmin>
                        <ProductCreate />
                      </ProtectedAdmin>
                    }
                  />

                  <Route
                    path="/products/edit/:id"
                    element={
                      <ProtectedAdmin>
                        <ProductEdit />
                      </ProtectedAdmin>
                    }
                  />

                  <Route
                    path="/admin"
                    element={
                      <ProtectedAdmin>
                        <AdminPanel />
                      </ProtectedAdmin>
                    }
                  />
                </Routes>

                <Footer />

              </BrowserRouter>

              {/* TOASTS FUNCIONANDO */}
              <ToastContainer position="bottom-right" autoClose={2500} />

            </CartProvider>
          </ProductsProvider>
        </ThemeProvider>
      </AuthProvider>
    </>
  );
}
