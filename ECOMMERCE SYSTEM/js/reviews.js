// ==========================================
// KARVI GIFTS - REVIEWS FUNCTIONALITY
// ==========================================

function submitReview(event) {
    event.preventDefault();

    const orderId = document.getElementById('review-order-id')?.value;
    const productId = document.getElementById('review-product-id')?.value;
    const reviewText = document.getElementById('review-text')?.value?.trim();
    // Check both star rating and select dropdown
    const starRating = document.querySelector('.star-input:checked')?.value;
    const selectRating = document.getElementById('rating')?.value;
    const selectedRating = starRating || selectRating;
    const reviewMessage = document.getElementById('review-message')?.value?.trim();

    if (!selectedRating) {
        alert('Please select a rating');
        return;
    }

    if (!reviewText) {
        alert('Please write a review');
        return;
    }

    if (!currentUser) {
        alert('Please login to submit a review');
        return;
    }

    const product = getProductById(productId);
    const productName = product ? product.name : 'Unknown Product';

    const reviewData = {
        orderId: orderId,
        productId: productId,
        productName: productName,
        userId: currentUser.id || currentUser.email,
        userName: currentUser.name,
        userEmail: currentUser.email,
        rating: parseInt(selectedRating),
        reviewText: reviewText,
        message: reviewMessage || '',
        createdAt: new Date().toISOString(),
        date: new Date().toLocaleDateString('en-IN', {
            year: 'numeric', month: 'long', day: 'numeric'
        })
    };

    const photoInput = document.getElementById('review-file');
    if (photoInput && photoInput.files.length > 0) {
        const reader = new FileReader();
        reader.onload = function(e) {
            reviewData.photo = e.target.result;
            saveAndFinishReview(reviewData, orderId, productId);
        };
        reader.readAsDataURL(photoInput.files[0]);
    } else {
        saveAndFinishReview(reviewData, orderId, productId);
    }
}

function saveAndFinishReview(reviewData, orderId, productId) {
    // Get submit button and show loading state
    const submitBtn = document.querySelector('#review-form .btn-primary');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
    }

    saveReviewToDB(reviewData)
        .then(() => {
            markItemAsReviewed(orderId, productId);
            closeReviewModal();
            showReviewSuccessMessage();
        })
        .catch(error => {
            console.error('Error saving review:', error);
            alert('Error saving review. Please try again.');
        })
        .finally(() => {
            // Re-enable button if modal still open (error case)
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Review';
            }
        });
}

function markItemAsReviewed(orderId, productId) {
    let orders = JSON.parse(localStorage.getItem('karviOrders')) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex > -1) {
        const itemIndex = orders[orderIndex].items.findIndex(
            item => item.id === productId || item.productId === productId
        );
        if (itemIndex > -1) {
            orders[orderIndex].items[itemIndex].reviewed = true;
        }
        localStorage.setItem('karviOrders', JSON.stringify(orders));
        if (typeof orderHistory !== 'undefined') {
            orderHistory = orders;
        }
    }

    if (typeof displayOrderHistory === 'function') {
        displayOrderHistory();
    }
}

function displayReviews(reviews, reviewList) {
    var html = '';
    reviews.forEach(function(review) {
        var stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        var date = review.date || '';
        var name = review.userName || 'Anonymous';
        var text = review.reviewText || '';
        
        html += '<div style="padding:1rem; border-bottom:1px solid var(--border-color);">';
        html += '<div style="display:flex; justify-content:space-between;">';
        html += '<strong>' + name + '</strong>';
        html += '<small style="color:var(--text-light);">' + date + '</small>';
        html += '</div>';
        html += '<div style="color:#f39c12; font-size:1.2rem;">' + stars + '</div>';
        html += '<p style="margin-top:0.5rem;">' + text + '</p>';
        html += '</div>';
    });
    reviewList.innerHTML = html;
}