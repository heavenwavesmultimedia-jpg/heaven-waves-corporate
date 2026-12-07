// Helpers for "send us an email" buttons.
//
// Many computers have no email app set up, so a plain mailto: link does
// nothing there. So:
//   - On phones and tablets we open the email app (it always exists there).
//   - On a computer we open Gmail's write-a-message page in a new tab,
//     already filled in.
// The person can always choose the other way from the message shown after.

export function mailtoUrl({ to, subject = '', body = '' }) {
  return (
    `mailto:${to}?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`
  )
}

export function gmailUrl({ to, subject = '', body = '' }) {
  return (
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(to)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`
  )
}

export function isPhoneOrTablet() {
  return (
    typeof navigator !== 'undefined' &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  )
}

export function openEmail(message) {
  if (isPhoneOrTablet()) {
    window.location.href = mailtoUrl(message)
  } else {
    window.open(gmailUrl(message), '_blank', 'noopener,noreferrer')
  }
}
