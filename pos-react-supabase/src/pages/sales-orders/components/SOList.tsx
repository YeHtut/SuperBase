import React from 'react';
import { useSalesOrders } from '../hooks/useSalesOrders';

const SOList: React.FC = () => {
    const { salesOrders, loading, error } = useSalesOrders();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading sales orders: {error.message}</div>;

    return (
        <div>
            <h2>Sales Orders</h2>
            <ul>
                {salesOrders.map(order => (
                    <li key={order.id}>
                        <strong>Order ID:</strong> {order.id} <br />
                        <strong>Customer:</strong> {order.customerName} <br />
                        <strong>Total:</strong> ${order.total} <br />
                        <strong>Status:</strong> {order.status}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SOList;