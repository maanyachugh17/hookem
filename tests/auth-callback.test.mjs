import assert from 'node:assert/strict'
import { test } from 'node:test'
import { oauthReturnRedirect } from '../lib/auth-callback.ts'

test('Google returns that land on the homepage are sent to the auth callback', () => {
  const redirected = oauthReturnRedirect(new URL('https://www.hookemhacks.com/?code=abc123&state=xyz'))
  assert.equal(redirected?.pathname, '/auth/callback')
  assert.equal(redirected?.searchParams.get('code'), 'abc123')
  assert.equal(redirected?.searchParams.get('state'), 'xyz')
})

test('the auth callback keeps the sign-in code', () => {
  assert.equal(
    oauthReturnRedirect(new URL('https://www.hookemhacks.com/auth/callback?code=abc123')),
    null,
  )
})

test('a failed Google return on the homepage goes back to sign-in', () => {
  const redirected = oauthReturnRedirect(
    new URL('https://www.hookemhacks.com/?error=invalid_request&error_code=bad_oauth_callback'),
  )
  assert.equal(redirected?.pathname, '/login')
  assert.equal(redirected?.searchParams.get('error'), 'google')
})

test('ordinary pages are left alone', () => {
  assert.equal(oauthReturnRedirect(new URL('https://www.hookemhacks.com/')), null)
  assert.equal(oauthReturnRedirect(new URL('https://www.hookemhacks.com/login?error=google')), null)
})
