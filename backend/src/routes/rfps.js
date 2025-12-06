const express = require('express');
const router = express.Router();
const RFP = require('../../models/rfp');
const Vendor = require('../../models/vendor');
const { structureRFP } = require('../services/aiService');
const emailService = require('../services/emailService');

router.get('/', async (req, res) => {
  try {
    const rfps = await RFP.find().populate('selectedVendors');
    res.json(rfps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const rfp = await RFP.findById(req.params.id).populate('selectedVendors');
    if (!rfp) return res.status(404).json({ message: 'RFP not found' });
    res.json(rfp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.post('/', async (req, res) => {
  try {
    let rfpData = req.body;
    if (req.body.naturalLanguage) {
      rfpData = await structureRFP(req.body.naturalLanguage);
    }
    const rfp = new RFP(rfpData);
    const newRFP = await rfp.save();
    res.status(201).json(newRFP);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const rfp = await RFP.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!rfp) return res.status(404).json({ message: 'RFP not found' });
    res.json(rfp);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    const rfp = await RFP.findByIdAndDelete(req.params.id);
    if (!rfp) return res.status(404).json({ message: 'RFP not found' });
    res.json({ message: 'RFP deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/rfps/:id/send - Send RFP to selected vendors
router.post('/:id/send', async (req, res) => {
  try {
    const rfp = await RFP.findById(req.params.id);
    if (!rfp) return res.status(404).json({ message: 'RFP not found' });

    const { vendorIds } = req.body;
    if (!vendorIds || !Array.isArray(vendorIds)) {
      return res.status(400).json({ message: 'vendorIds must be an array' });
    }

    const vendors = await Vendor.find({ _id: { $in: vendorIds } });
    if (vendors.length !== vendorIds.length) {
      return res.status(400).json({ message: 'Some vendor IDs are invalid' });
    }

    await emailService.sendRFP(rfp, vendors);

    rfp.status = 'sent';
    await rfp.save();

    res.json({ message: 'RFP sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;