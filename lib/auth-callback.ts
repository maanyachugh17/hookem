/** Supabase returns Google sign-in to the project Site URL when that URL is the fallback. */
export function oauthReturnRedirect(requestUrl: URL) {
  if (requestUrl.pathname === '/auth/callback' || requestUrl.pathname.startsWith('/auth/callback/')) {
    return null
  }

  const code = requestUrl.searchParams.get('code')
  if (code) {
    const callback = new URL('/auth/callback', requestUrl.origin)
    callback.search = requestUrl.search
    return callback
  }

  const oauthError = requestUrl.searchParams.get('error_code') || requestUrl.searchParams.get('error_description')
  if (!oauthError || requestUrl.pathname === '/login' || requestUrl.pathname.startsWith('/login/')) {
    return null
  }

  const login = new URL('/login', requestUrl.origin)
  login.searchParams.set('error', 'google')
  return login
}
