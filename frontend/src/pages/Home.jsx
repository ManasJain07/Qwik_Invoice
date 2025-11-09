import React, { useState, useRef, useEffect } from 'react';
import InvoiceForm from '../components/InvoiceForm';
import InvoicePreview from '../components/InvoicePreview';
import { createEmptyInvoice } from '../utils/invoiceUtils';
import { exportToPDF, exportToPNG } from '../utils/exportUtils';
import { saveInvoice, loadInvoices, deleteInvoice } from '../services/apiService';
import './Home.css';

const Home = () => {
  const [invoiceData, setInvoiceData] = useState(createEmptyInvoice());
  const [isExporting, setIsExporting] = useState(false);
  const [savedInvoices, setSavedInvoices] = useState([]);
  const [showSavedInvoices, setShowSavedInvoices] = useState(false);
  const previewRef = useRef(null);

  useEffect(() => {
    loadSavedInvoices();
  }, []);

  const loadSavedInvoices = async () => {
    try {
      const invoices = await loadInvoices();
      setSavedInvoices(invoices);
    } catch (error) {
      console.error('Error loading invoices:', error);
    }
  };

  const handleSave = async () => {
    try {
      if (invoiceData._id) {
        await saveInvoice(invoiceData._id, invoiceData);
      } else {
        const saved = await saveInvoice(null, invoiceData);
        setInvoiceData({ ...invoiceData, _id: saved._id });
      }
      await loadSavedInvoices();
      alert('Invoice saved successfully!');
    } catch (error) {
      alert('Error saving invoice: ' + error.message);
    }
  };

  const handleLoad = (invoice) => {
    if (!invoice) {
      alert('Invalid invoice data');
      return;
    }
    // Ensure invoice has all required fields with defaults
    const safeInvoice = {
      ...createEmptyInvoice(),
      ...invoice,
      items: Array.isArray(invoice.items) ? invoice.items : createEmptyInvoice().items,
      taxes: Array.isArray(invoice.taxes) ? invoice.taxes : [],
    };
    setInvoiceData(safeInvoice);
    setShowSavedInvoices(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await deleteInvoice(id);
        await loadSavedInvoices();
        if (invoiceData._id === id) {
          setInvoiceData(createEmptyInvoice());
        }
      } catch (error) {
        alert('Error deleting invoice: ' + error.message);
      }
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await exportToPDF('invoice-preview', `invoice-${invoiceData.invoiceNumber}`);
    } catch (error) {
      alert('Failed to export PDF: ' + error.message);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPNG = async () => {
    setIsExporting(true);
    try {
      await exportToPNG('invoice-preview', `invoice-${invoiceData.invoiceNumber}`);
    } catch (error) {
      alert('Failed to export PNG: ' + error.message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="home-container">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">📄</div>
              <div>
                <h1 className="logo-title">Invoice Generator</h1>
                <p className="logo-subtitle">Create professional invoices instantly</p>
              </div>
            </div>
            <div className="header-actions">
              <button
                onClick={() => setShowSavedInvoices(!showSavedInvoices)}
                className="btn btn-outline"
              >
                Saved Invoices ({savedInvoices.length})
              </button>
              <button onClick={handleSave} className="btn btn-outline">
                Save
              </button>
              <button
                onClick={handleExportPNG}
                disabled={isExporting}
                className="btn btn-outline"
              >
                Export PNG
              </button>
              <button
                onClick={handleExportPDF}
                disabled={isExporting}
                className="btn btn-primary"
              >
                {isExporting ? ' Exporting...' : ' Export PDF'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {showSavedInvoices && (
        <div className="saved-invoices-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Saved Invoices</h2>
              <button onClick={() => setShowSavedInvoices(false)} className="close-btn">×</button>
            </div>
            <div className="invoices-list">
              {savedInvoices.length === 0 ? (
                <p className="empty-state">No saved invoices yet</p>
              ) : (
                savedInvoices.map((invoice) => (
                  <div key={invoice._id} className="invoice-item">
                    <div>
                      <strong>{invoice.invoiceNumber}</strong>
                      <p className="invoice-meta">
                        {invoice.clientName} • {invoice.invoiceDate}
                      </p>
                    </div>
                    <div className="invoice-actions">
                      <button onClick={() => handleLoad(invoice)} className="btn-small btn-primary">
                        Load
                      </button>
                      <button
                        onClick={() => handleDelete(invoice._id)}
                        className="btn-small btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <main className="main-content">
        <div className="container">
          <div className="grid-layout">
            <div className="form-section">
              <div className="section-header">
                <h2>Create Your Invoice</h2>
                <p>Fill in the details below and watch your invoice come to life in real-time</p>
              </div>
              <div className="form-container custom-scrollbar">
                <InvoiceForm data={invoiceData} onChange={setInvoiceData} />
              </div>
            </div>

            <div className="preview-section">
              <div className="section-header">
                <h2>Live Preview</h2>
                <div className="template-badge">
                  {invoiceData.templateId.charAt(0).toUpperCase() + invoiceData.templateId.slice(1)}
                </div>
              </div>
              <div className="preview-container custom-scrollbar">
                <div className="preview-wrapper">
                  <InvoicePreview ref={previewRef} data={invoiceData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;

