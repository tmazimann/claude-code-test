export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL;

    if (!webhookUrl) {
        console.error('N8N_WEBHOOK_URL environment variable is not set');
        return res.status(500).json({ error: 'Server configuration error' });
    }

    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Forward request to n8n webhook
        const response = await fetch(`${webhookUrl}?message=${encodeURIComponent(message)}`);

        if (!response.ok) {
            throw new Error(`Webhook returned status: ${response.status}`);
        }

        const data = await response.text();

        // Set CORS headers
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Content-Type', 'application/json');

        // Return the webhook response
        if (data) {
            return res.status(200).send(data);
        } else {
            return res.status(200).json({ message: 'Request processed' });
        }

    } catch (error) {
        console.error('Proxy error:', error);
        return res.status(500).json({ error: 'Failed to process request' });
    }
}
