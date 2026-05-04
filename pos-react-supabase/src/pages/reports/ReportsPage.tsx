import React from 'react';
import SalesReport from './components/SalesReport';
import InventoryReport from './components/InventoryReport';

const ReportsPage: React.FC = () => {
    return (
        <div>
            <h1>Reports</h1>
            <SalesReport />
            <InventoryReport />
        </div>
    );
};

export default ReportsPage;