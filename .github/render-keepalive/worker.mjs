const healthUrl = 'https://bed-break-backend.onrender.com/healthcheck';

export default {
    async scheduled(event) {
        const startedAt = Date.now();
        const response = await fetch(healthUrl, {
            headers: { 'Cache-Control': 'no-cache' },
            cache: 'no-store',
            signal: AbortSignal.timeout(100_000),
        });
        await response.body?.cancel();
        if (response.status !== 200)
            throw new Error(`Bed Break health check returned HTTP ${response.status}`);

        console.log(JSON.stringify({
            service: 'bed-break-backend',
            status: response.status,
            scheduledAt: new Date(event.scheduledTime).toISOString(),
            elapsedMs: Date.now() - startedAt,
        }));
    },
};
