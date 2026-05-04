import { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabaseClient';
import { Invoice } from '../../../types';

const useCustomerInvoices = () => {
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchInvoices = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('customer_invoices')
            .select('*');

        if (error) {
            setError(error.message);
        } else {
            setInvoices(data);
        }
        setLoading(false);
    };

    const createInvoice = async (invoice: Invoice) => {
        const { data, error } = await supabase
            .from('customer_invoices')
            .insert([invoice]);

        if (error) {
            setError(error.message);
        } else {
            setInvoices((prev) => [...prev, ...data]);
        }
    };

    const updateInvoice = async (id: number, updatedInvoice: Invoice) => {
        const { data, error } = await supabase
            .from('customer_invoices')
            .update(updatedInvoice)
            .eq('id', id);

        if (error) {
            setError(error.message);
        } else {
            setInvoices((prev) =>
                prev.map((invoice) => (invoice.id === id ? { ...invoice, ...updatedInvoice } : invoice))
            );
        }
    };

    useEffect(() => {
        fetchInvoices();
    }, []);

    return { invoices, loading, error, createInvoice, updateInvoice };
};

export default useCustomerInvoices;