import { NextResponse } from 'next/server';
import { connectToDatabase, seedBlogs } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

function getPath(request) {
  const url = new URL(request.url);
  return url.pathname;
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

export async function GET(request) {
  const path = getPath(request);

  try {
    if (path === '/api/blogs') {
      const { db } = await connectToDatabase();
      await seedBlogs();
      const blogs = await db.collection('blogs').find({}).sort({ created_at: -1 }).toArray();
      const sanitized = blogs.map(({ _id, ...rest }) => rest);
      return NextResponse.json({ success: true, data: sanitized }, { headers: corsHeaders() });
    }

    if (path === '/api/health') {
      return NextResponse.json({ status: 'ok', timestamp: new Date().toISOString() }, { headers: corsHeaders() });
    }

    if (path === '/api/leads') {
      const { db } = await connectToDatabase();
      const leads = await db.collection('leads').find({}).sort({ created_at: -1 }).toArray();
      const sanitized = leads.map(({ _id, ...rest }) => rest);
      return NextResponse.json({ success: true, data: sanitized }, { headers: corsHeaders() });
    }

    return NextResponse.json({ success: true, message: 'IITCG API' }, { headers: corsHeaders() });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders() });
  }
}

export async function POST(request) {
  const path = getPath(request);

  try {
    const body = await request.json();

    if (path === '/api/leads') {
      const { name, email, company, phone, service, message } = body;
      if (!name || !email) {
        return NextResponse.json(
          { success: false, error: 'Name and email are required' },
          { status: 400, headers: corsHeaders() }
        );
      }
      const { db } = await connectToDatabase();
      const lead = {
        id: uuidv4(),
        name,
        email,
        company: company || '',
        phone: phone || '',
        service: service || '',
        message: message || '',
        source: 'website',
        created_at: new Date(),
      };
      await db.collection('leads').insertOne(lead);
      return NextResponse.json({ success: true, data: { id: lead.id } }, { status: 201, headers: corsHeaders() });
    }

    if (path === '/api/contact') {
      const { name, email, company, message } = body;
      if (!name || !email || !message) {
        return NextResponse.json(
          { success: false, error: 'Name, email, and message are required' },
          { status: 400, headers: corsHeaders() }
        );
      }
      const { db } = await connectToDatabase();
      const contact = {
        id: uuidv4(),
        name,
        email,
        company: company || '',
        message,
        created_at: new Date(),
      };
      await db.collection('contacts').insertOne(contact);
      return NextResponse.json({ success: true, data: { id: contact.id } }, { status: 201, headers: corsHeaders() });
    }

    if (path === '/api/newsletter') {
      const { email } = body;
      if (!email) {
        return NextResponse.json(
          { success: false, error: 'Email is required' },
          { status: 400, headers: corsHeaders() }
        );
      }
      const { db } = await connectToDatabase();
      const subscriber = {
        id: uuidv4(),
        email,
        created_at: new Date(),
      };
      await db.collection('newsletter').insertOne(subscriber);
      return NextResponse.json({ success: true, data: { id: subscriber.id } }, { status: 201, headers: corsHeaders() });
    }

    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404, headers: corsHeaders() });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders() });
  }
}
