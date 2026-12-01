import assert from 'node:assert/strict'
import test from 'node:test'

/** Mirrors marketing gate in applyGojiberryVisitorConsent + route guard. */
function shouldInitGojiberry({ marketing, path }) {
  if (!marketing) return false
  if (path.startsWith('/internal') || path.startsWith('/mockup')) return false
  return true
}

test('Gojiberry does not init without marketing consent', () => {
  assert.equal(shouldInitGojiberry({ marketing: false, path: '/' }), false)
  assert.equal(shouldInitGojiberry({ marketing: false, path: '/cookies' }), false)
})

test('Gojiberry inits on public routes when marketing is granted', () => {
  assert.equal(shouldInitGojiberry({ marketing: true, path: '/' }), true)
  assert.equal(shouldInitGojiberry({ marketing: true, path: '/privacy' }), true)
})

test('Gojiberry is skipped on internal and mockup routes', () => {
  assert.equal(
    shouldInitGojiberry({ marketing: true, path: '/internal/planner' }),
    false,
  )
  assert.equal(
    shouldInitGojiberry({ marketing: true, path: '/mockup/motion' }),
    false,
  )
})