import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL!);

  if (req.method === 'POST') {
    try {
      const { username, firstName, lastName, experience, plan } = req.body;

      // Validasi input
      if (!username || !firstName || !lastName || !experience || !plan) {
        return res.status(400).json({ message: 'Please fill in all fields and select options.' });
      }

      // Insert data into the database
      await sql`
        INSERT INTO users_maindata (username, firstName, lastName, experience, plan)
        VALUES (${username}, ${firstName}, ${lastName}, ${experience}, ${plan});
      `;

      return res.status(200).json({ message: 'Data saved successfully!' });
    } catch (error) {
      console.error('Database error (POST):', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // If method other than POST is used
  res.setHeader('Allow', ['POST']);
  return res.status(405).json({ message: `Method ${req.method} not allowed` });
}
