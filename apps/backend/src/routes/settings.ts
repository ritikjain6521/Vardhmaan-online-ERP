import express from 'express';
import Settings from '../models/Settings';

const router = express.Router();

// Get settings
router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching settings' });
  }
});

// Update settings
router.put('/', async (req, res) => {
  try {
    const { shopOwner, contactNumber, socialMediaUrl, logoUrl } = req.body;
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings();
    }
    
    if (shopOwner !== undefined) settings.shopOwner = shopOwner;
    if (contactNumber !== undefined) settings.contactNumber = contactNumber;
    if (socialMediaUrl !== undefined) settings.socialMediaUrl = socialMediaUrl;
    if (logoUrl !== undefined) settings.logoUrl = logoUrl;

    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Error updating settings' });
  }
});

export default router;
