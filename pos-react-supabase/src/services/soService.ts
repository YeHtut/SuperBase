import { supabase } from './supabaseClient';
import { SalesOrder } from '../types';

export const getSalesOrders = async () => {
    const { data, error } = await supabase
        .from('sales_orders')
        .select('*');

    if (error) throw new Error(error.message);
    return data as SalesOrder[];
};

export const createSalesOrder = async (order: SalesOrder) => {
    const { data, error } = await supabase
        .from('sales_orders')
        .insert([order]);

    if (error) throw new Error(error.message);
    return data;
};

export const updateSalesOrder = async (id: string, order: Partial<SalesOrder>) => {
    const { data, error } = await supabase
        .from('sales_orders')
        .update(order)
        .eq('id', id);

    if (error) throw new Error(error.message);
    return data;
};

export const deleteSalesOrder = async (id: string) => {
    const { data, error } = await supabase
        .from('sales_orders')
        .delete()
        .eq('id', id);

    if (error) throw new Error(error.message);
    return data;
};