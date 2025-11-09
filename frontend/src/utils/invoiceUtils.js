export const createEmptyInvoice = () => {
  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(dueDate.getDate() + 30);

  return {
    senderName: '',
    senderEmail: '',
    senderAddress: '',
    clientName: '',
    clientEmail: '',
    clientAddress: '',
    invoiceNumber: `INV-${Date.now()}`,
    invoiceDate: today.toISOString().split('T')[0],
    dueDate: dueDate.toISOString().split('T')[0],
    items: [
      {
        id: '1',
        description: '',
        quantity: 1,
        unitPrice: 0,
        total: 0,
      },
    ],
    taxes: [],
    subTotal: 0,
    total: 0,
    currency: 'USD',
    notes: '',
    templateId: 'professional',
  };
};

