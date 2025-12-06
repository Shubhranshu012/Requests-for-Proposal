const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

async function structureRFP(naturalLanguage) {

  const prompt = `
Parse the following natural language description into a structured RFP (Request for Proposal) object. Extract the following fields if present:
- title: A concise title for the RFP
- description: A detailed description
- requirements: An array of objects, each with:
  - item: The item name
  - quantity: Number required
  - specifications: Detailed specs
  - unitPrice: Optional unit price
- totalBudget: Total budget amount
- deliveryDeadline: Date in ISO format (e.g., 2023-12-31T00:00:00.000Z)
- paymentTerms: Payment terms description
- warranty: Warranty details

Return only valid JSON matching this structure. If a field is not mentioned, omit it or set to null.

Natural Language: ${naturalLanguage}
`;

  try {
    const result = await model.generateContent(prompt);
    let content = result.response.text().trim();
    if (content.startsWith('```json')) {
      content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (content.startsWith('```')) {
      content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    return JSON.parse(content);
  } catch (error) {
    throw new Error('Failed to structure RFP');
  }
}

async function parseProposal(rawEmailText, attachments = []) {
  
  const attachmentsText = attachments.join('\n\n');
  const fullText = `${rawEmailText}\n\nAttachments:\n${attachmentsText}`;

  const prompt = `
Parse the following proposal text (including attachments) into structured data. Extract:
- totalPrice: Total proposed price
- itemPrices: Array of objects with:
  - item: Item name
  - price: Price for the item
  - notes: Any additional notes
- deliveryTerms: Delivery terms description
- paymentTerms: Payment terms description
- warranty: Warranty details
- additionalConditions: Any other conditions or notes

Return only valid JSON matching this structure. If a field is not present, omit it or set to null.

Proposal Text: ${fullText}
`;

  try {
    const result = await model.generateContent(prompt);
    let content = result.response.text().trim();
    if (content.startsWith('```json')) {
      content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (content.startsWith('```')) {
      content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    const parsed = JSON.parse(content);

    if (parsed.totalPrice && typeof parsed.totalPrice === 'string') {
      parsed.totalPrice = parseFloat(parsed.totalPrice.replace(/[$,]/g, ''));
    }
    if (parsed.itemPrices && Array.isArray(parsed.itemPrices)) {
      parsed.itemPrices = parsed.itemPrices.map(item => ({
        ...item,
        price: typeof item.price === 'string' ? parseFloat(item.price.replace(/[$,]/g, '')) : item.price
      }));
    }

    return parsed;
  } catch (error) {
    throw new Error('Failed to parse proposal');
  }
}

async function compareProposals(proposalsArray) {
  const proposalsText = proposalsArray.map((p, i) => `Proposal ${i + 1}: ${JSON.stringify(p.parsedData)}`).join('\n\n');

  const prompt = `
Compare the following proposals and provide a score (0-100) and recommendation for each. Consider factors like total price, item prices, delivery terms, payment terms, warranty, and additional conditions. Lower scores for higher prices, better scores for favorable terms.

For each proposal, return:
- aiScore: Number 0-100
- aiRecommendation: Brief explanation

Return an array of objects matching this structure.

Proposals: ${proposalsText}
`;

  try {
    const result = await model.generateContent(prompt);
    let content = result.response.text().trim();
    if (content.startsWith('```json')) {
      content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (content.startsWith('```')) {
      content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    return JSON.parse(content);
  } catch (error) {
    throw new Error('Failed to compare proposals');
  }
}

module.exports = {
  structureRFP,
  parseProposal,
  compareProposals,
};