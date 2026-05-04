import React, { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabaseClient';
import { formatCurrency } from '../../../utils/format';

const SalesReport = () => {
    const [salesData, setSalesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSalesData = async () => {
            try {
                const { data, error } = await supabase
                    .from('sales')
                    .select('*')
                    .order('date', { ascending: false });

                if (error) throw error;

                setSalesData(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSalesData();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h2>Sales Report</h2>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {salesData.map((sale) => (
                        <tr key={sale.id}>
                            <td>{new Date(sale.date).toLocaleDateString()}</td>
                            <td>{sale.customer}</td>
                            <td>{formatCurrency(sale.amount)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default SalesReport;