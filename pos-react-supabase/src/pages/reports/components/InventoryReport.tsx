import React, { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabaseClient';

const InventoryReport = () => {
    const [inventoryData, setInventoryData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInventoryData = async () => {
            const { data, error } = await supabase
                .from('inventory')
                .select('*');

            if (error) {
                console.error('Error fetching inventory data:', error);
            } else {
                setInventoryData(data);
            }
            setLoading(false);
        };

        fetchInventoryData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Inventory Report</h2>
            <table>
                <thead>
                    <tr>
                        <th>Item Name</th>
                        <th>Quantity</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {inventoryData.map((item) => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.quantity}</td>
                            <td>{item.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default InventoryReport;