const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const campaignController = require('../controllers/campaignController');
const authMiddleware = require('../middleware/auth');

// Validation rules
const campaignValidation = [
  body('name').trim().notEmpty().withMessage('Campaign name is required'),
  body('type').isIn(['search', 'display', 'shopping', 'video', 'app', 'performance-max'])
    .withMessage('Invalid campaign type'),
  body('budget.daily').isNumeric().withMessage('Daily budget must be a number'),
  body('startDate').isISO8601().withMessage('Valid start date is required'),
];

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', campaignController.getAllCampaigns);
router.get('/:id', campaignController.getCampaign);
router.post('/', campaignValidation, campaignController.createCampaign);
router.put('/:id', campaignController.updateCampaign);
router.delete('/:id', campaignController.deleteCampaign);
router.patch('/:id/status', campaignController.updateCampaignStatus);

module.exports = router;