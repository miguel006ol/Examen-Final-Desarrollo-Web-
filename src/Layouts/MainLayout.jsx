import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './MainLayout.css';

export const MainLayout = () => {
  return (
    <div className="layout-container">
      {/* Navbar Superior Azul */}
      <header className="top-navbar">
        <div className="menu-icon">☰</div>
        <div className="brand-title">0192641 - Miguel Angel Ochoa Lopez </div>
        <div className="brand-title">0191939 - Yair Alonso Navarro Acosta </div>
      </header>

      <div className="layout-body">
        {/* Drawer / Menú Lateral */}
        <aside className="sidebar-drawer">
          <nav className="drawer-nav">
            <NavLink 
              to="/productos" 
              className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            >
              <span className="icon">📦</span> Product
            </NavLink>
            <NavLink 
              to="/usuarios" 
              className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            >
              <span className="icon">👤</span> Users
            </NavLink>
          </nav>
        </aside>

        {/* Contenido Dinámico de las Páginas */}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};