import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Customer from './models/Customer';
import Transaction from './models/Transaction';
import Invoice from './models/Invoice';
import Project from './models/Project';
import Task from './models/Task';
import ServiceApplication from './models/ServiceApplication';
import { connectDB } from './config/db';

dotenv.config();

const clearData = async () => {
  try {
    await connectDB();

    console.log('Clearing all demo data...');
    await Customer.deleteMany({});
    await Transaction.deleteMany({});
    await Invoice.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});
    await ServiceApplication.deleteMany({});

    console.log('Demo data cleared successfully! Fresh start ready.');
    process.exit(0);
  } catch (error) {
    console.error('Error clearing data:', error);
    process.exit(1);
  }
};

clearData();
