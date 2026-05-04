import { supabase } from './supabaseClient';

export const fetchSalesReport = async (startDate: string, endDate: string) => {
    const { data, error } = await supabase
        .from('sales')
        .select('*')
        .gte('date', startDate)
        .lte('date', endDate);

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

export const fetchInventoryReport = async () => {
    const { data, error } = await supabase
        .from('inventory')
        .select('*');

    if (error) {
        throw new Error(error.message);
    }

    return data;
};