import { Routes, Route } from 'react-router-dom';
import { useTheme } from './context/useTheme';
import { useState } from 'react';
import Header from './components/layout/Header';
import InvoiceListPage from './pages/InvoiceListPage';
import InvoiceDetailPage from './pages/InvoiceDetailPage';
import InvoiceFormOverlay from './components/invoice/InvoiceFormOverlay';

export default function App() {
  const { isDark } = useTheme();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  function openNew() {
    setEditId(null);
    setShowForm(true);
  }

  function openEdit(id: string) {
    setEditId(id);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditId(null);
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="
        min-h-screen relative
        bg-[#F8F8FB] dark:bg-[#141625]
        text-[#0C0E16] dark:text-white
        transition-colors duration-300
        overflow-hidden
      ">
        <Header />

        <div className="pt-[72px] lg:pt-0 lg:pl-[103px]">
          <Routes>
            <Route
              path="/"
              element={<InvoiceListPage onNewInvoice={openNew} />}
            />
            <Route
              path="/invoices/:id"
              element={<InvoiceDetailPage onEdit={openEdit} />}
            />
          </Routes>
        </div>

        {/* Form overlay — renders on top of current page */}
        {showForm && (
          <InvoiceFormOverlay
            editId={editId}
            onClose={closeForm}
          />
        )}
      </div>
    </div>
  );
}