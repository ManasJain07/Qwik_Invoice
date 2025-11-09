const API_BASE_URL = '/api';

export const loadInvoices = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/invoices`);
    if (!response.ok) {
      throw new Error('Failed to load invoices');
    }
    return await response.json();
  } catch (error) {
    console.error('Error loading invoices:', error);
    throw error;
  }
};

export const loadInvoice = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/invoices/${id}`);
    if (!response.ok) {
      throw new Error('Failed to load invoice');
    }
    return await response.json();
  } catch (error) {
    console.error('Error loading invoice:', error);
    throw error;
  }
};

export const saveInvoice = async (id, invoiceData) => {
  try {
    const url = id 
      ? `${API_BASE_URL}/invoices/${id}`
      : `${API_BASE_URL}/invoices`;
    
    const method = id ? 'PUT' : 'POST';
    
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(invoiceData),
    });
    
    if (!response.ok) {
      throw new Error('Failed to save invoice');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error saving invoice:', error);
    throw error;
  }
};

export const deleteInvoice = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/invoices/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete invoice');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error deleting invoice:', error);
    throw error;
  }
};

