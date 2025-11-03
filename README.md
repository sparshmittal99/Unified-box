# Unified Multi-Channel Inbox

A comprehensive CRM-like communication platform aggregating SMS, WhatsApp, Email, and Social Media into a single unified inbox.

## Features

✅ **Multi-Channel Support**: SMS, WhatsApp, Email, Twitter, Facebook
✅ **Unified Inbox**: Kanban-style threaded view
✅ **Real-time Messaging**: Bidirectional communication
✅ **Analytics Dashboard**: Engagement metrics and insights
✅ **Role-Based Access**: Admin/Editor/Viewer permissions
✅ **Contact Management**: Unified profiles with history
✅ **Message Scheduling**: Queue messages for future delivery
✅ **Twilio Integration**: Production-ready SMS/WhatsApp

## Tech Stack

- **Frontend**: Next.js 14+, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: Better Auth
- **Integrations**: Twilio, Resend, Social APIs

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL
- Twilio account

### Installation
```bash
npm install
cp .env.example .env
# Edit .env with your credentials
npx prisma generate
npx prisma db push
npm run dev

Visit http://localhost:3000

Project Structure
/app - Next.js app router pages and API routes

/components - React components

/lib - Utilities and integrations

/prisma - Database schema

API Endpoints
POST /api/messages/send - Send message

GET /api/contacts - List contacts

POST /api/webhooks/twilio - Receive SMS/WhatsApp

GET /api/analytics - Get metrics


---

## 🎯 Next Steps

1. **Copy all code** from this document into the respective files
2. **Install dependencies**: `npm install`
3. **Setup environment**: Configure `.env` with your credentials
4. **Initialize database**: Run `npx prisma db push`
5. **Start development**: Run `npm run dev`
6. **Test Twilio**: Configure webhook URL in Twilio console
7. **Deploy**: Use Vercel or Docker


License
MIT

