# AI-Powered RFP Management System

A single-user web application that streamlines procurement workflows using AI to create RFPs from natural language, manage vendors, send/receive emails, parse vendor responses, and provide AI-assisted proposal comparisons.

## Project Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or cloud instance like MongoDB Atlas)
- Gmail account with App Password (for email functionality)
- Google Gemini API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rfp-management-system
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your actual values
   npm start
   ```

3. **Frontend Setup** (in a new terminal)
   ```bash
   cd ../frontend
   npm install
   npm start
   ```

### Environment Configuration

Copy `backend/.env.example` to `backend/.env` and fill in:

- **DB_URI**: MongoDB connection string
- **GOOGLE_GEMINI_API_KEY**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
- **EMAIL_HOST/PORT/USER/PASS**: SMTP settings (Gmail example provided)
- **IMAP_HOST/PORT/USER/PASS**: IMAP settings for receiving emails
- **PORT**: Backend server port (default 5000)


### Email Setup
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: Google Account → Security → App passwords
3. Use your Gmail address as EMAIL_USER/IMAP_USER and the App Password as EMAIL_PASS/IMAP_PASS

### Running the Application
1. Start MongoDB service
2. Start backend: `cd backend && npm start`
3. Start frontend: `cd frontend && npm start`
4. Open http://localhost:3000 in your browser

## Tech Stack

### Frontend
- React 19.2.0
- React Router DOM 6.8.0
- Axios 1.13.2

### Backend
- Node.js with Express 5.2.1
- MongoDB with Mongoose 9.0.0
- Google Generative AI (Gemini) 0.21.0
- Nodemailer 7.0.11 (SMTP sending)
- IMAP-simple 5.1.0 & Mailparser 3.6.4 (email receiving)

### Development Tools
- VS Code
- Git

## API Documentation

### RFP Management
- `POST /api/rfps` - Create RFP from natural language
  - Body: `{ "naturalLanguage": "string" }`
  - Response: RFP object with structured data
- `GET /api/rfps` - List all RFPs
- `GET /api/rfps/:id` - Get specific RFP
- `PUT /api/rfps/:id` - Update RFP
- `POST /api/rfps/:id/send` - Send RFP to vendors
  - Body: `{ "vendorIds": ["id1", "id2"] }`

### Vendor Management
- `POST /api/vendors` - Create vendor
- `GET /api/vendors` - List vendors
- `GET /api/vendors/:id` - Get vendor
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor

### Proposal Handling
- `POST /api/proposals` - Create proposal (manual or parsed)
- `GET /api/proposals?rfpId=:id` - Get proposals for RFP
- `GET /api/proposals/:id` - Get specific proposal

### Comparisons
- `POST /api/comparisons` - AI-assisted comparison
  - Body: `{ "proposalIds": ["id1", "id2"] }`
  - Response: Array of scores and recommendations

## How to Use

1. **Create Vendors**: Add vendor details (name, email, contact info)
2. **Create RFP**: Use natural language to describe procurement needs
3. **Send RFP**: Select vendors and send via email
4. **Receive Responses**: System automatically parses incoming emails
5. **Compare Proposals**: Use AI to score and recommend the best vendor

## Decisions & Assumptions

### Key Design Decisions
- **Single-user system**: No authentication required per assignment
- **MongoDB schemas**: Flexible for unstructured RFP data
- **Gemini AI**: Cost-effective with good NLP capabilities
- **Email polling**: 1-minute intervals for new responses
- **Subject matching**: Vendors must reply with "Proposal for [RFP Title]"

### Assumptions
- Vendors will reply to RFP emails with structured proposals
- Email attachments are text-based (PDF parsing not implemented)
- Single Gmail account handles both sending and receiving
- AI parsing handles common proposal formats (tables, lists, free-form text)
- Budget constraints allow for free-tier AI usage

### Limitations
- No multi-user support or real-time collaboration
- Email tracking (opens/clicks) not implemented
- No RFP versioning or approval workflows
- Attachment parsing limited to text content

## AI Tools Usage

### Tools Used During Development
- **ChatGPT**: Initial architecture brainstorming, prompt engineering for AI integration
- **Claude**: Code review and debugging assistance
- **Cursor**: AI-assisted code completion and refactoring

### What They Helped With
- Designing AI prompts for RFP structuring and proposal parsing
- Debugging email parsing logic
- Optimizing React component structure
- Generating boilerplate code for API routes

### Notable Prompts/Approaches
- RFP Creation: "Structure this procurement request into RFP fields: [user input]"
- Proposal Parsing: "Extract pricing, terms, and conditions from this vendor response: [email text]"
- Comparison: "Compare these proposals and recommend the best: [proposal data array]"

### Lessons Learned
- AI excels at structured data extraction from unstructured text
- Prompt engineering is crucial for consistent AI responses
- Combining multiple AI calls (structure → parse → compare) creates powerful workflows
- Error handling for AI failures prevents system crashes

### What Ai i Used
- **Google Gemini**: For RFP generation, proposal parsing, and comparisons
- **ChatGPT**: For development assistance and code generation ( if i reached a point i couldnt solve myself after giving it a good effort of around 1 hr to 2hr)

