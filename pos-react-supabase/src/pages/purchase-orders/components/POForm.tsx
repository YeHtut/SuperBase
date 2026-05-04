import React, { useState } from 'react';
import { useSupabase } from '../../../hooks/useSupabase';
import { usePurchaseOrders } from '../hooks/usePurchaseOrders';

const POForm = () => {
    const { createPurchaseOrder } = usePurchaseOrders();
    const [formData, setFormData] = useState({
        supplierName: '',
        orderDate: '',
        totalAmount: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await createPurchaseOrder(formData);
        setFormData({ supplierName: '', orderDate: '', totalAmount: '' });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Supplier Name:</label>
                <input
                    type="text"
                    name="supplierName"
                    value={formData.supplierName}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Order Date:</label>
                <input
                    type="date"
                    name="orderDate"
                    value={formData.orderDate}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Total Amount:</label>
                <input
                    type="number"
                    name="totalAmount"
                    value={formData.totalAmount}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">Submit Purchase Order</button>
        </form>
    );
};

export default POForm;