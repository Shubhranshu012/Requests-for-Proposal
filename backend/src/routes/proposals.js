const express = require('express');
const router = express.Router();
const Proposal = require('../../models/proposal');
const { parseProposal } = require('../services/aiService');

router.get('/', async (req, res) => {
  try {
    const { rfpId } = req.query;
    const query = rfpId ? { rfpId } : {};
    const proposals = await Proposal.find(query).populate('rfpId').populate('vendorId');
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.get('/:id', async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id).populate('rfpId').populate('vendorId');
    if (!proposal) return res.status(404).json({ message: 'Proposal not found' });
    res.json(proposal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { rawResponse, attachments, ...otherData } = req.body;
    const parsedData = await parseProposal(rawResponse, attachments || []);
    const proposal = new Proposal({
      ...otherData,
      rawResponse,
      attachments: attachments || [],
      parsedData,
    });
    const newProposal = await proposal.save();
    res.status(201).json(newProposal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.put('/:id', async (req, res) => {
  try {
    const proposal = await Proposal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!proposal) return res.status(404).json({ message: 'Proposal not found' });
    res.json(proposal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    const proposal = await Proposal.findByIdAndDelete(req.params.id);
    if (!proposal) return res.status(404).json({ message: 'Proposal not found' });
    res.json({ message: 'Proposal deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
