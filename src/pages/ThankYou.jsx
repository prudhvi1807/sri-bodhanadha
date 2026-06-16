import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';

const ThankYou = () => {
  const location = useLocation();
  
  // Retrieve the transaction details from router state
  const {
    name = 'Devotee',
    phone = 'N/A',
    address = 'N/A',
    amount = 0,
    peopleFed = 0,
    paymentId = 'N/A',
    receiptNumber = `REC-${Date.now().toString().slice(-6)}`,
    purpose = 'Annadanam',
    date = new Date().toLocaleDateString('en-IN'),
    time = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })
  } = location.state || {};

  const getWhatsAppUrl = () => {
    const msg = `🙏 Annadanam Donation Completed

Name: ${name}

Phone: ${phone}

Address: ${address}

Plan: ${peopleFed ? `Feed ${peopleFed} People` : purpose}

Amount: ₹${amount}

Payment ID: ${paymentId}

Status: Payment Successful ✅

Thank you for supporting Annadanam.`;

    return `https://wa.me/919391264337?text=${encodeURIComponent(msg)}`;
  };

  useEffect(() => {
    // Attempt automatic redirect on page load
    const url = getWhatsAppUrl();
    try {
      const newTab = window.open(url, '_blank');
      if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
        console.log("Automatic WhatsApp popup was blocked by browser policies.");
      }
    } catch (e) {
      console.error("Error attempting to auto-open WhatsApp:", e);
    }
  }, []);

  const handleManualWhatsApp = () => {
    window.open(getWhatsAppUrl(), '_blank');
  };

  const handleDownloadReceipt = () => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // 1. Header & Trust Details
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(20);
      doc.setTextColor(30, 58, 138); // Deep Blue (#1E3A8A)
      doc.text("Sri Sadguru Bodhananda Swami Charitable Trust", 105, 25, { align: "center" });

      doc.setFontSize(9);
      doc.setFont("Helvetica", "normal");
      doc.setTextColor(90, 99, 118); // Muted gray (#5A6376)
      doc.text("Regd. No. 233/2006", 105, 31, { align: "center" });
      doc.text("Ambadipeta, Nandigama Mandal, Krishna District, Andhra Pradesh", 105, 36, { align: "center" });
      doc.text("Phone: +91 93912 64337", 105, 41, { align: "center" });

      // Saffron colored horizontal line separator
      doc.setDrawColor(249, 115, 22); // Saffron (#F97316)
      doc.setLineWidth(1);
      doc.line(15, 47, 195, 47);

      // 2. Receipt Title
      doc.setFontSize(15);
      doc.setFont("Helvetica", "bold");
      doc.setTextColor(30, 58, 138);
      doc.text("DONATION RECEIPT", 105, 58, { align: "center" });

      // 3. Details Container Box (height expanded to 90 to fit 9 rows)
      doc.setDrawColor(232, 224, 216); // Muted border (#E8E0D8)
      doc.setFillColor(255, 250, 245); // Warm background (#FFFAF5)
      doc.rect(15, 66, 180, 90, 'FD');

      // 4. Receipt Grid Content
      doc.setFontSize(11);
      doc.setTextColor(26, 26, 46); // Main text (#1A1A2E)

      const labelsX = 25;
      const valuesX = 75;
      let currentY = 76;
      const rowHeight = 9;

      const receiptRows = [
        { label: "Receipt Number:", value: receiptNumber },
        { label: "Donation Date:", value: date },
        { label: "Donor Name:", value: name },
        { label: "Donor Address:", value: address },
        { label: "Mobile Number:", value: phone },
        { label: "Purpose:", value: purpose },
        { label: "Donation Amount:", value: `INR ${amount.toLocaleString('en-IN')}.00` },
        { label: "Razorpay Payment ID:", value: paymentId },
        { label: "Payment Status:", value: "Paid Successfully" }
      ];

      receiptRows.forEach((row) => {
        doc.setFont("Helvetica", "bold");
        doc.text(row.label, labelsX, currentY);
        doc.setFont("Helvetica", "normal");
        doc.text(row.value, valuesX, currentY);
        currentY += rowHeight;
      });

      // 5. Thank you message and seal space
      doc.setFontSize(12);
      doc.setFont("Helvetica", "bolditalic");
      doc.setTextColor(249, 115, 22);
      doc.text("Thank you for supporting Annadanam.", 105, 168, { align: "center" });
      
      doc.setFontSize(10);
      doc.setFont("Helvetica", "normal");
      doc.setTextColor(90, 99, 118);
      doc.text("Your contribution helps provide food to devotees, pilgrims, visitors, and people in need.", 105, 174, { align: "center" });

      // Seal / Signatory area
      doc.setDrawColor(232, 224, 216);
      doc.line(125, 215, 185, 215);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(30, 58, 138);
      doc.text("Authorised Signatory", 155, 220, { align: "center" });
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(90, 99, 118);
      doc.text("Sri Sadguru Bodhananda Swami Trust", 155, 224, { align: "center" });

      // 6. System generated footer notice (Without the tax exemption text line)
      doc.setFontSize(8);
      doc.text("This is an electronically generated receipt, valid without physical seal/signature.", 105, 255, { align: "center" });

      // Save the generated document
      doc.save(`Receipt-${paymentId}.pdf`);
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      alert("Error generating PDF receipt. Please contact the trust administration.");
    }
  };

  return (
    <div className="page-enter" style={{ background: 'var(--background-alt)', minHeight: '80vh', display: 'flex', alignItems: 'center', padding: '4rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="glass-card" style={{ maxWidth: '600px', width: '100%', padding: '3.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1.5rem', animation: 'pulse 2s infinite' }}>🙏</div>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--secondary)', marginBottom: '1rem' }}>Thank You For Supporting Annadanam</h2>
          <div className="section-divider"></div>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Your contribution helps provide food to devotees, pilgrims, visitors, and people in need.
          </p>

          <div style={{ background: 'var(--background-warm)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem', marginBottom: '2.5rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', borderBottom: '1px dashed var(--border)', paddingBottom: '0.75rem' }}>
              <span style={{ fontWeight: '500', color: 'var(--text-muted)' }}>Donor Name:</span>
              <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{name}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', borderBottom: '1px dashed var(--border)', paddingBottom: '0.75rem' }}>
              <span style={{ fontWeight: '500', color: 'var(--text-muted)' }}>Donation Amount:</span>
              <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1.2rem' }}>₹{amount.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '500', color: 'var(--text-muted)' }}>Payment ID:</span>
              <span style={{ fontFamily: 'monospace', fontWeight: '600', color: 'var(--text-main)' }}>{paymentId}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px dashed var(--border)', paddingBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Opening WhatsApp automatically... If it did not open, click the button below to send details to the trust:
            </p>
            <button 
              className="btn" 
              onClick={handleManualWhatsApp}
              style={{
                background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                color: 'white',
                boxShadow: '0 4px 15px rgba(37, 211, 102, 0.35)',
                width: '100%',
                maxWidth: '400px',
                padding: '0.85rem 2rem',
                borderRadius: '9999px',
                fontWeight: '600',
                cursor: 'pointer',
                border: 'none',
                fontFamily: "'Outfit', sans-serif"
              }}
            >
              📱 Send Donation Details on WhatsApp
            </button>
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={handleDownloadReceipt}>
              Download Receipt
            </button>
            <Link to="/" className="btn btn-secondary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
