import express, { Response } from 'express';
import { protect, AuthRequest } from '../middleware/authMiddleware';
import ServiceApplication from '../models/ServiceApplication';

const router = express.Router();
router.use(protect);

// GET all applications (paginated + search)
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const page   = parseInt(req.query.page  as string) || 1;
    const limit  = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;
    const status = req.query.status as string;
    const type   = req.query.type   as string;

    const query: any = {};
    if (status) query.status = status;
    if (type)   query.serviceType = type;
    if (search) {
      query.$or = [
        { applicationId: { $regex: search, $options: 'i' } },
        { referenceNumber: { $regex: search, $options: 'i' } },
      ];
    }

    const [applications, total] = await Promise.all([
      ServiceApplication.find(query)
        .populate('customer', 'name mobileNumber')
        .populate('assignedTo', 'name')
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 }),
      ServiceApplication.countDocuments(query),
    ]);

    res.json({ applications, page, pages: Math.ceil(total / limit), total });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// GET single application
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const app = await ServiceApplication.findById(req.params.id)
      .populate('customer', 'name mobileNumber address')
      .populate('assignedTo', 'name');
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json(app);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// POST create application
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const application = new ServiceApplication({ ...req.body, createdBy: req.user._id });
    const created = await application.save();
    res.status(201).json(created);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to create application', error: error.message });
  }
});

// PUT update status / details
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const app = await ServiceApplication.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json(app);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to update application', error: error.message });
  }
});

export default router;
