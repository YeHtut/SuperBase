import React, { useEffect, useState } from 'react';
import { useSupplierInvoices } from '../hooks/useSupplierInvoices';

const SupplierInvoiceList: React.FC = () => {
    const { supplierInvoices, fetchSupplierInvoices } = useSupplierInvoices();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadInvoices = async () => {
            await fetchSupplierInvoices();
            setLoading(false);
        };
        loadInvoices();
    }, [fetchSupplierInvoices]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Supplier Invoices</h2>
            <ul>
                {supplierInvoices.map((invoice) => (
                    <li key={invoice.id}>
                        <div>
                            <strong>Invoice ID:</strong> {invoice.id}
                        </div>
                        <div>
                            <strong>Supplier:</strong> {invoice.supplierName}
                        </div>
                        <div>
                            <strong>Amount:</strong> {invoice.amount}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SupplierInvoiceList;