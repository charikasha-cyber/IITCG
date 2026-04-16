import { NextResponse } from 'next/server';
import { connectToDatabase, seedBlogs, seedCaseStudies, seedAdminUser } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'iitcg-secret-key';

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

function verifyToken(request) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1];
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

export async function GET(request) {
  const path = getPath(request);

  try {
    if (path === '/api/health') {
      return NextResponse.json({ status: 'ok', timestamp: new Date().toISOString() }, { headers: corsHeaders() });
    }

    if (path === '/api/blogs') {
      const { db } = await connectToDatabase();
      await seedBlogs();
      const blogs = await db.collection('blogs').find({}).sort({ created_at: -1 }).toArray();
      const sanitized = blogs.map(({ _id, ...rest }) => rest);
      return NextResponse.json({ success: true, data: sanitized }, { headers: corsHeaders() });
    }

    if (path === '/api/case-studies') {
      const { db } = await connectToDatabase();
      await seedCaseStudies();
      const studies = await db.collection('case_studies').find({}).sort({ created_at: -1 }).toArray();
      const sanitized = studies.map(({ _id, ...rest }) => rest);
      return NextResponse.json({ success: true, data: sanitized }, { headers: corsHeaders() });
    }

    if (path === '/api/leads') {
      const { db } = await connectToDatabase();
      const leads = await db.collection('leads').find({}).sort({ created_at: -1 }).toArray();
      const sanitized = leads.map(({ _id, ...rest }) => rest);
      return NextResponse.json({ success: true, data: sanitized }, { headers: corsHeaders() });
    }

    if (path === '/api/contacts') {
      const { db } = await connectToDatabase();
      const contacts = await db.collection('contacts').find({}).sort({ created_at: -1 }).toArray();
      const sanitized = contacts.map(({ _id, ...rest }) => rest);
      return NextResponse.json({ success: true, data: sanitized }, { headers: corsHeaders() });
    }

    return NextResponse.json({ success: true, message: 'IITCG API v2' }, { headers: corsHeaders() });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders() });
  }
}

export async function POST(request) {
  const path = getPath(request);

  try {
    const body = await request.json();

    if (path === '/api/auth/login') {
      const { email, password } = body;
      if (!email || !password) {
        return NextResponse.json({ success: false, error: 'Email and password required' }, { status: 400, headers: corsHeaders() });
      }
      const { db } = await connectToDatabase();
      await seedAdminUser();
      const user = await db.collection('users').findOne({ email });
      if (!user || user.password !== password) {
        return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401, headers: corsHeaders() });
      }
      const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
      return NextResponse.json({ success: true, token, user: { id: user.id, email: user.email, role: user.role } }, { headers: corsHeaders() });
    }

    if (path === '/api/leads') {
      const { name, email, company, phone, service, message } = body;
      if (!name || !email) {
        return NextResponse.json({ success: false, error: 'Name and email are required' }, { status: 400, headers: corsHeaders() });
      }
      const { db } = await connectToDatabase();
      const lead = {
        id: uuidv4(),
        name, email,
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
        return NextResponse.json({ success: false, error: 'Name, email, and message are required' }, { status: 400, headers: corsHeaders() });
      }
      const { db } = await connectToDatabase();
      const contact = {
        id: uuidv4(),
        name, email,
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
        return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400, headers: corsHeaders() });
      }
      const { db } = await connectToDatabase();
      const subscriber = { id: uuidv4(), email, created_at: new Date() };
      await db.collection('newsletter').insertOne(subscriber);
      return NextResponse.json({ success: true, data: { id: subscriber.id } }, { status: 201, headers: corsHeaders() });
    }

    if (path === '/api/blogs') {
      const decoded = verifyToken(request);
      if (!decoded) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401, headers: corsHeaders() });
      }
      const { title, excerpt, content, category, author } = body;
      if (!title || !excerpt) {
        return NextResponse.json({ success: false, error: 'Title and excerpt required' }, { status: 400, headers: corsHeaders() });
      }
      const { db } = await connectToDatabase();
      const blog = {
        id: uuidv4(),
        title, excerpt,
        content: content || '',
        category: category || 'General',
        author: author || 'IITCG Team',
        readTime: '5 min read',
        created_at: new Date(),
      };
      await db.collection('blogs').insertOne(blog);
      return NextResponse.json({ success: true, data: { id: blog.id } }, { status: 201, headers: corsHeaders() });
    }

    if (path === '/api/case-studies') {
      const decoded = verifyToken(request);
      if (!decoded) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401, headers: corsHeaders() });
      }
      const { title, client, industry, challenge, solution, results, technologies } = body;
      if (!title || !client) {
        return NextResponse.json({ success: false, error: 'Title and client required' }, { status: 400, headers: corsHeaders() });
      }
      const { db } = await connectToDatabase();
      const study = {
        id: uuidv4(),
        title, client,
        industry: industry || '',
        challenge: challenge || '',
        solution: solution || '',
        results: results || '',
        technologies: technologies || [],
        created_at: new Date(),
      };
      await db.collection('case_studies').insertOne(study);
      return NextResponse.json({ success: true, data: { id: study.id } }, { status: 201, headers: corsHeaders() });
    }

    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404, headers: corsHeaders() });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders() });
  }
}

export async function DELETE(request) {
  const path = getPath(request);

  try {
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401, headers: corsHeaders() });
    }

    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400, headers: corsHeaders() });
    }

    const { db } = await connectToDatabase();

    if (path === '/api/blogs') {
      await db.collection('blogs').deleteOne({ id });
      return NextResponse.json({ success: true, message: 'Blog deleted' }, { headers: corsHeaders() });
    }

    if (path === '/api/case-studies') {
      await db.collection('case_studies').deleteOne({ id });
      return NextResponse.json({ success: true, message: 'Case study deleted' }, { headers: corsHeaders() });
    }

    if (path === '/api/leads') {
      await db.collection('leads').deleteOne({ id });
      return NextResponse.json({ success: true, message: 'Lead deleted' }, { headers: corsHeaders() });
    }

    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404, headers: corsHeaders() });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders() });
  }
}
