import { MongoClient } from 'mongodb';

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME || 'iitcg';

let cachedClient = null;
let cachedDb = null;

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(MONGO_URL);
  await client.connect();
  const db = client.db(DB_NAME);

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

export async function seedBlogs() {
  const { db } = await connectToDatabase();
  const blogsCollection = db.collection('blogs');
  const count = await blogsCollection.countDocuments();

  if (count === 0) {
    const blogs = [
      {
        id: 'blog-1',
        title: 'How AI is Reshaping Enterprise Architecture in 2025',
        excerpt: 'Discover how generative AI and intelligent automation are fundamentally changing the way enterprises design and deploy their technology infrastructure.',
        category: 'AI',
        author: 'IITCG Team',
        readTime: '5 min read',
        created_at: new Date('2025-05-15')
      },
      {
        id: 'blog-2',
        title: 'The Future of Cloud-Native Development',
        excerpt: 'Kubernetes, serverless, and microservices are evolving rapidly. Here is what your organization needs to know about building cloud-native applications at scale.',
        category: 'Cloud',
        author: 'IITCG Team',
        readTime: '7 min read',
        created_at: new Date('2025-04-28')
      },
      {
        id: 'blog-3',
        title: 'DevSecOps: Security as a First-Class Citizen',
        excerpt: 'Why integrating security into your CI/CD pipeline from day one is no longer optional, and how to implement it effectively across your organization.',
        category: 'DevOps',
        author: 'IITCG Team',
        readTime: '6 min read',
        created_at: new Date('2025-04-10')
      },
      {
        id: 'blog-4',
        title: 'Travel Technology: Next-Gen Booking Engines',
        excerpt: 'How AI-powered booking engines are transforming the travel industry with personalized recommendations and dynamic pricing strategies.',
        category: 'Travel',
        author: 'IITCG Team',
        readTime: '4 min read',
        created_at: new Date('2025-03-22')
      },
      {
        id: 'blog-5',
        title: 'Building Scalable Data Pipelines with Modern Tools',
        excerpt: 'A comprehensive guide to designing data pipelines that handle petabytes of data while maintaining real-time processing capabilities.',
        category: 'Data',
        author: 'IITCG Team',
        readTime: '8 min read',
        created_at: new Date('2025-03-05')
      },
      {
        id: 'blog-6',
        title: 'Education Technology: Bridging the Digital Divide',
        excerpt: 'How emerging technologies are creating more accessible, personalized, and effective learning experiences across the globe.',
        category: 'Education',
        author: 'IITCG Team',
        readTime: '5 min read',
        created_at: new Date('2025-02-18')
      }
    ];

    await blogsCollection.insertMany(blogs);
  }
}
