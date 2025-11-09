import React from 'react';
import './InvoiceForm.css';

const InvoiceForm = ({ data, onChange }) => {
  const updateField = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const addItem = () => {
    const newItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0,
    };
    updateField('items', [...data.items, newItem]);
  };

  const updateItem = (id, field, value) => {
    const updatedItems = data.items.map((item) => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.total = updated.quantity * updated.unitPrice;
        }
        return updated;
      }
      return item;
    });
    updateField('items', updatedItems);
    calculateTotals(updatedItems, data.taxes);
  };

  const removeItem = (id) => {
    const updatedItems = data.items.filter((item) => item.id !== id);
    updateField('items', updatedItems);
    calculateTotals(updatedItems, data.taxes);
  };

  const addTax = () => {
    const newTax = {
      id: Date.now().toString(),
      label: 'Tax',
      rate: 0,
      amount: 0,
    };
    updateField('taxes', [...data.taxes, newTax]);
  };

  const updateTax = (id, field, value) => {
    // Calculate current subtotal first to ensure accuracy
    const currentSubTotal = data.items.reduce((sum, item) => sum + (item.total || 0), 0);
    
    const updatedTaxes = data.taxes.map((tax) => {
      if (tax.id === id) {
        const updated = { ...tax, [field]: value };
        if (field === 'rate') {
          updated.amount = (currentSubTotal * updated.rate) / 100;
        }
        return updated;
      }
      return tax;
    });
    updateField('taxes', updatedTaxes);
    calculateTotals(data.items, updatedTaxes);
  };

  const removeTax = (id) => {
    const updatedTaxes = data.taxes.filter((tax) => tax.id !== id);
    updateField('taxes', updatedTaxes);
    calculateTotals(data.items, updatedTaxes);
  };

  const calculateTotals = (items, taxes) => {
    // Ensure items and taxes are arrays to prevent errors
    const safeItems = Array.isArray(items) ? items : [];
    const safeTaxes = Array.isArray(taxes) ? taxes : [];
    
    const subTotal = safeItems.reduce((sum, item) => sum + (item.total || 0), 0);
    const taxTotal = safeTaxes.reduce((sum, tax) => {
      const amount = (subTotal * (tax.rate || 0)) / 100;
      return sum + amount;
    }, 0);
    const total = subTotal + taxTotal;
    
    onChange({
      ...data,
      items: safeItems,
      taxes: safeTaxes.map((tax) => ({
        ...tax,
        amount: (subTotal * (tax.rate || 0)) / 100,
      })),
      subTotal,
      total,
    });
  };

  return (
    <div className="invoice-form">
      <div className="form-card">
        <h3 className="form-section-title">Template</h3>
        <select
          value={data.templateId}
          onChange={(e) => updateField('templateId', e.target.value)}
          className="form-select"
        >
          <option value="professional">Professional</option>
          <option value="modern">Modern</option>
          <option value="minimal">Minimal</option>
        </select>
      </div>

      <div className="form-card">
        <h3 className="form-section-title">Your Information</h3>
        <div className="form-group">
          <label htmlFor="senderName">Your Name / Business</label>
          <input
            id="senderName"
            type="text"
            value={data.senderName}
            onChange={(e) => updateField('senderName', e.target.value)}
            placeholder="Acme Corp"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="senderEmail">Email</label>
          <input
            id="senderEmail"
            type="email"
            value={data.senderEmail}
            onChange={(e) => updateField('senderEmail', e.target.value)}
            placeholder="hello@acme.com"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="senderAddress">Address</label>
          <textarea
            id="senderAddress"
            value={data.senderAddress}
            onChange={(e) => updateField('senderAddress', e.target.value)}
            placeholder="123 Business St, City, Country"
            rows={3}
            className="form-textarea"
          />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-section-title">Client Information</h3>
        <div className="form-group">
          <label htmlFor="clientName">Client Name</label>
          <input
            id="clientName"
            type="text"
            value={data.clientName}
            onChange={(e) => updateField('clientName', e.target.value)}
            placeholder="John Doe"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="clientEmail">Email</label>
          <input
            id="clientEmail"
            type="email"
            value={data.clientEmail}
            onChange={(e) => updateField('clientEmail', e.target.value)}
            placeholder="john@example.com"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="clientAddress">Address</label>
          <textarea
            id="clientAddress"
            value={data.clientAddress}
            onChange={(e) => updateField('clientAddress', e.target.value)}
            placeholder="456 Client Ave, City, Country"
            rows={3}
            className="form-textarea"
          />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-section-title">Invoice Details</h3>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="invoiceNumber">Invoice Number</label>
            <input
              id="invoiceNumber"
              type="text"
              value={data.invoiceNumber}
              onChange={(e) => updateField('invoiceNumber', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="currency">Currency</label>
            <select
              id="currency"
              value={data.currency}
              onChange={(e) => updateField('currency', e.target.value)}
              className="form-select"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="invoiceDate">Invoice Date</label>
            <input
              id="invoiceDate"
              type="date"
              value={data.invoiceDate}
              onChange={(e) => updateField('invoiceDate', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              value={data.dueDate}
              onChange={(e) => updateField('dueDate', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
      </div>

      <div className="form-card">
        <div className="form-section-header">
          <h3 className="form-section-title">Line Items</h3>
          <button onClick={addItem} className="btn-add">
            + Add Item
          </button>
        </div>
        <div className="items-list">
          {data.items.map((item) => (
            <div key={item.id} className="item-row">
              <div className="item-field item-description">
                <label>Description</label>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  placeholder="Service or product"
                  className="form-input"
                />
              </div>
              <div className="item-field item-qty">
                <label>Qty</label>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                  min="0"
                  className="form-input"
                />
              </div>
              <div className="item-field item-price">
                <label>Price</label>
                <input
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                  min="0"
                  step="0.01"
                  className="form-input"
                />
              </div>
              <div className="item-field item-total">
                <label>Total</label>
                <input
                  type="text"
                  value={item.total.toFixed(2)}
                  disabled
                  className="form-input"
                />
              </div>
              <div className="item-field item-actions">
                <button
                  onClick={() => removeItem(item.id)}
                  className="btn-remove"
                  disabled={data.items.length === 1}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-card">
        <div className="form-section-header">
          <h3 className="form-section-title">Taxes</h3>
          <button onClick={addTax} className="btn-add">
            + Add Tax
          </button>
        </div>
        {data.taxes.length > 0 ? (
          <div className="taxes-list">
            {data.taxes.map((tax) => (
              <div key={tax.id} className="tax-row">
                <div className="tax-field tax-label">
                  <label>Label</label>
                  <input
                    type="text"
                    value={tax.label}
                    onChange={(e) => updateTax(tax.id, 'label', e.target.value)}
                    placeholder="e.g., VAT, Sales Tax"
                    className="form-input"
                  />
                </div>
                <div className="tax-field tax-rate">
                  <label>Rate (%)</label>
                  <input
                    type="number"
                    value={tax.rate}
                    onChange={(e) => updateTax(tax.id, 'rate', parseFloat(e.target.value) || 0)}
                    min="0"
                    step="0.01"
                    className="form-input"
                  />
                </div>
                <div className="tax-field tax-amount">
                  <label>Amount</label>
                  <input
                    type="text"
                    value={tax.amount.toFixed(2)}
                    disabled
                    className="form-input"
                  />
                </div>
                <div className="tax-field tax-actions">
                  <button
                    onClick={() => removeTax(tax.id)}
                    className="btn-remove"
                    title="Remove tax"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-text">No taxes added</p>
        )}
      </div>

      <div className="form-card">
        <h3 className="form-section-title">Notes</h3>
        <textarea
          value={data.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          placeholder="Additional notes or payment terms..."
          rows={4}
          className="form-textarea"
        />
      </div>
    </div>
  );
};

export default InvoiceForm;

