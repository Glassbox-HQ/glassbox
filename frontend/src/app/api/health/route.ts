// Health check endpoint — GET /api/health
// Returns 200 with build info. Used by monitoring and CI.
export async function GET() {
  return Response.json({
    status: 'ok',
    app: 'glassbox-frontend',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
}
