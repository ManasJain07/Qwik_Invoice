import React, { forwardRef } from 'react';
import './InvoicePreview.css';

const currencySymbols = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
};

const InvoicePreview = forwardRef(({ data }, ref) => {
  // Safety check for data
  if (!data) {
    return <div className="invoice-preview">No invoice data available</div>;
  }

  const symbol = currencySymbols[data.currency] || '$';
  
  // Ensure items and taxes are arrays
  const safeData = {
    ...data,
    items: Array.isArray(data.items) ? data.items : [],
    taxes: Array.isArray(data.taxes) ? data.taxes : [],
  };

  const renderTemplate = () => {
    switch (safeData.templateId) {
      case 'modern':
        return <ModernTemplate data={safeData} symbol={symbol} />;
      case 'minimal':
        return <MinimalTemplate data={safeData} symbol={symbol} />;
      default:
        return <ProfessionalTemplate data={safeData} symbol={symbol} />;
    }
  };

  return (
    <div ref={ref} className="invoice-preview" id="invoice-preview">
      {renderTemplate()}
    </div>
  );
});

InvoicePreview.displayName = 'InvoicePreview';

// Professional Template
const ProfessionalTemplate = ({ data, symbol }) => (
  <div className="template professional-template">
    <div className="template-header">
      <div className="header-left">
        <h1 className="invoice-title">INVOICE</h1>
        <p className="invoice-number">#{data.invoiceNumber}</p>
      </div>
      <div className="header-right">
        <h2 className="sender-name">{data.senderName}</h2>
        <p className="sender-email">{data.senderEmail}</p>
        <p className="sender-address">{data.senderAddress}</p>
      </div>
    </div>

    <div className="template-info">
      <div className="info-section">
        <h3 className="info-label">Bill To</h3>
        <div className="info-content">
          <p className="client-name">{data.clientName}</p>
          <p className="client-email">{data.clientEmail}</p>
          <p className="client-address">{data.clientAddress}</p>
        </div>
      </div>
      <div className="info-section info-dates">
        <div className="date-item">
          <span className="date-label">Invoice Date: </span>
          <span className="date-value">{data.invoiceDate}</span>
        </div>
        <div className="date-item">
          <span className="date-label">Due Date: </span>
          <span className="date-value">{data.dueDate}</span>
        </div>
      </div>
    </div>

    <div className="template-items">
      <table className="items-table">
        <thead>
          <tr>
            <th>Description</th>
            <th className="text-right">Qty</th>
            <th className="text-right">Price</th>
            <th className="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item, index) => (
            <tr key={item.id} className={index % 2 === 0 ? 'even' : 'odd'}>
              <td>{item.description}</td>
              <td className="text-right">{item.quantity}</td>
              <td className="text-right">
                {symbol}{item.unitPrice.toFixed(2)}
              </td>
              <td className="text-right">
                {symbol}{item.total.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="template-totals">
      <div className="totals-box">
        <div className="total-row">
          <span>Subtotal:</span>
          <span className="total-value">
            {symbol}{data.subTotal.toFixed(2)}
          </span>
        </div>
        {data.taxes.map((tax) => (
          <div key={tax.id} className="total-row">
            <span>{tax.label} ({tax.rate}%):</span>
            <span className="total-value">
              {symbol}{tax.amount.toFixed(2)}
            </span>
          </div>
        ))}
        <div className="total-row total-final">
          <span>Total:</span>
          <span className="total-value">
            {symbol}{data.total.toFixed(2)}
          </span>
        </div>
      </div>
    </div>

    {data.notes && (
      <div className="template-notes">
        <h3 className="notes-label">Notes</h3>
        <p className="notes-content">{data.notes}</p>
      </div>
    )}
  </div>
);

// Modern Template
const ModernTemplate = ({ data, symbol }) => (
  <div className="template modern-template">
    <div className="modern-header">
      <div className="modern-header-content">
        <div>
          <h1 className="modern-title">INVOICE</h1>
          <p className="modern-number">#{data.invoiceNumber}</p>
        </div>
        <div className="modern-sender">
          <h2>{data.senderName}</h2>
          <p>{data.senderEmail}</p>
        </div>
      </div>
    </div>

    <div className="modern-cards">
      <div className="modern-card">
        <h3 className="modern-card-label">Bill To</h3>
        <p className="modern-card-name">{data.clientName}</p>
        <p className="modern-card-email">{data.clientEmail}</p>
        <p className="modern-card-address">{data.clientAddress}</p>
      </div>
      <div className="modern-card">
        <h3 className="modern-card-label">Invoice Details</h3>
        <div className="modern-details">
          <div className="modern-detail-row">
            <span>Date:</span>
            <span>{data.invoiceDate}</span>
          </div>
          <div className="modern-detail-row">
            <span>Due:</span>
            <span>{data.dueDate}</span>
          </div>
        </div>
      </div>
    </div>

    <div className="modern-items">
      <h3 className="modern-items-title">Items</h3>
      {data.items.map((item) => (
        <div key={item.id} className="modern-item">
          <div className="modern-item-info">
            <p className="modern-item-name">{item.description}</p>
            <p className="modern-item-details">
              {item.quantity} × {symbol}{item.unitPrice.toFixed(2)}
            </p>
          </div>
          <div className="modern-item-total">
            {symbol}{item.total.toFixed(2)}
          </div>
        </div>
      ))}
    </div>

    <div className="modern-totals">
      <div className="modern-totals-content">
        <div className="modern-total-row">
          <span>Subtotal</span>
          <span>{symbol}{data.subTotal.toFixed(2)}</span>
        </div>
        {data.taxes.map((tax) => (
          <div key={tax.id} className="modern-total-row">
            <span>{tax.label} ({tax.rate}%)</span>
            <span>{symbol}{tax.amount.toFixed(2)}</span>
          </div>
        ))}
        <div className="modern-total-row modern-total-final">
          <span>Total</span>
          <span>{symbol}{data.total.toFixed(2)}</span>
        </div>
      </div>
    </div>

    {data.notes && (
      <div className="modern-notes">
        <h3 className="modern-notes-title">Notes</h3>
        <p className="modern-notes-content">{data.notes}</p>
      </div>
    )}
  </div>
);

// Minimal Template
const MinimalTemplate = ({ data, symbol }) => (
  <div className="template minimal-template">
    <div className="minimal-header">
      <h1 className="minimal-title">Invoice</h1>
      <p className="minimal-number">#{data.invoiceNumber}</p>
    </div>

    <div className="minimal-info">
      <div className="minimal-info-section">
        <p className="minimal-label">From</p>
        <p className="minimal-value">{data.senderName}</p>
        <p className="minimal-value">{data.senderEmail}</p>
        <p className="minimal-value">{data.senderAddress}</p>
      </div>
      <div className="minimal-info-section">
        <p className="minimal-label">To</p>
        <p className="minimal-value">{data.clientName}</p>
        <p className="minimal-value">{data.clientEmail}</p>
        <p className="minimal-value">{data.clientAddress}</p>
      </div>
      <div className="minimal-info-section">
        <p className="minimal-label">Date</p>
        <p className="minimal-value">{data.invoiceDate}</p>
      </div>
      <div className="minimal-info-section">
        <p className="minimal-label">Due</p>
        <p className="minimal-value">{data.dueDate}</p>
      </div>
    </div>

    <div className="minimal-items">
      {data.items.map((item) => (
        <div key={item.id} className="minimal-item">
          <div className="minimal-item-left">
            <p className="minimal-item-name">{item.description}</p>
            <p className="minimal-item-details">
              {item.quantity} × {symbol}{item.unitPrice.toFixed(2)}
            </p>
          </div>
          <p className="minimal-item-total">
            {symbol}{item.total.toFixed(2)}
          </p>
        </div>
      ))}
    </div>

    <div className="minimal-totals">
      <div className="minimal-totals-box">
        <div className="minimal-total-row">
          <span>Subtotal</span>
          <span>{symbol}{data.subTotal.toFixed(2)}</span>
        </div>
        {data.taxes.map((tax) => (
          <div key={tax.id} className="minimal-total-row">
            <span>{tax.label} ({tax.rate}%)</span>
            <span>{symbol}{tax.amount.toFixed(2)}</span>
          </div>
        ))}
        <div className="minimal-total-row minimal-total-final">
          <span>Total</span>
          <span>{symbol}{data.total.toFixed(2)}</span>
        </div>
      </div>
    </div>

    {data.notes && (
      <div className="minimal-notes">
        <p className="minimal-notes-label">Notes</p>
        <p className="minimal-notes-content">{data.notes}</p>
      </div>
    )}
  </div>
);

export default InvoicePreview;

