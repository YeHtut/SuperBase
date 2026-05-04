import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import SalesOrdersPage from './pages/sales-orders/SalesOrdersPage';
import PurchaseOrdersPage from './pages/purchase-orders/PurchaseOrdersPage';
import CustomerInvoicesPage from './pages/customer-invoices/CustomerInvoicesPage';
import SupplierInvoicesPage from './pages/supplier-invoices/SupplierInvoicesPage';
import ReportsPage from './pages/reports/ReportsPage';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/sales-orders" 
          element={<ProtectedRoute component={SalesOrdersPage} />} 
        />
        <Route 
          path="/purchase-orders" 
          element={<ProtectedRoute component={PurchaseOrdersPage} />} 
        />
        <Route 
          path="/customer-invoices" 
          element={<ProtectedRoute component={CustomerInvoicesPage} />} 
        />
        <Route 
          path="/supplier-invoices" 
          element={<ProtectedRoute component={SupplierInvoicesPage} />} 
        />
        <Route 
          path="/reports" 
          element={<ProtectedRoute component={ReportsPage} />} 
        />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;