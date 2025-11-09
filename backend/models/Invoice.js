import mongoose from 'mongoose';

const InvoiceItemSchema = new mongoose.Schema({
  id: { type: String, required: true },
  description: { type: String, default: '' },
  quantity: { type: Number, default: 1 },
  unitPrice: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
});

const TaxSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, default: 'Tax' },
  rate: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const InvoiceSchema = new mongoose.Schema({
  // Sender Info
  senderName: { type: String, default: '' },
  senderEmail: { type: String, default: '' },
  senderAddress: { type: String, default: '' },
  
  // Client Info
  clientName: { type: String, default: '' },
  clientEmail: { type: String, default: '' },
  clientAddress: { type: String, default: '' },
  
  // Invoice Details
  invoiceNumber: { type: String, required: true },
  invoiceDate: { type: String, required: true },
  dueDate: { type: String, required: true },
  
  // Items and Calculations
  items: [InvoiceItemSchema],
  taxes: [TaxSchema],
  subTotal: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  
  // Additional
  currency: { type: String, default: 'USD' },
  notes: { type: String, default: '' },
  templateId: { 
    type: String, 
    enum: ['professional', 'modern', 'minimal'],
    default: 'professional' 
  },
}, {
  timestamps: true,
});

export default mongoose.model('Invoice', InvoiceSchema);

