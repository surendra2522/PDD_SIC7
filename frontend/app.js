// Mock Database
let state = {
    foodListings: [
        { id: 1, event: "Tech Conference Caterers", type: "cooked", quantity: 120, prepTime: new Date(Date.now() - 1000 * 60 * 60 * 2), lat: 40.7128, lng: -74.0060, status: "available" },
        { id: 2, event: "Downtown Bakery", type: "baked", quantity: 40, prepTime: new Date(Date.now() - 1000 * 60 * 60 * 12), lat: 40.7300, lng: -73.9950, status: "available" }
    ],
    receivers: [
        { id: 1, name: "City Mission Shelter", lat: 40.7150, lng: -74.0100, capacity: 100 },
        { id: 2, name: "Community Food Bank", lat: 40.7400, lng: -73.9800, capacity: 500 }
    ]
};

// --- 50 Screens Navigation Matrix ---
const screenStructure = [
    {
        group: "Public & Auth",
        items: [
            { id: "login", title: "Login Portal", icon: "fa-right-to-bracket" },
            { id: "register-donor", title: "Register as Donor", icon: "fa-user-plus" },
            { id: "register-ngo", title: "Register as NGO", icon: "fa-hand-holding-heart" },
            { id: "register-volunteer", title: "Register as Volunteer", icon: "fa-truck" },
            { id: "forgot-password", title: "Account Recovery", icon: "fa-key" }
        ]
    },
    {
        group: "Main Operations",
        items: [
            { id: "home", title: "Overview / Home", icon: "fa-house" },
            { id: "donor", title: "Donor Dashboard", icon: "fa-hand-holding-heart" },
            { id: "receiver", title: "Live Food Map", icon: "fa-map-location-dot" },
            { id: "analytics", title: "AI Analytics", icon: "fa-chart-pie" }
        ]
    },
    {
        group: "Donor Operations",
        items: [
            { id: "active-listings", title: "Active Listings", icon: "fa-list" },
            { id: "past-donations", title: "Past Donations", icon: "fa-clock-rotate-left" },
            { id: "tax-receipts", title: "Tax Receipts", icon: "fa-file-invoice-dollar" },
            { id: "recurring", title: "Recurring Donations", icon: "fa-retweet" },
            { id: "donor-impact", title: "Impact Metrics", icon: "fa-chart-line" },
            { id: "donor-network", title: "My Network", icon: "fa-users" }
        ]
    },
    {
        group: "Receiver Operations",
        items: [
            { id: "active-claims", title: "Active Claims & Tracking", icon: "fa-truck-fast" },
            { id: "claim-history", title: "Claim History", icon: "fa-box-archive" },
            { id: "capacity-management", title: "Capacity Management", icon: "fa-boxes-stacked" },
            { id: "diet-preferences", title: "Diet/Allergen Prefs", icon: "fa-carrot" },
            { id: "receiver-impact", title: "Impact Metrics", icon: "fa-chart-line" }
        ]
    },
    {
        group: "Logistics & Fleet",
        items: [
            { id: "volunteer-dash", title: "Volunteer Dashboard", icon: "fa-user-nurse" },
            { id: "available-deliveries", title: "Available Deliveries", icon: "fa-box-open" },
            { id: "active-route", title: "Active Route Nav", icon: "fa-route" },
            { id: "proof-of-delivery", title: "Proof of Delivery", icon: "fa-signature" },
            { id: "vehicle-management", title: "Fleet Management", icon: "fa-car" },
            { id: "expense-tracker", title: "Expense Tracker", icon: "fa-receipt" },
            { id: "driver-safety", title: "Safety Guidelines", icon: "fa-shield-heart" }
        ]
    },
    {
        group: "AI & Predictions",
        items: [
            { id: "ai-surplus", title: "Surplus Prediction", icon: "fa-wand-magic-sparkles" },
            { id: "ai-freshness", title: "Freshness Monitor", icon: "fa-temperature-half" },
            { id: "spoilage-heatmap", title: "Spoilage Heatmap", icon: "fa-fire" },
            { id: "match-probability", title: "Match Probability", icon: "fa-percent" },
            { id: "waste-calculator", title: "Event Waste Calculator", icon: "fa-calculator" },
            { id: "ai-logs", title: "AI Optimization Logs", icon: "fa-server" }
        ]
    },
    {
        group: "Settings & Profiles",
        items: [
            { id: "org-profile", title: "Organization Profile", icon: "fa-building" },
            { id: "team-management", title: "Team Management", icon: "fa-users-gear" },
            { id: "notification-settings", title: "Notifications", icon: "fa-bell" },
            { id: "api-integrations", title: "API Integrations", icon: "fa-code" },
            { id: "security-2fa", title: "Security & 2FA", icon: "fa-lock" },
            { id: "billing", title: "Billing & Subscription", icon: "fa-credit-card" }
        ]
    },
    {
        group: "Admin Portal",
        items: [
            { id: "admin-dashboard", title: "Admin Dashboard", icon: "fa-user-tie" },
            { id: "global-users", title: "User Management", icon: "fa-users-rectangle" },
            { id: "moderation", title: "Fraud Moderation", icon: "fa-gavel" },
            { id: "disputes", title: "Dispute Resolution", icon: "fa-scale-balanced" },
            { id: "system-health", title: "System Health", icon: "fa-heart-pulse" },
            { id: "backups", title: "Database Backups", icon: "fa-database" }
        ]
    },
    {
        group: "Community",
        items: [
            { id: "leaderboard", title: "Global Leaderboard", icon: "fa-trophy" },
            { id: "forum", title: "Community Forum", icon: "fa-comments" },
            { id: "help-center", title: "Help Center / FAQ", icon: "fa-circle-question" },
            { id: "privacy", title: "Privacy Policy", icon: "fa-user-shield" },
            { id: "support", title: "Contact Support", icon: "fa-headset" }
        ]
    }
];

// --- Generate Views ---
const views = {};

// Home view will be dynamically generated after screenStructure loop

views['donor'] = `
    <div class="view-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 20px;">
        <h2><i class="fa-solid fa-hand-holding-heart text-accent"></i> My Active Donations</h2>
        <button class="btn btn-primary action-btn" data-action="post-modal">
            <i class="fa-solid fa-plus"></i> Post New
        </button>
    </div>
    <p style="color: var(--text-muted); margin-bottom: 20px;">Track the freshness and distribution status of your posted surplus.</p>
    <div class="dashboard-grid" id="donor-grid"></div>
`;

views['receiver'] = `
    <h2><i class="fa-solid fa-map-location-dot text-accent"></i> Live Food Map (Receiver View)</h2>
    <p style="color: var(--text-muted); margin-bottom: 20px;">AI has automatically sorted nearby food by priority and freshness.</p>
    <div style="display: flex; gap: 20px;">
        <div id="map" class="glass" style="flex: 2; height: 500px; border-radius: 16px; background-color: rgba(0,0,0,0.5); z-index: 1;"></div>
        <div style="flex: 1; display: flex; flex-direction: column; gap: 15px;" id="receiver-feed"></div>
    </div>
`;

views['analytics'] = `
    <h2><i class="fa-solid fa-chart-pie text-accent"></i> AI Impact Analytics</h2>
    <p style="color: var(--text-muted); margin-bottom: 30px;">System-wide insights generated by our predictive models.</p>
    <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 30px;">
        <div class="glass" style="padding: 24px; border-radius: 16px;">
            <h3 style="margin-bottom: 20px;">Surplus Prediction Model vs Actual</h3>
            <div class="chart-placeholder">[ Predictive Chart Visualization ]</div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 20px;">
            <div class="card glass">
                <div class="card-header"><h4>Top AI matches today</h4></div>
                <ul style="list-style: none; margin-top:15px; display:flex; flex-direction:column; gap:10px; color: var(--text-muted);">
                    <li>1. Tech Conf -> City Mission (98% score)</li>
                    <li>2. Downtown Bakery -> Food Bank (91% score)</li>
                    <li>3. Gala Event -> Shelter Alpha (88% score)</li>
                </ul>
            </div>
        </div>
    </div>
`;

// 2. Auth Specific Views
const authViews = ['login', 'register-donor', 'register-ngo', 'register-volunteer', 'forgot-password'];
authViews.forEach(id => {
    views[id] = `
        <div style="max-width: 400px; margin: 50px auto; padding: 40px; border-radius: 16px;" class="glass">
            <h2 style="text-align:center; margin-bottom: 20px;"><i class="fa-solid fa-lock text-accent"></i> Authentication Module</h2>
            <p style="text-align:center; color: var(--text-muted); margin-bottom: 30px;">This is the prototype view for <b>${id}</b>.</p>
            <div class="form-group"><input type="email" placeholder="Email Address"></div>
            <div class="form-group"><input type="password" placeholder="Password"></div>
            <button class="btn btn-primary w-100 action-btn" data-action="navigate" data-target="home">Proceed to Application</button>
        </div>
    `;
});

// 3. Generic Views (Autogenerate remaining 41 screens)
screenStructure.forEach(group => {
    group.items.forEach(item => {
        if (!views[item.id]) {
            views[item.id] = `
                <h2><i class="fa-solid ${item.icon} text-accent"></i> ${item.title}</h2>
                <p style="color: var(--text-muted); margin-bottom: 20px;">Module within ${group.group}.</p>
                
                <div class="glass" style="padding: 40px; border-radius: 16px; text-align: center; margin-top: 30px;">
                    <i class="fa-solid ${item.icon}" style="font-size: 4rem; color: rgba(16, 185, 129, 0.2); margin-bottom: 20px;"></i>
                    <h3>Work in Progress</h3>
                    <p style="color: var(--text-muted); max-width: 500px; margin: 10px auto;">
                        The <b>${item.title}</b> feature is part of the 50-screen expansion. In the full production application, this view will contain dynamic tables, forms, and API integrations.
                    </p>
                    <button class="btn btn-secondary action-btn" style="margin-top:20px;" data-action="navigate" data-target="home">Return Home</button>
                </div>
            `;
        }
    });
});

// 4. Generate Home View with all 50 buttons
let homeButtons = '';
screenStructure.forEach(group => {
    group.items.forEach(item => {
        homeButtons += `<button class="btn btn-secondary action-btn" data-action="navigate" data-target="${item.id}" style="margin: 5px; font-size: 0.8rem; padding: 10px; flex: 1 1 200px; text-align: left; background: rgba(255,255,255,0.05);"><i class="fa-solid ${item.icon}" style="width: 20px;"></i> ${item.title}</button>`;
    });
});

views['home'] = `
    <div class="hero">
        <h1>Zero Waste.<br>Maximum Impact.</h1>
        <p>Our AI-powered platform connects event organizers with surplus food to nearby communities in real-time. Tracking freshness. Saving lives.</p>
        <div class="hero-actions" style="display: flex; gap: 20px;">
            <button class="btn btn-primary action-btn" data-action="navigate" data-target="donor" style="padding: 15px 30px; font-size: 1.1rem;">I Have Surplus Food</button>
            <button class="btn btn-secondary action-btn" data-action="navigate" data-target="receiver" style="padding: 15px 30px; font-size: 1.1rem;">I Need Food</button>
        </div>
        
        <div class="stats-container">
            <div class="stat-card glass"><h3>2,450</h3><p>Meals Rescued This Week</p></div>
            <div class="stat-card glass"><h3>15 mins</h3><p>Avg. Match Time (AI)</p></div>
            <div class="stat-card glass"><h3>100%</h3><p>Safety Verified</p></div>
        </div>
        
        <div style="margin-top: 50px; text-align: left;">
            <h3 style="margin-bottom: 20px; color: var(--accent);"><i class="fa-solid fa-layer-group"></i> Master Control Panel (All 50 Screens)</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; background: rgba(0,0,0,0.3); padding: 25px; border-radius: 16px; border: 1px solid var(--glass-border);">
                ${homeButtons}
            </div>
        </div>
    </div>
`;

// --- Global Map Variables ---
let map = null;
let routingControl = null;
let markers = [];

let postMap = null;
let postMarker = null;

// --- App Logic ---

function init() {
    renderSidebar();

    document.getElementById('post-food-form').addEventListener('submit', handlePostFood);

    // Global Event Delegation
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn');
        if (btn) {
            const action = btn.dataset.action;
            if (action === 'navigate') navigate(btn.dataset.target);
            if (action === 'post-modal') showPostModal();
            if (action === 'close-modal') closeModals();
            if (action === 'claim-food') claimFood(btn.dataset.id);
        }
    });

    navigate('home');
    setInterval(updateFreshnessBars, 30000); 
}

function renderSidebar() {
    const navContainer = document.getElementById('sidebar-nav');
    if (!navContainer) return;
    
    let html = '';
    screenStructure.forEach(group => {
        html += `<div class="nav-group-title">${group.group}</div>`;
        group.items.forEach(item => {
            html += `
                <a href="#" class="nav-link action-btn" data-action="navigate" data-target="${item.id}" id="nav-${item.id}">
                    <i class="fa-solid ${item.icon}"></i> ${item.title}
                </a>
            `;
        });
    });
    navContainer.innerHTML = html;
}

function navigate(target) {
    // Update active state in sidebar
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.getElementById('nav-' + target);
    if(activeLink) activeLink.classList.add('active');

    const main = document.getElementById('app-content');
    
    if (views[target]) {
        main.innerHTML = `<div class="view active">${views[target]}</div>`;
    } else {
        main.innerHTML = `<div class="view active"><h2>404 Screen Not Found</h2></div>`;
    }

    // View specific logic
    if (target === 'donor') renderDonorDashboard();
    if (target === 'receiver') {
        renderReceiverFeed();
        setTimeout(initMap, 100); 
    }
}

// --- AI Mock Services ---

function calculateFreshness(listing) {
    const now = new Date();
    const ageHours = (now - listing.prepTime) / (1000 * 60 * 60);
    
    let maxSafeHours;
    if (listing.type === 'cooked') maxSafeHours = 4;
    else if (listing.type === 'baked') maxSafeHours = 48;
    else maxSafeHours = 120; 

    const remainingHours = maxSafeHours - ageHours;
    const percentage = Math.max(0, Math.min(100, (remainingHours / maxSafeHours) * 100));

    let status = 'safe';
    let color = '#34d399'; 
    
    if (percentage < 25) { status = 'urgent'; color = '#f87171'; } 
    else if (percentage < 50) { status = 'warning'; color = '#fbbf24'; }

    return { percentage, status, color, remainingHours };
}

function aiMatch(listing) {
    return state.receivers.map(r => {
        const distanceScore = Math.random() * 50; 
        const freshness = calculateFreshness(listing);
        const urgencyScore = freshness.percentage < 30 ? 50 : 10;
        
        return {
            receiver: r,
            matchScore: Math.min(99, Math.floor(distanceScore + urgencyScore))
        };
    }).sort((a, b) => b.matchScore - a.matchScore);
}

// --- UI Rendering ---

function renderDonorDashboard() {
    const grid = document.getElementById('donor-grid');
    if(!grid) return;
    
    grid.innerHTML = '';
    state.foodListings.forEach(listing => {
        const fresh = calculateFreshness(listing);
        grid.innerHTML += `
            <div class="card glass">
                <div class="card-header">
                    <h4>${listing.event}</h4>
                    <span class="badge ${fresh.status}">${fresh.percentage > 0 ? fresh.status.toUpperCase() : 'SPOILED'}</span>
                </div>
                <div style="color: var(--text-muted); font-size: 0.9rem;">
                    <p><i class="fa-solid fa-utensils"></i> ${listing.quantity} Meals (${listing.type})</p>
                    <p><i class="fa-solid fa-clock"></i> Prep: ${listing.prepTime.toLocaleTimeString()}</p>
                </div>
                <div style="margin-top: auto;">
                    <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:5px;">
                        <span>Freshness AI Tracker</span>
                        <span>${Math.round(fresh.percentage)}%</span>
                    </div>
                    <div class="freshness-bar"><div class="freshness-fill" style="width: ${fresh.percentage}%; background-color: ${fresh.color}"></div></div>
                </div>
            </div>
        `;
    });
}

function renderReceiverFeed() {
    const feed = document.getElementById('receiver-feed');
    if(!feed) return;
    
    const sortedListings = [...state.foodListings].sort((a, b) => calculateFreshness(a).percentage - calculateFreshness(b).percentage);
    feed.innerHTML = '';
    sortedListings.forEach(listing => {
        if(calculateFreshness(listing).percentage <= 0) return; 

        const fresh = calculateFreshness(listing);
        feed.innerHTML += `
            <div class="card glass" style="padding: 15px;">
                <div class="card-header" style="margin-bottom: 10px;">
                    <h5 style="margin:0;">${listing.event}</h5>
                    <span class="badge ${fresh.status}" style="font-size:0.7rem;">${Math.round(fresh.remainingHours)}h left</span>
                </div>
                <p style="font-size:0.85rem; color:var(--text-muted);">${listing.quantity} ${listing.type} meals available.</p>
                <button class="btn btn-primary w-100 action-btn" data-action="claim-food" data-id="${listing.id}" style="margin-top:10px; padding: 8px;">Claim & Route</button>
            </div>
        `;
    });
}

// --- Map Integration ---

function initMap() {
    if (map) { map.remove(); routingControl = null; }
    
    map = L.map('map').setView([40.7306, -73.9866], 13);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '&copy; OSM contributors', subdomains: 'abcd', maxZoom: 19 }).addTo(map);

    state.receivers.forEach(r => {
        L.marker([r.lat, r.lng], { icon: L.divIcon({className: 'receiver-marker', html: '<i class="fa-solid fa-hand-holding-heart" style="color: #38bdf8; font-size: 24px; text-shadow: 0 0 5px #000;"></i>', iconSize: [24, 24]}) }).addTo(map).bindPopup(`<b>${r.name}</b><br>Capacity: ${r.capacity}`);
    });

    state.foodListings.forEach(f => {
        if (f.status !== "available") return;
        const fresh = calculateFreshness(f);
        if (fresh.percentage <= 0) return; 

        const markerHtml = `<i class="fa-solid fa-utensils" style="color: ${fresh.color}; font-size: 24px; text-shadow: 0 0 5px #000;"></i>`;
        const m = L.marker([f.lat, f.lng], { icon: L.divIcon({className: 'donor-marker', html: markerHtml, iconSize: [24, 24]}) }).addTo(map).bindPopup(`<b>${f.event}</b><br>${f.quantity} meals (${f.type})`);
        markers.push({ id: f.id, marker: m });
    });
}

// --- Interactions ---

function showPostModal() {
    document.getElementById('post-modal').classList.add('active');
    setTimeout(() => {
        if (!postMap) {
            postMap = L.map('post-map').setView([40.7128, -74.0060], 13);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '&copy; OSM contributors' }).addTo(postMap);

            postMarker = L.marker([40.7128, -74.0060], {
                draggable: true,
                icon: L.divIcon({className: 'donor-marker', html: '<i class="fa-solid fa-location-dot" style="color: #10b981; font-size: 30px; text-shadow: 0 0 5px #000;"></i>', iconSize: [30, 30], iconAnchor: [15, 30]})
            }).addTo(postMap);

            postMap.on('click', function(e) { postMarker.setLatLng(e.latlng); });

            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition((pos) => {
                    const latlng = [pos.coords.latitude, pos.coords.longitude];
                    postMap.setView(latlng, 14);
                    postMarker.setLatLng(latlng);
                });
            }
        } else {
            postMap.invalidateSize(); 
        }
    }, 100);
}

function closeModals() { document.getElementById('post-modal').classList.remove('active'); }

function handlePostFood(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    const latlng = postMarker.getLatLng();
    finalizePostFood(e, latlng.lat, latlng.lng);
    
    btn.innerHTML = originalText;
    btn.disabled = false;
}

function finalizePostFood(e, lat, lng) {
    const newListing = {
        id: Date.now(),
        event: document.getElementById('food-event').value,
        type: document.getElementById('food-type').value,
        quantity: document.getElementById('food-quantity').value,
        prepTime: new Date(document.getElementById('food-time').value),
        lat: lat, lng: lng, status: "available"
    };

    state.foodListings.push(newListing);
    closeModals();
    e.target.reset();
    
    const matches = aiMatch(newListing);
    const topMatch = matches[0];
    
    showToast('AI Match Found!', `High priority match with ${topMatch.receiver.name} (${topMatch.matchScore}% confidence). Alert dispatched.`);
    
    const donorNav = document.querySelector('.nav-link[data-target="donor"]');
    if(donorNav && donorNav.classList.contains('active')) renderDonorDashboard();
    
    const receiverNav = document.querySelector('.nav-link[data-target="receiver"]');
    if(receiverNav && receiverNav.classList.contains('active')) initMap();
}

function claimFood(id) {
    const listing = state.foodListings.find(f => f.id == id);
    if (!listing) return;

    const myReceiver = state.receivers[0]; 
    showToast('Route Optimized', 'AI has mapped the fastest route to pickup. Donor notified.');
    
    if (map) {
        if (routingControl) map.removeControl(routingControl);
        routingControl = L.Routing.control({
            waypoints: [ L.latLng(myReceiver.lat, myReceiver.lng), L.latLng(listing.lat, listing.lng) ],
            routeWhileDragging: false, addWaypoints: false, fitSelectedRoutes: true,
            lineOptions: { styles: [{color: '#10b981', weight: 4}] },
            show: false 
        }).addTo(map);
    }
}

function showToast(title, message) {
    const toast = document.getElementById('ai-toast');
    document.getElementById('toast-title').innerText = title;
    document.getElementById('toast-message').innerText = message;
    
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 4000);
}

function updateFreshnessBars() {
    const donorNav = document.querySelector('.nav-link[data-target="donor"]');
    if(donorNav && donorNav.classList.contains('active')) renderDonorDashboard();
}

window.showPostModal = showPostModal;
window.closeModals = closeModals;

window.onload = init;
