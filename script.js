document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MOCK DATA
    // ==========================================
    const detailsData = [
        { title: "Description", content: "The ultimate indulgence. Ultra-premium dark chocolate seamlessly blended with slow-roasted peanuts. A guilt-free salvation for your midnight cravings." },
        { title: "Ingredients", content: "Roasted Peanuts (75%), Dark Chocolate (Cocoa Mass, Cocoa Butter, Sugar, Emulsifier), Sea Salt. That's it. No palm oil or artificial preservatives." },
        { title: "Health Benefits", content: "Packed with 9g of protein per serving. High in healthy fats, low in carbs, and absolutely no cholesterol." },
        { title: "Storage Info", content: "Store in a cool, dry place. Oil separation is natural—just stir well before use. Best consumed within 3 months of opening." }
    ];

    const reviewsData = [
        { name: "Rahul M.", rating: "⭐⭐⭐⭐⭐", text: "My kids love this, and I feel good giving it to them. Game changer.", avatar: null, placeholder: "R", color: "#A6865A" },
        { name: "Priya K.", rating: "⭐⭐⭐⭐⭐", text: "Obsessed! Feels like eating dessert without the guilt. Texture is smooth.", avatar: "assets/avatar1.png" },
        { name: "Amit V.", rating: "⭐⭐⭐⭐⭐", text: "Incredible macros for the taste. Perfect for my post-workout meal.", avatar: null, placeholder: "A", color: "#5C4A42" },
        { name: "Sneha D.", rating: "⭐⭐⭐⭐⭐", text: "The chocolate flavor is so rich. I eat it straight from the jar!", avatar: "assets/avatar1.png" }
    ];

    const commentsData = [
        { author: "neha_bakes", time: "2h ago", text: "Just ordered my 3rd jar! Cannot wait! 🤤", likes: 12, avatar: "assets/avatar1.png" },
        { author: "vikram_fit", time: "5h ago", text: "Highly recommend to my gym bros 💪", likes: 45, placeholder: "V", color: "#2C1A12" }
    ];

    const faqsData = [
        { q: "Is this product healthy?", a: "Yes! 100% natural ingredients, high protein, and no preservatives." },
        { q: "What is the shelf life?", a: "Unopened: 12 months. Once opened: consume within 3 months." },
        { q: "Is it vegan and gluten-free?", a: "Yes, fully vegan and gluten-free." },
        { q: "Does the oil separate?", a: "Since we don't use stabilizers, natural oil may separate. Stir well!" }
    ];


    // ==========================================
    // 2. RENDERING LOGIC
    // ==========================================

    // Render Details Accordion
    const detailsAcc = document.getElementById('detailsAccordion');
    if(detailsAcc) {
        detailsData.forEach((d, idx) => {
            detailsAcc.innerHTML += `
                <div class="acc-item ${idx===0 ? 'active' : ''}">
                    <div class="acc-header">
                        ${d.title} <i data-lucide="${idx===0 ? 'chevron-up' : 'chevron-down'}"></i>
                    </div>
                    <div class="acc-body">
                        <p>${d.content}</p>
                    </div>
                </div>
            `;
        });
    }

    // Render Grid Reviews
    const reviewGrid = document.getElementById('reviewGrid');
    if(reviewGrid) {
        reviewsData.forEach(r => {
            let av = r.avatar ? `<img src="${r.avatar}" alt="User">` : `<div class="avatar-pl" style="background:${r.color}">${r.placeholder}</div>`;
            reviewGrid.innerHTML += `
                <div class="grid-card">
                    <div class="gc-header">
                        ${av}
                        <div>
                            <div class="gc-name">${r.name}</div>
                            <div class="stars" style="font-size:0.7rem">${r.rating}</div>
                        </div>
                    </div>
                    <p class="gc-text">"${r.text}"</p>
                </div>
            `;
        });
    }

    // Render Marquee (Duplicate for infinite scroll)
    const marqueeTrack = document.getElementById('marqueeTrack');
    if(marqueeTrack) {
        const renderMarqueeItems = () => {
            reviewsData.forEach(r => {
                marqueeTrack.innerHTML += `
                    <div class="marquee-card">
                        <div class="gc-header mb-2">
                            <div class="gc-name">${r.name}</div>
                            <div class="stars" style="font-size:0.7rem">${r.rating}</div>
                        </div>
                        <p class="gc-text">"${r.text}"</p>
                    </div>
                `;
            });
        };
        renderMarqueeItems();
        renderMarqueeItems(); // duplicate for seamless loop
    }

    // Render Comments
    const commentsFeed = document.getElementById('commentsFeed');
    window.renderComments = function() {
        if(!commentsFeed) return;
        commentsFeed.innerHTML = '';
        commentsData.forEach(c => {
            let av = c.avatar ? `<img src="${c.avatar}" class="comment-avatar">` : `<div class="comment-avatar avatar-pl" style="background:${c.color}">${c.placeholder}</div>`;
            commentsFeed.innerHTML += `
                <div class="comment-item">
                    ${av}
                    <div class="comment-body">
                        <div class="comment-header">
                            <span class="c-author">${c.author}</span>
                            <span class="c-time">${c.time}</span>
                        </div>
                        <p class="m-0">${c.text}</p>
                        <div class="comment-actions">
                            <button class="like-btn" onclick="toggleLike(this)"><i data-lucide="heart" size="16"></i> <span class="count">${c.likes}</span></button>
                            <button class="like-btn">Reply</button>
                        </div>
                    </div>
                </div>
            `;
        });
        lucide.createIcons();
    };
    renderComments();

    // Render FAQs
    const faqList = document.getElementById('faqList');
    if(faqList) {
        faqsData.forEach(f => {
            faqList.innerHTML += `
                <div class="faq-card acc-item">
                    <div class="acc-header faq-question">
                        ${f.q} <i data-lucide="plus" class="acc-icon"></i>
                    </div>
                    <div class="acc-body">
                        <p>${f.a}</p>
                    </div>
                </div>
            `;
        });
    }

    // Re-initialize Lucide Icons after dynamic injects
    lucide.createIcons();


    // ==========================================
    // 3. UI INTERACTIONS
    // ==========================================

    // Navbar Scroll & Search
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    const searchTrigger = document.querySelector('.search-trigger');
    const searchWrapper = document.querySelector('.search-wrapper');
    if(searchTrigger) {
        searchTrigger.addEventListener('click', () => {
            searchWrapper.classList.toggle('active');
            if(searchWrapper.classList.contains('active')) {
                document.querySelector('.search-input').focus();
            }
        });
    }

    // Image Zoom Effect
    const zoomWrapper = document.getElementById('imageZoomWrapper');
    const mainImg = document.getElementById('mainProductImage');
    if(zoomWrapper && mainImg) {
        zoomWrapper.addEventListener('mousemove', e => {
            const {left, top, width, height} = zoomWrapper.getBoundingClientRect();
            const x = (e.clientX - left) / width;
            const y = (e.clientY - top) / height;
            mainImg.style.transformOrigin = `${x*100}% ${y*100}%`;
            mainImg.style.transform = 'scale(2.2)';
        });
        zoomWrapper.addEventListener('mouseleave', () => {
            mainImg.style.transform = 'scale(1)';
        });
    }

    // Size Selection & Quantity Logic
    const sizePills = document.querySelectorAll('.size-pill');
    let basePrice = 499;
    let baseOrigPrice = 599;
    let qty = 1;

    function updatePriceDisplay() {
        const total = basePrice * qty;
        const totalOrig = baseOrigPrice * qty;
        
        document.getElementById('displayPrice').innerText = `₹${total}`;
        document.getElementById('displayOriginalPrice').innerText = `₹${totalOrig}`;
        document.getElementById('btnPrice').innerText = `₹${total}`;
        
        const stickyPriceText = document.getElementById('stickyPriceText');
        if (stickyPriceText) stickyPriceText.innerText = `₹${total}`;
        
        const chkSubtotal = document.getElementById('chkSubtotal');
        if (chkSubtotal) chkSubtotal.innerText = `₹${total}`;
        const chkTotal = document.getElementById('chkTotal');
        if (chkTotal) chkTotal.innerText = `₹${total}`;
    }

    sizePills.forEach(pill => {
        pill.addEventListener('click', () => {
            sizePills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            basePrice = parseInt(pill.getAttribute('data-price'));
            baseOrigPrice = parseInt(pill.getAttribute('data-original'));
            updatePriceDisplay();
        });
    });

    // Quantity Stepper
    window.updateQty = function(change) {
        qty += change;
        if(qty < 1) qty = 1;
        document.getElementById('qtyDisplay').innerText = qty;
        updatePriceDisplay();
    };

    // Add To Cart logic
    let cartItems = 0;
    const addToCartBtn = document.getElementById('addToCartBtn');
    
    function renderMiniCart() {
        const miniCartItems = document.getElementById('miniCartItems');
        if (cartItems > 0) {
            miniCartItems.innerHTML = `
                <div style="display:flex; gap:10px; align-items:center; margin-bottom:10px;">
                    <img src="assets/product.png" style="width:40px; border-radius:4px;">
                    <div>
                        <h5 style="margin:0;font-size:0.9rem">Chocolate Salvation</h5>
                        <small>Size: ${document.querySelector('.size-pill.active').innerText} x ${cartItems}</small>
                    </div>
                </div>
            `;
        } else {
            miniCartItems.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
        }
    }

    addToCartBtn.addEventListener('click', () => {
        cartItems += qty;
        document.getElementById('cartCount').innerText = cartItems;
        
        // Update Mini cart
        renderMiniCart();

        // Button Animation
        addToCartBtn.classList.add('added');
        addToCartBtn.innerHTML = `<span class="btn-text">Added!</span> <i data-lucide="check"></i>`;
        lucide.createIcons();
        
        setTimeout(() => {
            addToCartBtn.classList.remove('added');
            addToCartBtn.innerHTML = `<span class="btn-text">Add to Cart - <span id="btnPrice">₹${basePrice * qty}</span></span> <i data-lucide="shopping-bag"></i>`;
            lucide.createIcons();
        }, 2000);
    });

    // Wishlist Logic
    const navWishlistBtn = document.getElementById('wishlistBtn');
    const productWishlistBtn = document.getElementById('productWishlistBtn');
    const wishlistBadge = document.getElementById('wishlistBadge');
    let wishlistItems = 0;
    
    if (productWishlistBtn) {
        productWishlistBtn.addEventListener('click', () => {
            const icon = productWishlistBtn.querySelector('i');
            if (productWishlistBtn.classList.contains('active')) {
                // remove from wishlist
                productWishlistBtn.classList.remove('active');
                icon.classList.remove('fill-error');
                wishlistItems--;
            } else {
                // add to wishlist
                productWishlistBtn.classList.add('active');
                icon.classList.add('fill-error');
                wishlistItems++;
            }
            
            wishlistBadge.innerText = wishlistItems;
            if (wishlistItems > 0) {
                wishlistBadge.style.display = 'flex';
                navWishlistBtn.querySelector('i').classList.add('fill-error');
            } else {
                wishlistBadge.style.display = 'none';
                navWishlistBtn.querySelector('i').classList.remove('fill-error');
            }
        });
    }

    // Cart Dropdown Logic
    const cartDropdownTrigger = document.getElementById('cartDropdownTrigger');
    if (cartDropdownTrigger) {
        cartDropdownTrigger.addEventListener('click', (e) => {
            // Prevent closing if clicking inside the mini cart
            if(e.target.closest('.mini-cart') && !e.target.closest('.mini-cart-footer')) return;
            cartDropdownTrigger.classList.toggle('active');
            renderMiniCart();
        });
    }

    // Comment Form Submission
    const commentForm = document.getElementById('commentForm');
    if(commentForm) {
        commentForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('commenterName').value;
            const text = document.getElementById('commentText').value;
            if(!name || !text) return;

            commentsData.unshift({
                author: name,
                time: "Just now",
                text: text,
                likes: 0,
                placeholder: name.charAt(0).toUpperCase(),
                color: "#C8A97E"
            });
            window.renderComments();
            commentForm.reset();
        });
    }

    // Accordions Logic
    function setupAccordions(selector) {
        const items = document.querySelectorAll(selector);
        items.forEach(item => {
            const header = item.querySelector('.acc-header');
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                items.forEach(i => {
                    i.classList.remove('active');
                    let icon = i.querySelector('[data-lucide="chevron-up"], [data-lucide="chevron-down"]');
                    if(icon && icon.getAttribute('data-lucide') === 'chevron-up') {
                        icon.setAttribute('data-lucide', 'chevron-down');
                    }
                });
                
                if(!isActive) {
                    item.classList.add('active');
                    let icon = item.querySelector('[data-lucide="chevron-down"]');
                    if(icon) icon.setAttribute('data-lucide', 'chevron-up');
                }
                lucide.createIcons();
            });
        });
    }
    setupAccordions('#detailsAccordion .acc-item');
    setupAccordions('#faqList .acc-item');

    // Sticky Bottom Bar
    const stickyBottomBar = document.getElementById('stickyBottomBar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 800) stickyBottomBar.classList.add('visible');
        else stickyBottomBar.classList.remove('visible');
    });

    // Scroll Reveal Observer
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));


    // ==========================================
    // 4. CHECKOUT MODAL FLOW
    // ==========================================
    window.openCheckoutModal = function() {
        document.getElementById('checkoutModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeCheckoutModal = function() {
        document.getElementById('checkoutModal').classList.remove('active');
        document.body.style.overflow = 'auto';
        // Reset to step 1
        setTimeout(() => nextCheckoutStep(1), 300);
    };

    window.nextCheckoutStep = function(stepNum) {
        // Hide all steps
        document.querySelectorAll('.checkout-step').forEach(s => s.classList.remove('active'));
        
        // Show target
        if(stepNum === 4) {
            document.getElementById('stepSuccess').classList.add('active');
            const name = document.getElementById('chkName').value || 'Guest';
            document.getElementById('successName').innerText = name;
            // Complete dots
            document.getElementById('step1-dot').classList.add('completed');
            document.getElementById('step2-dot').classList.add('completed');
            document.getElementById('step3-dot').classList.add('completed');
        } else {
            document.getElementById(`step${stepNum}`).classList.add('active');
            // Update dots
            [1,2,3].forEach(i => {
                const dot = document.getElementById(`step${i}-dot`);
                if(i < stepNum) dot.classList.add('completed');
                else dot.classList.remove('completed');
                
                if(i === stepNum) dot.classList.add('active');
                else dot.classList.remove('active');
            });
        }
    };

    window.placeOrder = function() {
        // Simulate processing
        const btn = document.querySelector('#step3 .btn-primary');
        const origText = btn.innerText;
        btn.innerHTML = `<i data-lucide="loader" class="spin"></i> Processing...`;
        lucide.createIcons();
        
        setTimeout(() => {
            btn.innerText = origText;
            nextCheckoutStep(4);
        }, 1500);
    };

    // Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                const btn = newsletterForm.querySelector('button');
                const origText = btn.innerText;
                btn.innerText = "Subscribed! ✨";
                btn.style.background = "var(--success)";
                newsletterForm.reset();
                setTimeout(() => {
                    btn.innerText = origText;
                    btn.style.background = "";
                }, 3000);
            }
        });
    }

    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Live Viewers Simulation
    setInterval(() => {
        const v = document.getElementById('viewers');
        if(v) v.innerText = Math.floor(Math.random() * (45 - 15) + 15);
    }, 5000);

    // Final Icon Initialization
    lucide.createIcons();
});

// Global functions
window.swapMainImage = function(thumbElement, src) {
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    thumbElement.classList.add('active');
    document.getElementById('mainProductImage').src = src;
};

window.toggleLike = function(btn) {
    const icon = btn.querySelector('i');
    const countSpan = btn.querySelector('.count');
    let c = parseInt(countSpan.innerText);
    
    if(btn.classList.contains('liked')) {
        btn.classList.remove('liked');
        countSpan.innerText = c - 1;
        icon.classList.remove('fill-error');
    } else {
        btn.classList.add('liked');
        countSpan.innerText = c + 1;
        icon.classList.add('fill-error');
    }
};
