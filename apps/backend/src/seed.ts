import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Customer from './models/Customer';
import Transaction from './models/Transaction';
import User from './models/User';
import { connectDB } from './config/db';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    let admin = await User.findOne({ email: 'admin@vardhman.com' });
    if (!admin) {
      admin = await User.create({
        name: 'Admin User',
        email: 'admin@vardhman.com',
        passwordHash: 'hashed_password123',
        role: 'Admin'
      });
      console.log('Created admin user');
    }

    console.log('Inserting Customers...');
    await Customer.insertMany([
      {
        name: 'Rahul Verma',
        mobileNumber: '9876543210',
        address: '123 MG Road, Indore',
        gender: 'Male',
        email: 'rahul.verma@example.com',
        customerNotes: 'VIP Customer'
      },
      {
        name: 'Priya Sharma',
        mobileNumber: '8765432109',
        address: '45 Vijay Nagar, Indore',
        gender: 'Female',
        email: 'priya.s@example.com'
      },
      {
        name: 'Amit Singh',
        mobileNumber: '7654321098',
        address: '12 Palasia, Indore',
        gender: 'Male'
      }
    ]);

    console.log('Inserting Transactions...');
    await Transaction.insertMany([
      {
        type: 'Income',
        category: 'Sales',
        amount: 5000,
        paymentMode: 'Cash',
        date: new Date(),
        reference: 'REC001',
        remarks: 'PAN Card Registration',
        createdBy: admin._id
      },
      {
        type: 'Expense',
        category: 'Rent',
        amount: 12000,
        paymentMode: 'Bank',
        date: new Date(Date.now() - 86400000 * 2),
        reference: 'TRX12345',
        remarks: 'Office Rent for August',
        createdBy: admin._id
      },
      {
        type: 'Income',
        category: 'Services',
        amount: 1500,
        paymentMode: 'Wallet',
        date: new Date(Date.now() - 86400000 * 1),
        reference: 'PAYTM890',
        remarks: 'Aadhar Update',
        createdBy: admin._id
      }
    ]);

    console.log('Demo data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
