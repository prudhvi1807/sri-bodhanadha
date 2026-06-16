const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const crypto = require('crypto');
const Razorpay = require('razorpay');

// Load environment variables
dotenv.config();

const app = express();
app.use(cors({
  origin: '*', // In production, replace with your frontend URL
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Global Request Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  if (req.method === 'POST') {
    console.log('Body keys:', Object.keys(req.body));
  }
  next();
});

// Firebase Configuration (Provided by User)
const firebaseConfig = {
  apiKey: "AIzaSyDKVBl20aP9g6tPp_KsUp7MaoREHuig06Y",
  authDomain: "saduguru-36295.firebaseapp.com",
  databaseURL: "https://saduguru-36295-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "saduguru-36295",
  storageBucket: "saduguru-36295.firebasestorage.app",
  messagingSenderId: "980250529470",
  appId: "1:980250529470:web:e192d6c1ac40ebed9ed8ef",
  measurementId: "G-JNEDETGHEJ"
};

// Initialize Firebase
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, doc, setDoc } = require('firebase/firestore');
const { getStorage, ref, uploadBytes } = require('firebase/storage');
const { getDatabase, ref: dbRef, push, set: dbSet } = require('firebase/database');

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const storage = getStorage(firebaseApp);
const rtdb = getDatabase(firebaseApp);

// Initialize Razorpay
// Using live Key ID as requested: rzp_live_T1PcynVlwOS8Kf
const razorpay = new Razorpay({
  key_id: 'rzp_live_T1PcynVlwOS8Kf',
  key_secret: process.env.RAZORPAY_SECRET_KEY
});

// Prepare Collections and Storage Folders
async function initializeFirebaseResources() {
  console.log("Preparing Firebase collections & Storage folders...");

  // 1. Prepare Firestore Collections (Non-blocking)
  const collectionsToPrepare = ['donations', 'gallery', 'events', 'testimonials', 'admins'];
  collectionsToPrepare.forEach(async (colName) => {
    try {
      const placeholderDoc = doc(db, colName, 'placeholder');
      await setDoc(placeholderDoc, {
        description: `This is an initialized collection for ${colName}.`,
        createdAt: new Date().toISOString(),
        isPlaceholder: true
      });
      console.log(`Initialized Firestore collection: ${colName}`);
    } catch (error) {
      console.error(`Firestore collection initialization failed for ${colName}:`, error.message);
    }
  });

  // 2. Prepare Storage Folders by creating a placeholder file (Non-blocking)
  const folders = ['gallery', 'annadanam', 'events', 'guru-photos', 'receipts'];
  folders.forEach(async (folder) => {
    try {
      const placeholderRef = ref(storage, `${folder}/placeholder.txt`);
      const buffer = Buffer.from(`Initialized folder: ${folder}`);
      await uploadBytes(placeholderRef, buffer, { contentType: 'text/plain' });
      console.log(`Initialized Storage folder: ${folder}`);
    } catch (error) {
      console.error(`Storage folder initialization failed for ${folder}:`, error.message);
    }
  });
}

// Call on startup
initializeFirebaseResources().catch(console.error);

// 1. Endpoint to create a Razorpay Order
app.post('/api/payment/order', async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: 'Valid donation amount is required.' });
    }

    // Amount needs to be in paise (e.g. ₹500 = 50000 paise)
    const options = {
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ error: 'Failed to create payment order.' });
  }
});

// Helper: run promise with timeout to prevent hanging on network/permission issues
const runWithTimeout = (promise, ms) => {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`Database operation timed out after ${ms}ms`)), ms))
  ]);
};

// 2. Endpoint to verify Razorpay signature and finalize donation
app.post('/api/payment/verify', async (req, res) => {
  try {
    const {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      name,
      phone,
      address,
      purpose,
      peopleFed,
      amount
    } = req.body;

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing signature verification tokens.' });
    }

    // Verify signature
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_SECRET_KEY);
    hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`);
    const generated_signature = hmac.digest('hex');

    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ error: 'Signature verification failed. Payment is unauthorized.' });
    }

    const donationData = {
      name: name,
      phone: phone,
      address: address || '',
      purpose: purpose || 'Annadanam',
      peopleFed: parseInt(peopleFed, 10) || 0,
      amount: parseFloat(amount) || 0,
      paymentId: razorpay_payment_id,
      status: 'success',
      createdAt: new Date().toISOString()
    };

    // Payment Success
    console.log('Payment Success');

    // Firebase Save Started
    console.log('Firebase Save Started');
    let docRef = null;
    let firestoreSaved = false;
    let rtdbSaved = false;

    // 1. Save to Firestore
    try {
      docRef = await runWithTimeout(addDoc(collection(db, 'donations'), donationData), 4000);
      console.log('Firebase Save Success (Firestore) ID:', docRef.id);
      firestoreSaved = true;
    } catch (dbError) {
      console.error('Firebase Save Failed (Firestore):', dbError.message);
    }

    // 2. Save to Realtime Database
    try {
      const donationsRef = dbRef(rtdb, 'donations');
      const newDonationRef = push(donationsRef);
      await runWithTimeout(dbSet(newDonationRef, donationData), 4000);
      console.log('Firebase Save Success (Realtime Database)');
      rtdbSaved = true;
    } catch (dbError) {
      console.error('Firebase Save Failed (Realtime Database):', dbError.message);
    }

    if (firestoreSaved || rtdbSaved) {
      console.log('Firebase Save Success');
    } else {
      console.log('Firebase Save Failed');
    }

    // Send WhatsApp notification to Trust
    try {
      await sendWhatsAppNotification(donationData);
    } catch (notifyError) {
      console.error('Failed to send WhatsApp notification:', notifyError.message);
    }

    res.json({
      success: true,
      donationId: docRef ? docRef.id : 'offline_fallback',
      receiptNumber: `REC-${razorpay_payment_id.slice(-6).toUpperCase()}`
    });

  } catch (error) {
    console.error('Error during payment verification:', error);
    res.status(500).json({ error: 'Failed to verify payment.' });
  }
});

// Helper: Send WhatsApp Notification to Trust
async function sendWhatsAppNotification(donation) {
  const date = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' });
  const time = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' });

  const message = `🙏 New Annadanam Donation Received

Name: ${donation.name}

Phone: ${donation.phone}

Address: ${donation.address || 'N/A'}

Plan: Feed ${donation.peopleFed} People

Amount: ₹${donation.amount}

Payment ID: ${donation.paymentId}

Date: ${date}

Status: Paid Successfully`;

  const provider = process.env.WHATSAPP_PROVIDER || 'mock';
  const trustPhone = process.env.TRUST_PHONE_NUMBER || '+919391264337';

  console.log(`\n--- WHATSAPP NOTIFICATION TRIGGERED ---`);
  console.log(`Provider: ${provider}`);
  console.log(`To: ${trustPhone}`);
  console.log(`Content:\n${message}\n---------------------------------------\n`);

  if (provider === 'ultramsg') {
    if (!process.env.ULTRAMSG_INSTANCE_ID || !process.env.ULTRAMSG_TOKEN) {
      throw new Error('Missing UltraMsg credentials in environment config.');
    }
    const axios = require('axios');
    const url = `https://api.ultramsg.com/${process.env.ULTRAMSG_INSTANCE_ID}/messages/chat`;
    await axios.post(url, {
      token: process.env.ULTRAMSG_TOKEN,
      to: trustPhone,
      body: message
    });
  } else if (provider !== 'mock') {
    console.warn(`Unsupported WhatsApp provider: ${provider}. Falling back to mock (logs only).`);
  }
}

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
