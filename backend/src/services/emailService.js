const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: Number(process.env.EMAIL_PORT) === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function sendRFP(rfp, vendors) {
  const requirementsText = rfp.requirements.map(req =>
    `- ${req.item}: Quantity ${req.quantity}, Specs: ${req.specifications}${req.unitPrice ? `, Unit Price: $${req.unitPrice}` : ''}`
  ).join('\n');

  const emailBody = `
Dear Vendor,

We are pleased to invite you to submit a proposal for the following RFP:

Title: ${rfp.title}

Description: ${rfp.description}

Requirements:
${requirementsText}

Total Budget: $${rfp.totalBudget}
Delivery Deadline: ${new Date(rfp.deliveryDeadline).toLocaleDateString()}
Payment Terms: ${rfp.paymentTerms}
Warranty: ${rfp.warranty}

Please submit your proposal by replying to this email with your pricing and terms.

Best regards,
RFP Management Team
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: vendors.map(v => v.email).join(','),
    subject: `RFP Invitation: ${rfp.title}`,
    text: emailBody,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    throw new Error('Failed to send RFP');
  }
}

module.exports = {
  sendRFP,
};