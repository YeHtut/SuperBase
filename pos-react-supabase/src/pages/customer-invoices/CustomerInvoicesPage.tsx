import React from 'react';
import InvoiceList from './components/InvoiceList';
import InvoiceForm from './components/InvoiceForm';
import { useCustomerInvoices } from './hooks/useCustomerInvoices';

const CustomerInvoicesPage: React.FC = () => {
    const { invoices, fetchInvoices, createInvoice } = useCustomerInvoices();

    return (
        <div>
            <h1>Customer Invoices</h1>
            <InvoiceForm onSubmit={createInvoice} />
            <InvoiceList invoices={invoices} />
        </div>
    );
};

export default CustomerInvoicesPage;