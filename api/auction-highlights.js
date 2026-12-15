export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed. Use GET.' });
  }

  const scriptUrl = process.env.KSL_SHEETS_API_URL;
  if (!scriptUrl) {
    return res.status(200).json({
      success: true,
      source: 'workbook-snapshot',
      data: null,
    });
  }

  try {
    const url = new URL(scriptUrl);
    url.searchParams.set('action', 'auction');

    const response = await fetch(url.toString(), {
      method: 'GET',
      redirect: 'follow',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Google Apps Script returned ${response.status}`);
    }

    const payload = await response.json();
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      success: true,
      source: 'live-api',
      data: payload,
    });
  } catch (error) {
    return res.status(200).json({
      success: true,
      source: 'fallback',
      warning: error.message,
      data: null,
    });
  }
}
