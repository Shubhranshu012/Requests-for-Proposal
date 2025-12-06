const mongoose = require('mongoose');

const itemPriceSchema = new mongoose.Schema({
  item: { type: String, required: true },
  price: { type: Number, required: true },
  notes: { type: String }
});

const parsedDataSchema = new mongoose.Schema({
  totalPrice: { type: Number, required: true },
  itemPrices: [itemPriceSchema],
  deliveryTerms: { type: String, required: true },
  paymentTerms: { type: String, required: true },
  warranty: { type: String, required: true },
  additionalConditions: { type: String }
});

const proposalSchema = new mongoose.Schema({
  rfpId: { type: mongoose.Schema.Types.ObjectId, ref: 'RFP', required: true },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  submittedAt: { type: Date, default: Date.now },
  rawResponse: { type: String, required: true },
  parsedData: parsedDataSchema,
  attachments: [{ type: String }],
  aiScore: { type: Number, min: 0, max: 100 },
  aiRecommendation: { type: String },
  status: { type: String, enum: ['parsed', 'reviewed'], default: 'parsed' }
});

module.exports = mongoose.model('Proposal', proposalSchema);