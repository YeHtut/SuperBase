import React, { useState } from 'react';
import { useCustomerInvoices } from '../../hooks/useCustomerInvoices';

const InvoiceForm = () => {
    const { createInvoice } = useCustomerInvoices();
    const [invoiceData, setInvoiceData] = useState({
        customerName: '',
        amount: '',
        date: '',
        description: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInvoiceData({
            ...invoiceData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createInvoice(invoiceData);
        setInvoiceData({
            customerName: '',
            amount: '',
            date: '',
            description: ''
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Customer Name:</label>
                <input
                    type="text"
                    name="customerName"
                    value={invoiceData.customerName}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Amount:</label>
                <input
                    type="number"
                    name="amount"
                    value={invoiceData.amount}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Date:</label>
                <input
                    type="date"
                    name="date"
                    value={invoiceData.date}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Description:</label>
                <textarea
                    name="description"
                    value={invoiceData.description}
                    onChange={handleChange}
                />
            </div>
            <button type="submit">Create Invoice</button>
        </form>
    );
};

export default InvoiceForm;