import React, { useState } from 'react';
import { useSupabase } from '../../../hooks/useSupabase';
import { Invoice } from '../../../types';

const SupplierInvoiceForm: React.FC<{ invoice?: Invoice; onSubmit: (invoice: Invoice) => void }> = ({ invoice, onSubmit }) => {
    const { supabase } = useSupabase();
    const [formData, setFormData] = useState<Invoice>(invoice || { id: '', supplierId: '', amount: 0, date: '', status: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="supplierId">Supplier ID</label>
                <input type="text" name="supplierId" value={formData.supplierId} onChange={handleChange} required />
            </div>
            <div>
                <label htmlFor="amount">Amount</label>
                <input type="number" name="amount" value={formData.amount} onChange={handleChange} required />
            </div>
            <div>
                <label htmlFor="date">Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div>
                <label htmlFor="status">Status</label>
                <select name="status" value={formData.status} onChange={handleChange} required>
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="canceled">Canceled</option>
                </select>
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default SupplierInvoiceForm;