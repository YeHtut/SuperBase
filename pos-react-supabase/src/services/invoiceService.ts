import { supabase } from './supabaseClient';
import { Invoice } from '../types';

export const getCustomerInvoices = async () => {
    const { data, error } = await supabase
        .from('customer_invoices')
        .select('*');
    if (error) throw new Error(error.message);
    return data as Invoice[];
};

export const createCustomerInvoice = async (invoice: Invoice) => {
    const { data, error } = await supabase
        .from('customer_invoices')
        .insert([invoice]);
    if (error) throw new Error(error.message);
    return data;
};

export const updateCustomerInvoice = async (id: string, invoice: Invoice) => {
    const { data, error } = await supabase
        .from('customer_invoices')
        .update(invoice)
        .eq('id', id);
    if (error) throw new Error(error.message);
    return data;
};

export const deleteCustomerInvoice = async (id: string) => {
    const { data, error } = await supabase
        .from('customer_invoices')
        .delete()
        .eq('id', id);
    if (error) throw new Error(error.message);
    return data;
};

export const getSupplierInvoices = async () => {
    const { data, error } = await supabase
        .from('supplier_invoices')
        .select('*');
    if (error) throw new Error(error.message);
    return data as Invoice[];
};

export const createSupplierInvoice = async (invoice: Invoice) => {
    const { data, error } = await supabase
        .from('supplier_invoices')
        .insert([invoice]);
    if (error) throw new Error(error.message);
    return data;
};

export const updateSupplierInvoice = async (id: string, invoice: Invoice) => {
    const { data, error } = await supabase
        .from('supplier_invoices')
        .update(invoice)
        .eq('id', id);
    if (error) throw new Error(error.message);
    return data;
};

export const deleteSupplierInvoice = async (id: string) => {
    const { data, error } = await supabase
        .from('supplier_invoices')
        .delete()
        .eq('id', id);
    if (error) throw new Error(error.message);
    return data;
};