
export default async function handler(req, res) {
    // Allow GET requests only
    if (req.method !== 'GET') {
        return res.status(405).json({
            success: false,
            error: 'Method not allowed. Use GET.',
        });
    }

    try {
        const scriptUrl = process.env.KSL_SHEETS_API_URL;

        if (!scriptUrl) {
            return res.status(500).json({
                success: false,
                error: 'KSL_SHEETS_API_URL is not configured in Vercel.',
            });
        }

        // Ask Google Apps Script for the Fixtures tab
        const url = new URL(scriptUrl);
        url.searchParams.set('action', 'fixtures');

        const response = await fetch(url.toString(), {
            method: 'GET',
            redirect: 'follow',
            headers: {
                Accept: 'application/json',
            },
            cache: 'no-store',
        });

        if (!response.ok) {
            throw new Error(`Google Apps Script returned ${response.status}`);
        }

        const data = await response.json();

        if (!data || !Array.isArray(data.fixtures)) {
            throw new Error(
                data?.error || 'Invalid response. Expected a fixtures array.'
            );
        }

        return res.status(200).json({
            success: true,
            fixtures: data.fixtures,
        });
    } catch (error) {
        console.error('KSL fixtures API error:', error);

        return res.status(500).json({
            success: false,
            error: error.message || 'Unable to load fixtures.',
        });
    }
}
