import { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabaseClient';
import { SalesOrder } from '../../../types';

const useSalesOrders = () => {
    const [salesOrders, setSalesOrders] = useState<SalesOrder[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSalesOrders = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('sales_orders')
                .select('*');

            if (error) throw error;

            setSalesOrders(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const createSalesOrder = async (order: SalesOrder) => {
        try {
            const { data, error } = await supabase
                .from('sales_orders')
                .insert([order]);

            if (error) throw error;

            setSalesOrders((prev) => [...prev, ...data]);
        } catch (error) {
            setError(error.message);
        }
    };

    const updateSalesOrder = async (id: number, updatedOrder: Partial<SalesOrder>) => {
        try {
            const { error } = await supabase
                .from('sales_orders')
                .update(updatedOrder)
                .eq('id', id);

            if (error) throw error;

            setSalesOrders((prev) =>
                prev.map((order) => (order.id === id ? { ...order, ...updatedOrder } : order))
            );
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        fetchSalesOrders();
    }, []);

    return { salesOrders, loading, error, createSalesOrder, updateSalesOrder };
};

export default useSalesOrders;