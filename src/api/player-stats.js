export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({
            success: false,
            error: 'Method not allowed'
        });
    }

    const apiUrl = process.env.KSL_SHEETS_API_URL;

    if (!apiUrl) {
        return res.status(500).json({
            success: false,
            error: 'Google Sheets API URL is not configured'
        });
    }

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Google Sheets API request failed');
        }

        const data = await response.json();

        res.setHeader('Cache-Control', 'no-store');

        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message
        });
    }
}
