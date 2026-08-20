import express, { Response } from 'express';
import { protect, AuthRequest } from '../middleware/authMiddleware';
import Invoice from '../models/Invoice';

const router = express.Router();

router.use(protect);

// Get all invoices
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const invoices = await Invoice.find()
      .populate('customer', 'name mobileNumber')
      .populate('createdBy', 'name')
      .sort({ date: -1 });
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// Create Invoice
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const invoice = new Invoice({
      ...req.body,
      createdBy: req.user._id
    });
    const created = await invoice.save();
    res.status(201).json(created);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to create invoice', error: error.message });
  }
});

export default router;
