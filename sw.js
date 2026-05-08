// sw.js - The Background Worker
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    console.log('AttendTrack Service Worker Active');
});

// Listen for a "check" command from the main app
self.addEventListener('message', (event) => {
    if (event.data.type === 'SCHEDULE_NOTIFICATION') {
        const { subName, timeUntil } = event.data;
        
        // Wait until the class is about to start
        setTimeout(() => {
            self.registration.showNotification('Class Starting Soon!', {
                body: `${subName} is starting in 10 minutes. Time to head to class!`,
                icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
                vibrate: [200, 100, 200],
                badge: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png'
            });
        }, timeUntil);
    }
});