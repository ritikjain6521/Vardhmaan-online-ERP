import express from 'express';
import Borrow from '../models/Borrow';

const router = express.Router();

// Get all borrows
router.get('/', async (req, res) => {
  try {
    const borrows = await Borrow.find().populate('customer').sort({ createdAt: -1 });
    res.json(borrows);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching borrows', error });
  }
});

// Create borrow
router.post('/', async (req, res) => {
  try {
    const { customer, amount, remarks } = req.body;
    const borrow = new Borrow({ customer, amount, remarks });
    await borrow.save();
    res.status(201).json(borrow);
  } catch (error) {
    res.status(500).json({ message: 'Error creating borrow', error });
  }
});

// Update borrow status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const borrow = await Borrow.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!borrow) return res.status(404).json({ message: 'Borrow not found' });
    res.json(borrow);
  } catch (error) {
    res.status(500).json({ message: 'Error updating borrow', error });
  }
});

export default router;
