export interface SalesOrder {
    id: string;
    customerId: string;
    orderDate: string;
    totalAmount: number;
    status: 'pending' | 'completed' | 'canceled';
}

export interface PurchaseOrder {
    id: string;
    supplierId: string;
    orderDate: string;
    totalAmount: number;
    status: 'pending' | 'received' | 'canceled';
}

export interface CustomerInvoice {
    id: string;
    customerId: string;
    invoiceDate: string;
    totalAmount: number;
    status: 'paid' | 'unpaid' | 'overdue';
}

export interface SupplierInvoice {
    id: string;
    supplierId: string;
    invoiceDate: string;
    totalAmount: number;
    status: 'paid' | 'unpaid' | 'overdue';
}

export interface User {
    id: string;
    email: string;
    password: string;
}

export interface Report {
    id: string;
    reportType: 'sales' | 'inventory';
    generatedDate: string;
    data: any; // Replace with specific type as needed
}