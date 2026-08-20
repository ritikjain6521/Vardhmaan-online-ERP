import express, { Response } from 'express';
import { protect, AuthRequest } from '../middleware/authMiddleware';
import Transaction from '../models/Transaction';

const router = express.Router();

router.use(protect);

// Get Accounting Dashboard Summary
router.get('/summary', async (req: AuthRequest, res: Response) => {
  try {
    const transactions = await Transaction.find();
    
    let cashInHand = 0;
    let bankBalance = 0;
    let walletBalance = 0;
    
    let monthlyIncome = 0;
    let monthlyExpense = 0;

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    transactions.forEach(txn => {
      // Calculate Balances
      if (txn.paymentMode === 'Cash') {
        if (txn.type === 'Income') cashInHand += txn.amount;
        if (txn.type === 'Expense') cashInHand -= txn.amount;
      }
      if (txn.paymentMode === 'Bank') {
        if (txn.type === 'Income') bankBalance += txn.amount;
        if (txn.type === 'Expense') bankBalance -= txn.amount;
      }
      if (txn.paymentMode === 'Wallet') {
        if (txn.type === 'Income' || txn.type === 'Kiosk Settlement') walletBalance += txn.amount;
        if (txn.type === 'Expense') walletBalance -= txn.amount;
      }

      // Calculate Monthly Profit/Loss
      const txnDate = new Date(txn.date);
      if (txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear) {
        if (txn.type === 'Income') monthlyIncome += txn.amount;
        if (txn.type === 'Expense') monthlyExpense += txn.amount;
      }
    });

    res.json({
      cashInHand,
      bankBalance,
      walletBalance,
      monthlyIncome,
      monthlyExpense,
      monthlyProfit: monthlyIncome - monthlyExpense
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// Get Ledger (Transactions List)
router.get('/ledger', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    
    const query: any = {};
    if (req.query.type) query.type = req.query.type;
    if (req.query.paymentMode) query.paymentMode = req.query.paymentMode;

    const transactions = await Transaction.find(query)
      .populate('createdBy', 'name')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ date: -1 });

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// Create Transaction
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const transaction = new Transaction({
      ...req.body,
      createdBy: req.user._id
    });
    const created = await transaction.save();
    res.status(201).json(created);
  } catch (error: any) {
    res.status(400).json({ message: 'Failed to create transaction', error: error.message });
  }
});

export default router;
