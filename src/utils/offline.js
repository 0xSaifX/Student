// Offline utility functions
export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration)
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError)
        })
    })
  }
}

export const isOnline = () => {
  return navigator.onLine
}

export const setupOfflineListener = (callback) => {
  window.addEventListener('online', () => {
    callback(true)
  })
  window.addEventListener('offline', () => {
    callback(false)
  })
}
