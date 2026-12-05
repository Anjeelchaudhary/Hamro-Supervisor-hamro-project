export const getInvitationReturnTo = (candidate, origin = window.location.origin) => {
  if (typeof candidate !== 'string' || !candidate.startsWith('/')) return null

  try {
    const url = new URL(candidate, origin)
    if (
      url.origin !== origin ||
      url.pathname !== '/invite' ||
      !url.searchParams.has('team') ||
      !url.searchParams.has('user') ||
      !['accept', 'decline'].includes(url.searchParams.get('status'))
    ) {
      return null
    }

    return `${url.pathname}${url.search}`
  } catch {
    return null
  }
}
