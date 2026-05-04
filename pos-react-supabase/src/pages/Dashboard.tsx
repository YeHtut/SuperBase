import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <div className="overview">
                <h2>Overview</h2>
                <p>Welcome to the Point of Sale application. Here you can manage your sales, purchases, and invoices.</p>
            </div>
            <div className="links">
                <h3>Quick Links</h3>
                <ul>
                    <li><Link to="/sales-orders">Sales Orders</Link></li>
                    <li><Link to="/purchase-orders">Purchase Orders</Link></li>
                    <li><Link to="/customer-invoices">Customer Invoices</Link></li>
                    <li><Link to="/supplier-invoices">Supplier Invoices</Link></li>
                    <li><Link to="/reports">Reports</Link></li>
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;