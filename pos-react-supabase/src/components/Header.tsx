import React from 'react';

const Header: React.FC = () => {
    return (
        <header>
            <h1>Point of Sale System</h1>
            <nav>
                <ul>
                    <li><a href="/">Dashboard</a></li>
                    <li><a href="/sales-orders">Sales Orders</a></li>
                    <li><a href="/purchase-orders">Purchase Orders</a></li>
                    <li><a href="/customer-invoices">Customer Invoices</a></li>
                    <li><a href="/supplier-invoices">Supplier Invoices</a></li>
                    <li><a href="/reports">Reports</a></li>
                    <li><a href="/login">Login</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;