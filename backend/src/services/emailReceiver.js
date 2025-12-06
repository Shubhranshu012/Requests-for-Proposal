const imaps = require('imap-simple');
const { simpleParser } = require('mailparser');
const { parseProposal } = require('./aiService');
const Proposal = require('../../models/proposal');
const RFP = require('../../models/rfp');
const Vendor = require('../../models/vendor');

const config = {
  imap: {
    user: process.env.IMAP_USER,
    password: process.env.IMAP_PASS,
    host: process.env.IMAP_HOST,
    port: Number(process.env.IMAP_PORT),
    tls: true,
    authTimeout: 3000,
    tlsOptions: { rejectUnauthorized: false }
  },
};

async function checkForNewEmails() {
  try {
    const connection = await imaps.connect(config);

    await connection.openBox('INBOX');

    const searchCriteria = ['UNSEEN'];
    const fetchOptions = {
      bodies: ['HEADER', 'TEXT', ''],
      markSeen: true,
    };

    const messages = await connection.search(searchCriteria, fetchOptions);

    for (const message of messages) {
      const all = message.parts.find(part => part.which === '');
      const id = message.attributes.uid;
      const idHeader = 'Imap-Id: ' + id + '\r\n';

      const email = await simpleParser(idHeader + all.body);
      if (!email.subject) {
        continue;
      }

      const subjectMatch = email.subject.match(/Proposal for (.+)/);
      if (!subjectMatch) {
        continue;
      }
      const rfpTitle = subjectMatch[1].trim();


      const rfp = await RFP.findOne({ title: rfpTitle });
      if (!rfp) continue;

      const vendor = await Vendor.findOne({ email: email.from.value[0].address });
      if (!vendor) continue;

      if (!rfp.selectedVendors.includes(vendor._id)) continue;

      const attachments = email.attachments ? email.attachments.map(att => att.text || att.content.toString()) : [];
      const parsedData = await parseProposal(email.text, attachments);


      const proposal = new Proposal({
        rfpId: rfp._id,
        vendorId: vendor._id,
        rawResponse: email.text,
        parsedData,
        attachments: attachments,
      });

      await proposal.save();
    }

    connection.end();
  } catch (error) {
  }
}

// Function to start polling
function startEmailPolling(interval = 60000) { // 1 minute default
  setInterval(checkForNewEmails, interval);
}

module.exports = {
  checkForNewEmails,
  startEmailPolling,
};