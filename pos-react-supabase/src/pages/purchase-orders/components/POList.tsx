import React from 'react';
import { usePurchaseOrders } from '../hooks/usePurchaseOrders';

const POList: React.FC = () => {
    const { purchaseOrders, loading, error } = usePurchaseOrders();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error loading purchase orders: {error.message}</div>;

    return (
        <div>
            <h2>Purchase Orders</h2>
            <ul>
                {purchaseOrders.map((order) => (
                    <li key={order.id}>
                        <strong>Order ID:</strong> {order.id} <br />
                        <strong>Supplier:</strong> {order.supplier} <br />
                        <strong>Total:</strong> ${order.total} <br />
                        <strong>Status:</strong> {order.status}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default POList;