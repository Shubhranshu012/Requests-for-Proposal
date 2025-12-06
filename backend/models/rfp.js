const mongoose = require('mongoose');

const requirementSchema = new mongoose.Schema({
  item: { type: String, required: true },
  quantity: { type: Number, required: true },
  specifications: { type: String, required: true },
  unitPrice: { type: Number }
});

const rfpSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  requirements: [requirementSchema],
  totalBudget: { type: Number, required: true },
  deliveryDeadline: { type: Date, required: true },
  paymentTerms: { type: String, required: true },
  warranty: { type: String, required: true },
  status: { type: String, enum: ['draft', 'sent', 'closed'], default: 'draft' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  selectedVendors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' }]
});

module.exports = mongoose.model('RFP', rfpSchema);