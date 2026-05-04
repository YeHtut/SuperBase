import React, { useState } from 'react';
import { useSalesOrders } from '../hooks/useSalesOrders';

const SOForm = () => {
    const { createSalesOrder, updateSalesOrder } = useSalesOrders();
    const [orderData, setOrderData] = useState({
        customerName: '',
        items: [],
        totalAmount: 0,
    });
    const [isEditing, setIsEditing] = useState(false);
    const [orderId, setOrderId] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setOrderData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isEditing) {
            await updateSalesOrder(orderId, orderData);
        } else {
            await createSalesOrder(orderData);
        }
        resetForm();
    };

    const resetForm = () => {
        setOrderData({
            customerName: '',
            items: [],
            totalAmount: 0,
        });
        setIsEditing(false);
        setOrderId(null);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Customer Name:</label>
                <input
                    type="text"
                    name="customerName"
                    value={orderData.customerName}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Items:</label>
                <textarea
                    name="items"
                    value={orderData.items}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Total Amount:</label>
                <input
                    type="number"
                    name="totalAmount"
                    value={orderData.totalAmount}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">{isEditing ? 'Update Order' : 'Create Order'}</button>
            <button type="button" onClick={resetForm}>Cancel</button>
        </form>
    );
};

export default SOForm;