import React from 'react';
import SupplierInvoiceList from './components/SupplierInvoiceList';
import SupplierInvoiceForm from './components/SupplierInvoiceForm';
import { useSupplierInvoices } from './hooks/useSupplierInvoices';

const SupplierInvoicesPage: React.FC = () => {
    const { invoices, createInvoice, deleteInvoice } = useSupplierInvoices();

    return (
        <div>
            <h1>Supplier Invoices</h1>
            <SupplierInvoiceForm onSubmit={createInvoice} />
            <SupplierInvoiceList invoices={invoices} onDelete={deleteInvoice} />
        </div>
    );
};

export default SupplierInvoicesPage;