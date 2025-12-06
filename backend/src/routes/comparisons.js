const express = require('express');
const router = express.Router();
const Proposal = require('../../models/proposal');
const { compareProposals } = require('../services/aiService');

router.post('/', async (req, res) => {
  try {
    const { proposalIds } = req.body;
    if (!proposalIds || !Array.isArray(proposalIds)) {
      return res.status(400).json({ message: 'proposalIds array is required' });
    }

    const proposals = await Proposal.find({ _id: { $in: proposalIds } }).populate('rfpId').populate('vendorId');
    
    if (proposals.length !== proposalIds.length) {
      return res.status(404).json({ message: 'Some proposals not found' });
    }

    const comparisons = await compareProposals(proposals);
    for (let i = 0; i < proposals.length; i++) {
      proposals[i].aiScore = comparisons[i].aiScore;
      proposals[i].aiRecommendation = comparisons[i].aiRecommendation;
      await proposals[i].save();
    }

    res.json(comparisons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;