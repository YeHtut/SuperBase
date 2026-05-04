import { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabaseClient';
import { PurchaseOrder } from '../../../types';

const usePurchaseOrders = () => {
    const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPurchaseOrders = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('purchase_orders')
                .select('*');

            if (error) throw error;

            setPurchaseOrders(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const createPurchaseOrder = async (order: PurchaseOrder) => {
        try {
            const { data, error } = await supabase
                .from('purchase_orders')
                .insert([order]);

            if (error) throw error;

            setPurchaseOrders((prev) => [...prev, ...data]);
        } catch (error) {
            setError(error.message);
        }
    };

    const updatePurchaseOrder = async (id: number, updatedOrder: Partial<PurchaseOrder>) => {
        try {
            const { error } = await supabase
                .from('purchase_orders')
                .update(updatedOrder)
                .eq('id', id);

            if (error) throw error;

            setPurchaseOrders((prev) =>
                prev.map((order) => (order.id === id ? { ...order, ...updatedOrder } : order))
            );
        } catch (error) {
            setError(error.message);
        }
    };

    const deletePurchaseOrder = async (id: number) => {
        try {
            const { error } = await supabase
                .from('purchase_orders')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setPurchaseOrders((prev) => prev.filter((order) => order.id !== id));
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        fetchPurchaseOrders();
    }, []);

    return {
        purchaseOrders,
        loading,
        error,
        createPurchaseOrder,
        updatePurchaseOrder,
        deletePurchaseOrder,
    };
};

export default usePurchaseOrders;