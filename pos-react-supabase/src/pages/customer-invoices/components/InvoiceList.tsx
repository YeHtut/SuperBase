import React from 'react';
import { useCustomerInvoices } from '../hooks/useCustomerInvoices';

const InvoiceList: React.FC = () => {
    const { invoices, loading, error } = useCustomerInvoices();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading invoices: {error.message}</div>;

    return (
        <div>
            <h2>Customer Invoices</h2>
            <ul>
                {invoices.map(invoice => (
                    <li key={invoice.id}>
                        <h3>Invoice #{invoice.id}</h3>
                        <p>Customer: {invoice.customerName}</p>
                        <p>Amount: ${invoice.amount}</p>
                        <p>Date: {new Date(invoice.date).toLocaleDateString()}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default InvoiceList;