// Get DOM elements
const cookieBanner = document.getElementById('cookieBanner');
const acceptBtn = document.getElementById('acceptBtn');

// Check if user has already accepted cookies
function checkCookieConsent() {
  const hasConsented = localStorage.getItem('cookieAccepted');
  if (hasConsented === 'true') {
    cookieBanner.classList.add('hidden'); // Hide banner
  }
}

// Save consent and hide banner
function acceptCookies() {
  localStorage.setItem('cookieAccepted', 'true');
  cookieBanner.classList.add('hidden');
}

// Event listener for Accept button
acceptBtn.addEventListener('click', acceptCookies);

// On page load, check if cookie was already accepted
window.addEventListener('load', checkCookieConsent);