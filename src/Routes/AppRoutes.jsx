import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { MainLayout } from "../Layouts/MainLayout";

import { ProductsPage } from "../features/producto/pages/ProductsPage";
import { ProductDetailPage } from "../features/producto/pages/ProductDetailPage";

import { UsersPage } from "../features/usuarios/page/UsersPage";

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={<Navigate to="/productos" replace />}
          />

          <Route
            path="productos"
            element={<ProductsPage />}
          />

          <Route
            path="producto/:id"
            element={<ProductDetailPage />}
          />

          <Route
            path="usuarios"
            element={<UsersPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};