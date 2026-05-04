import { useEffect, useState } from 'react';
import { supabase } from '../../../services/supabaseClient';
import { SupplierInvoice } from '../../../types';

const useSupplierInvoices = () => {
    const [supplierInvoices, setSupplierInvoices] = useState<SupplierInvoice[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSupplierInvoices = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('supplier_invoices')
            .select('*');

        if (error) {
            setError(error.message);
        } else {
            setSupplierInvoices(data);
        }
        setLoading(false);
    };

    const createSupplierInvoice = async (invoice: SupplierInvoice) => {
        const { data, error } = await supabase
            .from('supplier_invoices')
            .insert([invoice]);

        if (error) {
            setError(error.message);
        } else {
            setSupplierInvoices((prev) => [...prev, ...data]);
        }
    };

    const updateSupplierInvoice = async (id: number, updatedInvoice: SupplierInvoice) => {
        const { data, error } = await supabase
            .from('supplier_invoices')
            .update(updatedInvoice)
            .match({ id });

        if (error) {
            setError(error.message);
        } else {
            setSupplierInvoices((prev) =>
                prev.map((invoice) => (invoice.id === id ? { ...invoice, ...data[0] } : invoice))
            );
        }
    };

    const deleteSupplierInvoice = async (id: number) => {
        const { error } = await supabase
            .from('supplier_invoices')
            .delete()
            .match({ id });

        if (error) {
            setError(error.message);
        } else {
            setSupplierInvoices((prev) => prev.filter((invoice) => invoice.id !== id));
        }
    };

    useEffect(() => {
        fetchSupplierInvoices();
    }, []);

    return {
        supplierInvoices,
        loading,
        error,
        createSupplierInvoice,
        updateSupplierInvoice,
        deleteSupplierInvoice,
    };
};

export default useSupplierInvoices;