const translations = {
    ENG: {
        deliver_to: "Deliver to",
        country: "Algeria",
        search_placeholder: "Search WebWeave",
        nav_home: "Home",
        nav_products: "Products",
        nav_cart: "Cart",
        cat_gaming: "Gaming",
        cat_family: "For Family",
        cat_electronics: "Electronics",
        cat_home: "Home & Kitchen",
        cat_computers: "Computers",
        cat_beauty: "Beauty Picks",
        cat_health: "Health & Care",
        cat_toys: "Toys & Games",
        see_more: "See more",
        see_more_btn: "See More",
        see_less_btn: "See Less",
        header_gaming: "Best Sellers in Gaming",
        header_computers: "Computers & Accessories",
        header_health: "Health & Personal Care",
        footer_rights: "&copy; 2025 WebWeave. All rights reserved.",
        footer_design: "Designed by Zakaria",
        footer_contact: "Contact Us",
        contact_title: "Contact Us",
        contact_name: "Name",
        contact_name_ph: "Your Name",
        contact_email: "Email",
        contact_email_ph: "Your Email",
        contact_subject: "Subject",
        contact_subject_ph: "Subject",
        contact_message: "Message",
        contact_message_ph: "Your Message",
        contact_send: "Send Message",
        add_to_cart: "Add to Cart",
        cart_title: "Shopping Cart",
        cart_empty: "Your cart is empty.",
        cart_subtotal: "Subtotal",
        cart_checkout: "Proceed to Checkout"
    },
    AR: {
        deliver_to: "التوصيل إلى",
        country: "الجزائر",
        search_placeholder: "بحث في WebWeave",
        nav_home: "الرئيسية",
        nav_products: "المنتجات",
        nav_cart: "عربة التسوق",
        cat_gaming: "ألعاب الفيديو",
        cat_family: "للعائلة",
        cat_electronics: "إلكترونيات",
        cat_home: "المنزل والمطبخ",
        cat_computers: "أجهزة الكمبيوتر",
        cat_beauty: "مختارات الجمال",
        cat_health: "الصحة والعناية",
        cat_toys: "الألعاب والدمى",
        see_more: "شاهد المزيد",
        see_more_btn: "شاهد المزيد",
        see_less_btn: "شاهد أقل",
        header_gaming: "الأكثر مبيعاً في ألعاب الفيديو",
        header_computers: "أجهزة الكمبيوتر وملحقاتها",
        header_health: "الصحة والعناية الشخصية",
        footer_rights: "&copy; 2025 WebWeave. جميع الحقوق محفوظة.",
        footer_design: "تصميم زكريا",
        footer_contact: "اتصل بنا",
        contact_title: "اتصل بنا",
        contact_name: "الاسم",
        contact_name_ph: "اسمك",
        contact_email: "البريد الإلكتروني",
        contact_email_ph: "بريدك الإلكتروني",
        contact_subject: "الموضوع",
        contact_subject_ph: "الموضوع",
        contact_message: "الرسالة",
        contact_message_ph: "رسالتك",
        contact_send: "إرسال الرسالة",
        add_to_cart: "أضف إلى العربة",
        cart_title: "عربة التسوق",
        cart_empty: "عربة التسوق فارغة.",
        cart_subtotal: "المجموع الفرعي",
        cart_checkout: "تابع لعملية الدفع"
    },
    FR: {
        deliver_to: "Livrer à",
        country: "Algérie",
        search_placeholder: "Rechercher sur WebWeave",
        nav_home: "Accueil",
        nav_products: "Produits",
        nav_cart: "Panier",
        cat_gaming: "Jeux Vidéo",
        cat_family: "Pour la Famille",
        cat_electronics: "Électronique",
        cat_home: "Maison & Cuisine",
        cat_computers: "Ordinateurs",
        cat_beauty: "Beauté",
        cat_health: "Santé & Soins",
        cat_toys: "Jouets & Jeux",
        see_more: "Voir plus",
        see_more_btn: "Voir Plus",
        see_less_btn: "Voir Moins",
        header_gaming: "Meilleures ventes Jeux Vidéo",
        header_computers: "Ordinateurs & Accessoires",
        header_health: "Santé & Soins Personnels",
        footer_rights: "&copy; 2025 WebWeave. Tous droits réservés.",
        footer_design: "Conçu par Zakaria",
        footer_contact: "Contactez-nous",
        contact_title: "Contactez-nous",
        contact_name: "Nom",
        contact_name_ph: "Votre Nom",
        contact_email: "Email",
        contact_email_ph: "Votre Email",
        contact_subject: "Sujet",
        contact_subject_ph: "Sujet",
        contact_message: "Message",
        contact_message_ph: "Votre Message",
        contact_send: "Envoyer le message",
        add_to_cart: "Ajouter au panier",
        cart_title: "Panier",
        cart_empty: "Votre panier est vide.",
        cart_subtotal: "Sous-total",
        cart_checkout: "Passer la commande"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const seeMoreBtn = document.getElementById('see-more-btn');
    const hiddenSections = document.getElementById('hidden-sections');
    const heroLinks = document.querySelectorAll('.card a');
    const langSelect = document.getElementById('lang-select');

    // Language Switching Logic
    function updateLanguage(lang) {
        const elements = document.querySelectorAll('[data-i18n]');
        const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
        
        // Update text content
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (key === 'footer_rights') {
                    el.innerHTML = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });

        // Update placeholders
        placeholders.forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Handle Direction (RTL for Arabic)
        if (lang === 'AR') {
            document.body.style.direction = 'rtl';
            document.body.style.textAlign = 'right';
        } else {
            document.body.style.direction = 'ltr';
            document.body.style.textAlign = 'left';
        }

        // Save preference
        localStorage.setItem('selectedLang', lang);
        
        // Update select value if needed (e.g. on page load)
        if (langSelect) {
            langSelect.value = lang;
        }
    }

    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            updateLanguage(e.target.value);
        });

        // Load saved language or default to ENG
        const savedLang = localStorage.getItem('selectedLang') || 'ENG';
        updateLanguage(savedLang);
    }

    if (seeMoreBtn && hiddenSections) {
        seeMoreBtn.addEventListener('click', () => {
            const isHidden = hiddenSections.style.display === 'none';
            const currentLang = langSelect ? langSelect.value : 'ENG';
            
            if (isHidden) {
                hiddenSections.style.display = 'block';
                seeMoreBtn.textContent = translations[currentLang].see_less_btn;
            } else {
                hiddenSections.style.display = 'none';
                seeMoreBtn.textContent = translations[currentLang].see_more_btn;
                // Optional: Scroll back to gaming section or button
                document.getElementById('gaming').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Handle hero card links to ensure sections are visible when clicked
    heroLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#') && href !== '#gaming') {
                // If it's a link to one of the hidden sections
                if (hiddenSections.style.display === 'none') {
                    hiddenSections.style.display = 'block';
                    const currentLang = langSelect ? langSelect.value : 'ENG';
                    if (seeMoreBtn) {
                        seeMoreBtn.textContent = translations[currentLang].see_less_btn;
                    }
                }
            }
        });
    });

    // Cart Logic
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalContainer = document.getElementById('cart-total');
    const subtotalAmount = document.getElementById('subtotal-amount');

    // Add to Cart Functionality
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const productName = card.querySelector('p').textContent;
            const productIconClass = card.querySelector('i').className;
            
            const product = {
                name: productName,
                icon: productIconClass,
                price: 20 // Dummy price
            };

            let cart = JSON.parse(localStorage.getItem('amazonCart')) || [];
            cart.push(product);
            localStorage.setItem('amazonCart', JSON.stringify(cart));

            alert(`${productName} added to cart!`);
        });
    });

    // Display Cart Functionality
    if (cartItemsContainer) {
        const cart = JSON.parse(localStorage.getItem('amazonCart')) || [];
        
        if (cart.length > 0) {
            cartItemsContainer.innerHTML = ''; // Clear empty message
            let total = 0;

            cart.forEach((item, index) => {
                total += item.price;
                const itemDiv = document.createElement('div');
                itemDiv.style.display = 'flex';
                itemDiv.style.alignItems = 'center';
                itemDiv.style.justifyContent = 'space-between';
                itemDiv.style.padding = '10px';
                itemDiv.style.borderBottom = '1px solid #eee';
                itemDiv.style.color = 'black';

                itemDiv.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <div style="font-size: 1.5rem; color: #555; width: 40px; text-align: center;">
                            <i class="${item.icon}"></i>
                        </div>
                        <div>
                            <p style="font-weight: bold;">${item.name}</p>
                            <p style="font-size: 0.85rem; color: #007185;">In Stock</p>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 20px;">
                        <span style="font-weight: bold;">$${item.price}</span>
                        <button class="remove-btn" data-index="${index}" style="background: none; border: none; color: #007185; cursor: pointer; text-decoration: underline; font-size: 0.85rem;">Delete</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemDiv);
            });

            if (cartTotalContainer) {
                cartTotalContainer.style.display = 'block';
                if (subtotalAmount) {
                    subtotalAmount.textContent = `$${total.toFixed(2)}`;
                }
            }

            // Add event listeners to remove buttons
            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const index = e.target.getAttribute('data-index');
                    let currentCart = JSON.parse(localStorage.getItem('amazonCart')) || [];
                    currentCart.splice(index, 1);
                    localStorage.setItem('amazonCart', JSON.stringify(currentCart));
                    location.reload(); // Reload to update view
                });
            });
        }
    }
});
