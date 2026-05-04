# Point of Sale (POS) Application

This is a Point of Sale (POS) application built using React and Supabase. The application includes modules for managing Sales Orders (SO), Purchase Orders (PO), Customer Invoices, Supplier Invoices, and a reporting function. It also features a login system using email and password authentication.

## Features

- **Sales Orders**: Create, view, and manage sales orders.
- **Purchase Orders**: Create, view, and manage purchase orders.
- **Customer Invoices**: Generate and manage invoices for customers.
- **Supplier Invoices**: Generate and manage invoices for suppliers.
- **Reporting**: Generate reports related to sales and inventory.
- **Authentication**: Secure login system for users.

## Project Structure

```
pos-react-supabase
├── public
│   └── index.html
├── src
│   ├── index.tsx
│   ├── App.tsx
│   ├── pages
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   ├── sales-orders
│   │   │   ├── SalesOrdersPage.tsx
│   │   │   ├── components
│   │   │   │   ├── SOList.tsx
│   │   │   │   └── SOForm.tsx
│   │   │   └── hooks
│   │   │       └── useSalesOrders.ts
│   │   ├── purchase-orders
│   │   │   ├── PurchaseOrdersPage.tsx
│   │   │   ├── components
│   │   │   │   ├── POList.tsx
│   │   │   │   └── POForm.tsx
│   │   │   └── hooks
│   │   │       └── usePurchaseOrders.ts
│   │   ├── customer-invoices
│   │   │   ├── CustomerInvoicesPage.tsx
│   │   │   ├── components
│   │   │   │   ├── InvoiceList.tsx
│   │   │   │   └── InvoiceForm.tsx
│   │   │   └── hooks
│   │   │       └── useCustomerInvoices.ts
│   │   ├── supplier-invoices
│   │   │   ├── SupplierInvoicesPage.tsx
│   │   │   ├── components
│   │   │   │   ├── SupplierInvoiceList.tsx
│   │   │   │   └── SupplierInvoiceForm.tsx
│   │   │   └── hooks
│   │   │       └── useSupplierInvoices.ts
│   │   └── reports
│   │       ├── ReportsPage.tsx
│   │       └── components
│   │           ├── SalesReport.tsx
│   │           └── InventoryReport.tsx
│   ├── components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── ProtectedRoute.tsx
│   ├── context
│   │   └── AuthContext.tsx
│   ├── services
│   │   ├── supabaseClient.ts
│   │   ├── authService.ts
│   │   ├── soService.ts
│   │   ├── poService.ts
│   │   ├── invoiceService.ts
│   │   └── reportService.ts
│   ├── hooks
│   │   ├── useAuth.ts
│   │   └── useSupabase.ts
│   ├── types
│   │   └── index.ts
│   ├── utils
│   │   ├── format.ts
│   │   └── validators.ts
│   └── styles
│       └── globals.css
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd pos-react-supabase
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Set up your Supabase project and configure the Supabase client in `src/services/supabaseClient.ts`.

5. Start the development server:
   ```
   npm run dev
   ```

6. Open your browser and go to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.