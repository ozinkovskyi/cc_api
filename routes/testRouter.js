const Router = require('express')
const router = new Router()

// Minimal no-auth health endpoint used to exercise the review/deploy
// workflow end-to-end. Returns a static envelope + a server timestamp.
router.get('/ping', (_req, res) => {
  res.json({
    ok: true,
    service: 'cc_api',
    ts: new Date().toISOString(),
  })
})

module.exports = router
