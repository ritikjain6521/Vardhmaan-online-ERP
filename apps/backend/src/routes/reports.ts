import express, { Response } from 'express';
import { protect, AuthRequest } from '../middleware/authMiddleware';
import ServiceApplication from '../models/ServiceApplication';
import Transaction from '../models/Transaction';
import Customer from '../models/Customer';

const router = express.Router();
router.use(protect);

router.get('/overview', async (req: AuthRequest, res: Response) => {
  try {
    // Monthly revenue for last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const monthlyRevenue = await Transaction.aggregate([
      { $match: { type: 'Income', date: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$date' }, month: { $month: '$date' } },
          revenue: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const revenueChartData = monthlyRevenue.map((m) => ({
      month: MONTHS[m._id.month - 1],
      revenue: m.revenue,
    }));

    // Services by type
    const servicesByType = await ServiceApplication.aggregate([
      { $group: { _id: '$serviceType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
    ]);

    // Services by status
    const servicesByStatus = await ServiceApplication.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // KPI totals
    const [totalCustomers, totalApplications, totalRevenue] = await Promise.all([
      Customer.countDocuments(),
      ServiceApplication.countDocuments(),
      Transaction.aggregate([
        { $match: { type: 'Income' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]).then((r) => r[0]?.total || 0),
    ]);

    // Recent Activity (last 5 applications)
    const recentActivity = await ServiceApplication.find()
      .populate('customer', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    // Wallet Balance
    const walletTransactions = await Transaction.find({ paymentMode: 'Wallet' });
    let walletBalance = 0;
    walletTransactions.forEach(txn => {
      if (txn.type === 'Income' || txn.type === 'Kiosk Settlement') walletBalance += txn.amount;
      if (txn.type === 'Expense') walletBalance -= txn.amount;
    });

    res.json({
      revenueChartData,
      servicesByType: servicesByType.map((s) => ({ name: s._id, value: s.count })),
      servicesByStatus: servicesByStatus.map((s) => ({ name: s._id, value: s.count })),
      kpis: { totalCustomers, totalApplications, totalRevenue, walletBalance },
      recentActivity,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

export default router;
