// ==========================================
// KARVI GIFTS - JSONBIN CONFIG
// ==========================================

const JSONBIN_API_KEY = '$2a$10$DqPBvK5P40rV8MGyZBtCZutJPTm1h5oDPm5H2krmd5SPmLJYsvE8e';
const JSONBIN_BIN_ID = '69ca615faaba882197a8e027';
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`;

function initializeFirebase() {
    console.log('Running in JSONBin cloud mode ☁️');
}

async function getAllReviewsFromDB() {
    try {
        const response = await fetch(JSONBIN_URL + '/latest', {
            headers: { 'X-Master-Key': JSONBIN_API_KEY }
        });
        const data = await response.json();
        return data.record.reviews || [];
    } catch (error) {
        console.error('JSONBin fetch error:', error);
        return [];
    }
}

async function saveReviewToDB(reviewData) {
    const newReview = {
        id: 'REV-' + Date.now(),
        ...reviewData,
        createdAt: new Date().toISOString()
    };

    // 1. IMMEDIATELY save to localStorage (instant, no waiting)
    try {
        let localReviews = JSON.parse(localStorage.getItem('karviReviews')) || [];
        localReviews.push(newReview);
        localStorage.setItem('karviReviews', JSON.stringify(localReviews));
    } catch (e) {
        console.warn('LocalStorage save failed:', e);
    }

    // 2. Background sync to JSONBin (dont await, user wont wait)
    syncToJSONBin(newReview);

    return newReview;
}

async function syncToJSONBin(newReview) {
    try {
        const response = await fetch(JSONBIN_URL + '/latest', {
            headers: { 'X-Master-Key': JSONBIN_API_KEY }
        });
        const data = await response.json();
        const existingReviews = data.record.reviews || [];

        // Avoid duplicate if already synced
        const alreadyExists = existingReviews.some(r => r.id === newReview.id);
        if (alreadyExists) return;

        existingReviews.push(newReview);

        await fetch(JSONBIN_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Master-Key': JSONBIN_API_KEY
            },
            body: JSON.stringify({ reviews: existingReviews })
        });

        console.log('✅ Review synced to JSONBin');
    } catch (error) {
        console.warn('JSONBin sync failed (review saved locally):', error);
    }
}

async function getReviewsFromDB(productId) {
    // First show localStorage reviews instantly
    let localReviews = JSON.parse(localStorage.getItem('karviReviews')) || [];
    let localFiltered = localReviews.filter(r => String(r.productId) === String(productId));

    // Then try JSONBin for reviews from other devices
    try {
        const response = await fetch(JSONBIN_URL + '/latest', {
            headers: { 'X-Master-Key': JSONBIN_API_KEY }
        });
        const data = await response.json();
        const cloudReviews = data.record.reviews || [];
        const cloudFiltered = cloudReviews.filter(r => String(r.productId) === String(productId));

        // Merge: cloud reviews + any local-only reviews (not yet synced)
        const cloudIds = new Set(cloudFiltered.map(r => r.id));
        const localOnly = localFiltered.filter(r => !cloudIds.has(r.id));
        const merged = [...cloudFiltered, ...localOnly];

        // Sort by date newest first
        merged.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        return merged;

    } catch (error) {
        console.warn('JSONBin fetch failed, showing local reviews:', error);
        // Fallback: return localStorage reviews only
        localFiltered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        return localFiltered;
    }
}