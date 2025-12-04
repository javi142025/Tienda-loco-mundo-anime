import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../components/ProductCard";
import { CartProvider } from "../contexts/CartContext";
import { AuthProvider } from "../contexts/AuthContext";

const product = { id: "1", name: "Test", price: 10, description: "Descripcion de prueba", image: "" };

test("renders product card and buttons for unauthenticated user", ()=>{
  render(<AuthProvider><CartProvider><ProductCard product={product} /></CartProvider></AuthProvider>);
  expect(screen.getByText("Test")).toBeInTheDocument();
  expect(screen.getByText("$10")).toBeInTheDocument();
  // Add button exists even for non-auth user
  expect(screen.getByText("Agregar")).toBeInTheDocument();
});

test("shows edit and delete for authenticated user", ()=>{
  // Simulate login by rendering AuthProvider and performing login via localStorage mock
  localStorage.setItem('user', JSON.stringify({ id:1, name: 'Demo' }));
  render(<AuthProvider><CartProvider><ProductCard product={product} /></CartProvider></AuthProvider>);
  expect(screen.getByText("Editar")).toBeInTheDocument();
  expect(screen.getByText("Borrar")).toBeInTheDocument();
  localStorage.removeItem('user');
});