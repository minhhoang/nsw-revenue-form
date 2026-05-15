# Revenue NSW Enquiry Form

A simple customer-facing enquiry form built with React, Redux Toolkit, React Hook Form, and Zod.

## Features

- Customer enquiry form with required contact fields
- React Hook Form for form state
- Zod schema validation
- Redux Toolkit slice for submitted enquiry data
- Session storage persistence for the current browser session
- Submitted details view after successful submission

## Run locally

```bash
npm install
npm run dev
```

## Solution architecture

```mermaid
flowchart LR
  User[Customer] --> App[App.jsx]
  App --> Form[EnquiryForm.jsx]
  Form --> RHF[React Hook Form]
  RHF --> Zod[Zod validation]
  Zod -->|Valid submit| Dispatch[dispatch submitEnquiry]
  Dispatch --> Slice[Redux Toolkit enquiry slice]
  Slice --> Store[Redux store]
  Store --> Session[sessionStorage]
  Store --> App
  App --> Summary[EnquirySummary.jsx]
  Session -->|Hydrate on reload| Store

```

### Key files

- `src/App.jsx` - form UI, validation schema, submission and summary view
- `src/components/EnquiryForm.jsx` - customer form and Zod validation schema
- `src/components/EnquirySummary.jsx` - submitted enquiry details view
- `src/features/enquiry/enquirySlice.js` - Redux Toolkit slice for enquiry state
- `src/store.js` - Redux store setup and session storage persistence
- `src/main.jsx` - React app bootstrapped with the Redux provider
