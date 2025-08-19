import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL!);

  if (req.method === 'POST') {
    try {
      const { username, firstName, lastName, experience, plan } = req.body;

      // Validasi input
      if (!username || !firstName || !lastName || !experience || !plan) {
        return res.status(400).json({ error: 'All fields are required.' });
      }

      // Masukkan data ke database
      await sql`
        INSERT INTO users_maindata (username, firstName, lastName, experience, plan)
        VALUES (${username}, ${firstName}, ${lastName}, ${experience}, ${plan});
      `;

      return res.status(200).json({ message: 'Data saved successfully!' });
    } catch (error) {
      console.error('Database error (POST):', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
  } else if (req.method === 'GET') {
    try {
      const { username } = req.query;

      if (!username || typeof username !== 'string') {
        return res.status(400).json({ error: 'username parameter is required' });
      }

      // Ambil data dari database
      const [user] = await sql`
        SELECT * FROM users_maindata WHERE username = ${username};
      `;

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      return res.status(200).json(user);
    } catch (error) {
      console.error('Database error (GET):', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Jika metode selain POST/GET digunakan
  res.setHeader('Allow', ['POST', 'GET']);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
