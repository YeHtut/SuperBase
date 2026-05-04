import { supabase } from './supabaseClient';
import { PurchaseOrder } from '../types';

export const getPurchaseOrders = async () => {
    const { data, error } = await supabase
        .from('purchase_orders')
        .select('*');

    if (error) throw new Error(error.message);
    return data;
};

export const createPurchaseOrder = async (order: PurchaseOrder) => {
    const { data, error } = await supabase
        .from('purchase_orders')
        .insert([order]);

    if (error) throw new Error(error.message);
    return data;
};

export const updatePurchaseOrder = async (id: string, order: Partial<PurchaseOrder>) => {
    const { data, error } = await supabase
        .from('purchase_orders')
        .update(order)
        .eq('id', id);

    if (error) throw new Error(error.message);
    return data;
};

export const deletePurchaseOrder = async (id: string) => {
    const { data, error } = await supabase
        .from('purchase_orders')
        .delete()
        .eq('id', id);

    if (error) throw new Error(error.message);
    return data;
};