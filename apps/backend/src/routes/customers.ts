import express, { Response } from 'express';
import { protect, authorizeRoles, AuthRequest } from '../middleware/authMiddleware';
import Customer from '../models/Customer';

const router = express.Router();

// Apply protection to all routes
router.use(protect);

// GET all customers (with search & pagination)
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { mobileNumber: { $regex: search, $options: 'i' } },
        { customerId: { $regex: search, $options: 'i' } },
      ];
    }

    const customers = await Customer.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Customer.countDocuments(query);

    res.json({
      customers,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// GET single customer
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// POST create customer
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const customer = new Customer(req.body);
    const createdCustomer = await customer.save();
    res.status(201).json(createdCustomer);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to create customer', error: error.message });
  }
});

// PUT update customer
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to update customer', error: error.message });
  }
});

// DELETE customer (only Admin/Super Admin)
router.delete('/:id', authorizeRoles('Super Admin', 'Admin'), async (req: AuthRequest, res: Response) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json({ message: 'Customer removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

export default router;
