import { isAdminToken } from './_lib/auth.js';

export default async function handler(req, res) {
  const secret = req.headers.authorization || (req.body ? req.body.secret : null);
  
  if (!isAdminToken(secret)) {
    return res.status(401).json({ error: 'Unauthorized: Admin authentication required.' });
  }

  try {
    // Return success response to trigger client-side deployment & cache sync
    return res.status(200).json({
      status: 'ok',
      message: 'Site updated and published live successfully!',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Deployment error' });
  }
}
