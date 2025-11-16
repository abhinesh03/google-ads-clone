const { validationResult } = require('express-validator');
const Campaign = require('../models/Campaign');

// Get all campaigns for user
exports.getAllCampaigns = async (req, res, next) => {
  try {
    const campaigns = await Campaign.find({ user: req.user.id }).sort('-createdAt');
    
    res.json({
      success: true,
      count: campaigns.length,
      data: campaigns,
    });
  } catch (error) {
    next(error);
  }
};

// Get single campaign
exports.getCampaign = async (req, res, next) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({ message: 'Campaign not found' });
    }

    // Check ownership
    if (campaign.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({
      success: true,
      data: campaign,
    });
  } catch (error) {
    next(error);
  }
};

// Create new campaign
exports.createCampaign = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const campaign = await Campaign.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: campaign,
    });
  } catch (error) {
    next(error);
  }
};

// Update campaign
exports.updateCampaign = async (req, res, next) => {
  try {
    let campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({ message: 'Campaign not found' });
    }

    // Check ownership
    if (campaign.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: campaign,
    });
  } catch (error) {
    next(error);
  }
};

// Delete campaign
exports.deleteCampaign = async (req, res, next) => {
  try {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({ message: 'Campaign not found' });
    }

    // Check ownership
    if (campaign.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await campaign.deleteOne();

    res.json({
      success: true,
      message: 'Campaign deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Update campaign status
exports.updateCampaignStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    
    if (!['active', 'paused', 'ended', 'draft'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    let campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({ message: 'Campaign not found' });
    }

    // Check ownership
    if (campaign.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    campaign.status = status;
    await campaign.save();

    res.json({
      success: true,
      data: campaign,
    });
  } catch (error) {
    next(error);
  }
};