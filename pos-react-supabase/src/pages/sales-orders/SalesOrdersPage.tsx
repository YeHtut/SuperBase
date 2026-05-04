import React from 'react';
import SOList from './components/SOList';
import SOForm from './components/SOForm';
import { useSalesOrders } from './hooks/useSalesOrders';

const SalesOrdersPage: React.FC = () => {
    const { salesOrders, createOrder } = useSalesOrders();

    return (
        <div>
            <h1>Sales Orders</h1>
            <SOForm onSubmit={createOrder} />
            <SOList orders={salesOrders} />
        </div>
    );
};

export default SalesOrdersPage;