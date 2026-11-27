export default async function handler(req, res) {
    const trainNumber = req.query.number;

    if (!trainNumber) {
        return res.status(400).json({
            error: "Train number is required"
        });
    }

    if (!/^[A-Z0-9]{4,6}$/i.test(trainNumber)) {
        return res.status(400).json({
            error: "Invalid train number"
        });
    }

    const apiKey = process.env.RAILCORE_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "API key is not configured"
        });
    }

    try {
        const response = await fetch(
            `https://ir.railcore.tech/v1/trains/${encodeURIComponent(trainNumber)}/live`,
            {
                headers: {
                    "X-RailCore-Key": apiKey
                }
            }
        );

        const data = await response.json();

        return res.status(response.status).json(data);

    } catch (error) {
        return res.status(500).json({
            error: "Unable to fetch train status"
        });
    }
}