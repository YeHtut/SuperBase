import React from 'react';
import POList from './components/POList';
import POForm from './components/POForm';
import { usePurchaseOrders } from './hooks/usePurchaseOrders';

const PurchaseOrdersPage: React.FC = () => {
    const { purchaseOrders, addPurchaseOrder } = usePurchaseOrders();

    return (
        <div>
            <h1>Purchase Orders</h1>
            <POForm onSubmit={addPurchaseOrder} />
            <POList purchaseOrders={purchaseOrders} />
        </div>
    );
};

export default PurchaseOrdersPage;