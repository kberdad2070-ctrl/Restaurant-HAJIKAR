
    // Données de la galerie
    const galleryData = [
        {
            id: 1,
            image: "WhatsApp Image 2025-11-24 at 2.46.24 PM (1).jpeg",
            title: "Restaurant Hajikar",
            description: "Découvrez l'ambiance authentique de notre restaurant"
        },
        {
            id: 2,
            image: "WhatsApp Image 2025-12-02 at 3.53.52 PM.jpeg",
            title: "Tajine de Poulet aux Olives",
            description: "Tajine traditionnel avec poulet mijoté, olives vertes et citron confit"
        },
        {
            id: 3,
            image: "WhatsApp Image 2025-11-24 at 2.42.26 PM (1).jpeg",
            title: "Pastilla au Poulet",
            description: "Feuilles de brick farcies au poulet, aux amandes et à la cannelle"
        },
        {
            id: 4,
            image: "WhatsApp Image 2025-11-24 at 3.06.33 PM (3).jpeg",
            title: "Tajine de Viande",
            description: "Tajine de viande mijotée aux pruneaux et amandes"
        },
        {
            id: 5,
            image: "WhatsApp Image 2025-12-02 at 4.20.10 PM.jpeg",
            title: "Pastilla au Poisson",
            description: "Pastilla au poisson délicatement épicée"
        },
        {
            id: 6,
            image: "WhatsApp Image 2025-12-02 at 4.24.58 PM.jpeg",
            title: "Rfissa Marocaine",
            description: "Rfissa au poulet, lentilles et épices traditionnelles"
        }
    ];

    // Données du menu
    const menuData = [
        {
            id: 1,
            name: "Salade marocaine fraîche",
            description: "Salade fraîche avec tomates, concombres, oignons et persil, assaisonnée d'huile d'olive et de citron",
            price: "80",
            category: "entrees",
            image: "WhatsApp Image 2025-12-02 at 5.47.35 PM.jpeg"
        },
        {
            id: 2,
            name: "Briouates",
            description: "Petits triangles feuilletés farcis au fromage, au poulet ou aux légumes",
            price: "99",
            category: "entrees",
            image: "WhatsApp Image 2025-12-02 at 5.48.43 PM.jpeg"
        },
        {
            id: 3,
            name: "Zaalouk",
            description: "Purée d'aubergines et tomates épicée, servie froide ou tiède avec du pain",
            price: "70",
            category: "entrees",
            image: "WhatsApp Image 2025-12-02 at 5.49.03 PM.jpeg"
        },
        {
            id: 4,
            name: "Soupe aux légumes de saison",
            description: "Une entrée légère et saine pour commencer le repas",
            price: "100",
            category: "entrees",
            image: "WhatsApp Image 2025-12-02 at 5.54.56 PM.jpeg"
        },
        {
            id: 5,
            name: "Salade Taktouka",
            description: "Mélange de poivrons rouges et tomates, légèrement relevé à l'ail et paprika",
            price: "60",
            category: "entrees",
            image: "WhatsApp Image 2025-12-02 at 5.51.02 PM.jpeg"
        },
        {
            id: 6,
            name: "Salade Méchouia",
            description: "Mélange de poivrons, tomates et oignons grillés, assaisonné à l'huile d'olive",
            price: "65",
            category: "entrees",
            image: "WhatsApp Image 2025-12-02 at 5.47.58 PM.jpeg"
        },
        {
            id: 7,
            name: "Mini brochettes",
            description: "Petites brochettes de poulet ou de kefta épicée, parfaites en amuse-bouche",
            price: "89",
            category: "entrees",
            image: "WhatsApp Image 2025-12-02 at 5.46.59 PM.jpeg"
        },
        {
            id: 8,
            name: "Tajine de poulet aux olives",
            description: "Tajine traditionnel avec poulet mijoté, olives vertes et citron confit, servi avec du pain marocain",
            price: "120",
            category: "plats",
            image: "WhatsApp Image 2025-12-02 at 3.53.52 PM.jpeg"
        },
        {
            id: 9,
            name: "Couscous royal",
            description: "Couscous aux sept légumes accompagné d'agneau, de poulet et de merguez",
            price: "200",
            category: "plats",
            image: "WhatsApp Image 2025-11-24 at 2.46.24 PM (1).jpeg"
        },
        {
            id: 10,
            name: "Pastilla au poulet",
            description: "Feuilles de brick farcies au poulet, aux amandes et à la cannelle, saupoudrée de sucre glace",
            price: "300",
            category: "plats",
            image: "WhatsApp Image 2025-11-24 at 2.42.26 PM (1).jpeg"
        },
        {
            id: 11,
            name: "Tajine de viande",
            description: "Tajine de viande mijotée aux pruneaux, parfumée à la cannelle et au sésame, délicatement caramélisée pour offrir une saveur sucrée-salée authentique",
            price: "200",
            category: "plats",
            image: "WhatsApp Image 2025-11-24 at 3.06.33 PM (3).jpeg"
        },
        {
            id: 12,
            name: "Tajine poulet au agneau",
            description: "Viande mijotée lentement avec légumes et épices, un plat riche en saveurs.",
            price: "160",
            category: "plats",
            image: "WhatsApp Image 2025-12-04 at 2.31.47 PM.jpeg"
        },
        {
            id: 13,
            name: "Pastilla poisson",
            description: "Pastilla au poisson délicatement épicée, garnie d'herbes fraîches et d'amandes, croustillante et savoureuse",
            price: "500",
            category: "plats",
            image: "WhatsApp Image 2025-12-02 at 4.20.10 PM.jpeg"
        },
        {
            id: 14,
            name: "Rfissa",
            description: "Rfissa marocaine au poulet, lentilles et épices, servie sur de fines crêpes feuilletées",
            price: "600",
            category: "plats",
            image: "WhatsApp Image 2025-12-02 at 4.24.58 PM.jpeg"
        },
        {
            id: 15,
            name: "Djaj Mhammar",
            description: "Poulet rôti aux épices marocaines traditionnelles, croustillant à l'extérieur et tendre à l'intérieur",
            price: "400",
            category: "plats",
            image: "WhatsApp Image 2025-12-02 at 4.25.09 PM.jpeg"
        },
         {
            id: 16,
            name: "Tanjia marrakchia",
            description: "Viande cuite lentement dans une jarre avec épices et huile d’olive, fondante et parfumée.",
            price: "500",
            category: "plats",
            image: "WhatsApp Image 2025-12-04 at 2.48.25 PM.jpeg"
        },
         {
            id: 17,
            name: "Harira",
            description: "Soupe traditionnelle riche en tomates, lentilles et pois chiches, parfaite pour se réchauffer.",
            price: "100",
            category: "plats",
            image: "WhatsApp Image 2025-12-04 at 1.02.09 PM.jpeg"
        },
         {
            id: 18,
            name: "Makfoul",
            description: "Plat traditionnel de viande et légumes cuits lentement à la vapeur, parfumé aux herbes et épices marocaines, tendre et savoureux",
            price: "200",
            category: "plats",
            image: "WhatsApp Image 2025-12-04 at 1.09.21 PM.jpeg"
        },
         {
            id: 19,
            name: "Seffa au poulet",
            description: "Semoule douce garnie de raisins secs et amandes, parfois accompagnée de poulet, légère et parfumée.",
            price: "300",
            category: "plats",
            image: "WhatsApp Image 2025-12-04 at 1.14.38 PM.jpeg"
        },
        {
            id: 20,
            name: "Kefta Mkaouara",
            description: "Boulettes de viande hachée mijotées dans une sauce tomate parfumée aux épices marocaines.",
            price: "350",
            category: "plats",
            image: "WhatsApp Image 2025-12-04 at 1.15.54 PM.jpeg"
        },
        {
            id: 21,
            name: "Tiramisu",
            description: "Dessert italien crémeux au café et mascarpone",
            price: "99",
            category: "desserts",
            image: "WhatsApp Image 2025-12-02 at 6.34.33 PM.jpeg"
        },
         {
            id: 22,
            name: "Zalija",
            description: "Douceur marocaine croquante au sésame, cacahuètes et miel, idéale pour finir le repas en gourmandise.",
            price: "70",
            category: "desserts",
            image: "WhatsApp Image 2025-12-04 at 12.25.20 PM.jpeg"
        },
        {
            id: 23,
            name: "cupcakes",
            description: "Petits gâteaux moelleux au chocolat, surmontés d’une crème chocolatée onctueuse, pour une explosion de douceur à chaque bouchée.",
            price: "80",
            category: "desserts",
            image: "WhatsApp Image 2025-12-04 at 12.53.45 PM.jpeg"
        },
        {
            id: 24,
            name: "Cake au citron",
            description: "Moelleux et léger, notre cake au citron est parfumé aux zestes frais et délicatement sucré. Une touche d’acidité parfaite pour finir le repas en douceur.",
            price: "70",
            category: "desserts",
            image: "WhatsApp Image 2025-12-04 at 12.46.00 PM.jpeg"
        },
        {
            id: 25,
            name: "verrine fruits-yaourt",
            description: "Verrine fraîche de fruits de saison, accompagnée de yaourt onctueux, légère et délicieuse à chaque cuillère",
            price: "90",
            category: "desserts",
            image: "WhatsApp Image 2025-12-04 at 12.35.29 PM.jpeg"
        },

        {
            id: 26,
            name: "Mhancha aux amandes",
            description: "Serpentin de pâte fine farci à la pâte d'amande et parfumé à la fleur d'oranger",
            price: "80",
            category: "desserts",
            image: "WhatsApp Image 2025-12-02 at 6.35.09 PM.jpeg"
        },
        {
            id: 27,
            name: "Ghriba",
            description: "Biscuits fondants à base d'amandes, de coco ou de sésame",
            price: "90",
            category: "desserts",
            image: "WhatsApp Image 2025-12-02 at 6.34.54 PM.jpeg"
        },
        {
            id: 28,
            name: "Sellou (Sfouf)",
            description: "Mélange de farine torréfiée, amandes et graines, au goût riche et traditionnel",
            price: "100",
            category: "desserts",
            image: "WhatsApp Image 2025-12-02 at 6.35.24 PM.jpeg"
        },
        {
            id: 29,
            name: "Chebakia",
            description: "Pâtisserie au miel et graines de sésame, croustillante et parfumée",
            price: "80",
            category: "desserts",
            image: "WhatsApp Image 2025-12-02 at 6.34.43 PM.jpeg"
        },
        {
            id: 30,
            name: "Thé à la menthe",
            description: "Thé vert à la menthe fraîche, préparé selon la tradition marocaine",
            price: "50",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.19.32 PM.jpeg"
        },
        {
            id: 31,
            name: "Jus d'orange pressé",
            description: "Jus d'orange fraîchement pressé, servi froid",
            price: "70",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.23.51 PM.jpeg"
        },
        {
            id: 32,
            name: "Jus de citron",
            description: "Citron frais, parfois aromatisé à la fleur d'oranger",
            price: "80",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.20.51 PM.jpeg"
        },
        {
            id: 33,
            name: "Jus d'avocat",
            description: "Crémeux, souvent mélangé avec lait et fruits secs",
            price: "80",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.49.54 PM.jpeg"
        },
        {
            id: 34,
            name: "Jus de fraise",
            description: "Doux et fruité, idéal en été",
            price: "88",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.21.23 PM.jpeg"
        },
        {
            id: 35,
            name: "Jus de cocktail",
            description: "Mélange de fruits variés selon la saison",
            price: "99",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.20.30 PM.jpeg"
        },
        {
            id: 36,
            name: "Café espresso",
            description: "Café espresso riche et intense, servi serré",
            price: "40",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.19.50 PM.jpeg"
        },
        {
            id: 37,
            name: "Café noir",
            description: "Café noir corsé et parfumé, servi sans lait",
            price: "40",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 8.34.45 PM.jpeg"
        },
        {
            id: 38,
            name: "Cappuccino",
            description: "Cappuccino onctueux avec espresso et mousse de lait légère",
            price: "45",
            category: "boissons",
            image: "WhatsApp Image 2025-12-02 at 7.19.39 PM.jpeg"
        }
    ];

    // Données des témoignages
    const testimonialsData = [
        {
            id: 1,
            name: "Fatima Zahra",
            visit: "Mai 2025",
            rating: 5,
            comment: "Une expérience exceptionnelle ! Le couscous royal est tout simplement délicieux, les saveurs sont authentiques et le service est impeccable. Je recommande vivement !",
            date: "15 mai 2025",
            avatar: "FZ"
        },
        {
            id: 2,
            name: "Karim Alami",
            visit: "Avril 2025",
            rating: 5,
            comment: "Meilleur restaurant marocain de la ville. L'ambiance est chaleureuse, la décoration authentique et les plats sont préparés avec soin. Le tajine d'agneau aux pruneaux est à tomber !",
            date: "22 avril 2025",
            avatar: "KA"
        },
        {
            id: 3,
            name: "Sophie Martin",
            visit: "Juin 2025",
            rating: 4,
            comment: "Très bon restaurant, nous avons passé une excellente soirée. Les briouates en entrée étaient délicieuses. Le service était un peu lent mais le personnel très sympathique.",
            date: "10 juin 2025",
            avatar: "SM"
        },
        {
            id: 4,
            name: "Ahmed Bennani",
            visit: "Mars 2025",
            rating: 5,
            comment: "En tant que marocain, je peux dire que ce restaurant sert une cuisine vraiment authentique. Le thé à la menthe est parfaitement préparé. Félicitations à toute l'équipe !",
            date: "5 mars 2025",
            avatar: "AB"
        },
        {
            id: 5,
            name: "Laura Dupont",
            visit: "Février 2025",
            rating: 3,
            comment: "Bonne expérience globale. Les plats sont savoureux mais un peu chers. L'ambiance est agréable mais un peu bruyante. Je reviendrai pour essayer d'autres spécialités.",
            date: "18 février 2025",
            avatar: "LD"
        },
        {
            id: 6,
            name: "Youssef Chahidi",
            visit: "Janvier 2025",
            rating: 5,
            comment: "J'ai célébré mon anniversaire ici avec ma famille. Tout était parfait : la nourriture, le service, l'ambiance. Merci pour cette belle soirée !",
            date: "30 janvier 2025",
            avatar: "YC"
        },
        {
            id: 7,
            name: "Catherine Leroy",
            visit: "Décembre 2025",
            rating: 4,
            comment: "Délicieux repas, les saveurs sont incroyables. J'ai particulièrement aimé la pastilla. Le restaurant est bien décoré et l'accueil est chaleureux.",
            date: "15 décembre 2025",
            avatar: "CL"
        },
        {
            id: 8,
            name: "Mehdi El Fassi",
            visit: "Novembre 2025",
            rating: 2,
            comment: "Déçu par le service qui était très lent ce soir-là. La nourriture était bonne mais pas exceptionnelle. Je m'attendais à mieux compte tenu des prix.",
            date: "8 novembre 2025",
            avatar: "MF"
        },
        {
            id: 9,
            name: "Isabelle Moreau",
            visit: "Octobre 2025",
            rating: 5,
            comment: "Une véritable découverte ! Je ne connaissais pas la cuisine marocaine et j'ai été enchantée. Les saveurs sont subtiles et délicates. Je reviendrai avec des amis.",
            date: "20 octobre 2025",
            avatar: "IM"
        },
        {
            id: 10,
            name: "Rachid Naciri",
            visit: "Septembre 2025",
            rating: 4,
            comment: "Restaurant de qualité avec une cuisine authentique. J'ai apprécié l'ambiance et la musique traditionnelle. Le seul bémol : les portions pourraient être un peu plus généreuses.",
            date: "12 septembre 2025",
            avatar: "RN"
        }
    ];

    // Variables globales
    let currentPage = 1;
    const itemsPerPage = 6;
    let filteredTestimonials = [...testimonialsData];
    let galleryCurrentSlide = 0;
    let galleryInterval;

    // Rotation de l'image
    let rotationAngle = 0;
    function rotateImage() {
        const rotatingImage = document.getElementById('rotating-image');
        if (rotatingImage) {
            rotationAngle += 0.5;
            rotatingImage.style.transform = `rotate(${rotationAngle}deg)`;
            requestAnimationFrame(rotateImage);
        }
    }

    // Initialisation lorsque la page est chargée
    document.addEventListener('DOMContentLoaded', function() {
        // Démarrer la rotation de l'image
        rotateImage();
        
        // Générer le menu
        generateMenuItems();
        
        // Générer la galerie
        generateGallery();
        
        // Générer les témoignages
        generateTestimonials();
        
        // Gestion du menu mobile
        setupMobileMenu();
        
        // Gestion du filtre des catégories de menu
        setupMenuFilter();
        
        // Gestion du formulaire de réservation
        setupReservationForm();
        
        // Gestion du défilement de l'en-tête
        setupHeaderScroll();
        
        // Gestion des onglets
        setupTabs();
        
        // Gestion des filtres de témoignages
        setupTestimonialsFilters();
        
        // Gestion de la notation par étoiles
        setupStarRating();
        
        // Gestion du formulaire de témoignage
        setupTestimonialForm();
        
        // Démarrer la rotation automatique de la galerie
        startGalleryAutoRotation();
    });

    // Générer la galerie
    function generateGallery() {
        const gallerySlider = document.getElementById('gallerySlider');
        const galleryDots = document.getElementById('galleryDots');
        const galleryPrev = document.getElementById('galleryPrev');
        const galleryNext = document.getElementById('galleryNext');
        
        // Créer les diapositives et les points
        galleryData.forEach((item, index) => {
            // Créer la diapositive
            const slide = document.createElement('div');
            slide.className = 'gallery-slide';
            if (index === 0) slide.classList.add('active');
            
            slide.innerHTML = `
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="gallery-caption">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `;
            
            gallerySlider.appendChild(slide);
            
            // Créer le point
            const dot = document.createElement('div');
            dot.className = 'gallery-dot';
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            galleryDots.appendChild(dot);
        });
        
        // Variables locales pour les fonctions de navigation
        const slides = document.querySelectorAll('.gallery-slide');
        const dots = document.querySelectorAll('.gallery-dot');
        
        // Fonction pour aller à une diapositive spécifique
        function goToSlide(n) {
            slides[galleryCurrentSlide].classList.remove('active');
            dots[galleryCurrentSlide].classList.remove('active');
            
            galleryCurrentSlide = (n + slides.length) % slides.length;
            
            slides[galleryCurrentSlide].classList.add('active');
            dots[galleryCurrentSlide].classList.add('active');
            
            // Redémarrer l'intervalle automatique
            restartGalleryInterval();
        }
        
        // Fonction pour passer à la diapositive suivante
        function nextSlide() {
            goToSlide(galleryCurrentSlide + 1);
        }
        
        // Fonction pour passer à la diapositive précédente
        function prevSlide() {
            goToSlide(galleryCurrentSlide - 1);
        }
        
        // Événements des boutons de navigation
        galleryPrev.addEventListener('click', prevSlide);
        galleryNext.addEventListener('click', nextSlide);
        
        // Exposer les fonctions globalement
        window.nextSlide = nextSlide;
        window.prevSlide = prevSlide;
        window.goToSlide = goToSlide;
    }

    // Démarrer la rotation automatique de la galerie
    function startGalleryAutoRotation() {
        galleryInterval = setInterval(() => {
            const nextIndex = (galleryCurrentSlide + 1) % galleryData.length;
            if (window.goToSlide) {
                window.goToSlide(nextIndex);
            }
        }, 2000);
    }

    // Redémarrer l'intervalle de la galerie
    function restartGalleryInterval() {
        clearInterval(galleryInterval);
        startGalleryAutoRotation();
    }

    // Gestion des onglets
    function setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn, .tab-link');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const tabId = this.dataset.tab;
                
                // Mettre à jour les boutons d'onglets
                document.querySelectorAll('.tab-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                document.querySelectorAll('.tab-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                // Activer le bouton correspondant
                document.querySelectorAll(`[data-tab="${tabId}"]`).forEach(el => {
                    el.classList.add('active');
                });
                
                // Afficher le contenu de l'onglet
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                document.getElementById(`${tabId}-tab`).classList.add('active');
                
                // Fermer le menu mobile si ouvert
                const navLinks = document.getElementById('navLinks');
                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                if (navLinks.classList.contains('open')) {
                    navLinks.classList.remove('open');
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
                
                // Faire défiler vers la section des onglets
                document.querySelector('.tabs-section').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    }

    // Générer les éléments du menu
    function generateMenuItems() {
        const menuItemsContainer = document.getElementById('menuItems');
        menuItemsContainer.innerHTML = '';
        
        menuData.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.dataset.category = item.category;
            
            menuItem.innerHTML = `
                <div class="menu-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="menu-item-content">
                    <div class="menu-item-title">
                        <h3>${item.name}</h3>
                        <span class="menu-item-price">${item.price} DH</span>
                    </div>
                    <p>${item.description}</p>
                </div>
            `;
            
            menuItemsContainer.appendChild(menuItem);
        });
    }

    // Générer les témoignages
    function generateTestimonials() {
        const testimonialsList = document.getElementById('testimonialsList');
        testimonialsList.innerHTML = '';
        
        // Calculer les témoignages à afficher pour la page actuelle
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const testimonialsToShow = filteredTestimonials.slice(startIndex, endIndex);
        
        if (testimonialsToShow.length === 0) {
            testimonialsList.innerHTML = '<p class="text-center" style="grid-column: 1 / -1;">Aucun témoignage ne correspond à ce filtre.</p>';
            return;
        }
        
        testimonialsToShow.forEach(testimonial => {
            const testimonialCard = document.createElement('div');
            testimonialCard.className = 'testimonial-card';
            testimonialCard.dataset.rating = testimonial.rating;
            
            // Générer les étoiles
            let starsHTML = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= testimonial.rating) {
                    starsHTML += '<i class="fas fa-star"></i>';
                } else {
                    starsHTML += '<i class="far fa-star"></i>';
                }
            }
            
            testimonialCard.innerHTML = `
                <div class="testimonial-header">
                    <div class="client-info">
                        <div class="client-avatar">${testimonial.avatar}</div>
                        <div>
                            <div class="client-name">${testimonial.name}</div>
                            <div class="client-visit">Visite : ${testimonial.visit}</div>
                        </div>
                    </div>
                    <div class="testimonial-rating">${starsHTML}</div>
                </div>
                <div class="testimonial-content">
                    <p>"${testimonial.comment}"</p>
                </div>
                <div class="testimonial-date">${testimonial.date}</div>
            `;
            
            testimonialsList.appendChild(testimonialCard);
        });
        
        // Générer la pagination
        generatePagination();
        
        // Mettre à jour les statistiques
        updateRatingStats();
    }

    // Générer la pagination
    function generatePagination() {
        const pagination = document.getElementById('pagination');
        pagination.innerHTML = '';
        
        const totalPages = Math.ceil(filteredTestimonials.length / itemsPerPage);
        
        if (totalPages <= 1) return;
        
        // Bouton précédent
        if (currentPage > 1) {
            const prevBtn = document.createElement('div');
            prevBtn.className = 'page-btn';
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            prevBtn.addEventListener('click', function() {
                currentPage--;
                generateTestimonials();
            });
            pagination.appendChild(prevBtn);
        }
        
        // Pages
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('div');
            pageBtn.className = 'page-btn';
            if (i === currentPage) pageBtn.classList.add('active');
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', function() {
                currentPage = i;
                generateTestimonials();
            });
            pagination.appendChild(pageBtn);
        }
        
        // Bouton suivant
        if (currentPage < totalPages) {
            const nextBtn = document.createElement('div');
            nextBtn.className = 'page-btn';
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            nextBtn.addEventListener('click', function() {
                currentPage++;
                generateTestimonials();
            });
            pagination.appendChild(nextBtn);
        }
    }

    // Mettre à jour les statistiques de notation
    function updateRatingStats() {
        if (filteredTestimonials.length === 0) return;
        
        // Calculer la moyenne
        const totalRating = filteredTestimonials.reduce((sum, testimonial) => sum + testimonial.rating, 0);
        const averageRating = totalRating / filteredTestimonials.length;
        
        // Mettre à jour l'affichage
        document.getElementById('averageRating').textContent = averageRating.toFixed(1);
        
        // Mettre à jour les étoiles
        const averageStars = document.getElementById('averageStars');
        averageStars.innerHTML = '';
        
        const fullStars = Math.floor(averageRating);
        const hasHalfStar = averageRating % 1 >= 0.5;
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                averageStars.innerHTML += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                averageStars.innerHTML += '<i class="fas fa-star-half-alt"></i>';
            } else {
                averageStars.innerHTML += '<i class="far fa-star"></i>';
            }
        }
    }

    // Gestion du menu mobile
    function setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('open');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
        
        // Fermer le menu mobile lorsqu'on clique sur un lien
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('open');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // Gestion du filtre des catégories de menu
    function setupMenuFilter() {
        const categoryButtons = document.querySelectorAll('.category-btn');
        const menuItems = document.querySelectorAll('.menu-item');
        
        categoryButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                const category = this.dataset.category;
                
                // Filtrer les éléments du menu
                menuItems.forEach(item => {
                    if (category === 'all' || item.dataset.category === category) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.classList.add('hidden');
                        }, 300);
                    }
                });
            });
        });
    }

    // Gestion du formulaire de réservation
    function setupReservationForm() {
        const reservationForm = document.getElementById('reservationForm');
        
        // Définir la date minimale à aujourd'hui
        const dateInput = reservationForm.querySelector('input[type="date"]');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
            dateInput.value = today;
        }
        
        // Définir l'heure par défaut
        const timeInput = reservationForm.querySelector('input[type="time"]');
        if (timeInput) {
            timeInput.value = "19:00";
        }
        
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs du formulaire
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const date = this.querySelector('input[type="date"]').value;
            const time = this.querySelector('input[type="time"]').value;
            const guests = this.querySelector('input[type="number"]').value;
            
            // Validation simple
            if (!name || !email || !phone || !date || !time || !guests) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Ici, normalement, on enverrait les données à un serveur
            // Pour cet exemple, on simule juste un envoi réussi
            
            // Réinitialiser le formulaire
            this.reset();
            
            // Réinitialiser la date et l'heure
            if (dateInput) dateInput.value = today;
            if (timeInput) timeInput.value = "19:00";
            
            // Afficher un message de confirmation
            alert(`Merci ${name}! Votre réservation pour ${guests} personnes le ${date} à ${time} a été enregistrée. Nous vous contacterons au ${phone} pour confirmation.`);
        });
    }

    // Gestion du défilement de l'en-tête
    function setupHeaderScroll() {
        const header = document.getElementById('header');
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Gestion des filtres de témoignages
    function setupTestimonialsFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Retirer la classe active de tous les boutons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                const filterValue = this.dataset.filter;
                
                // Filtrer les témoignages
                if (filterValue === 'all') {
                    filteredTestimonials = [...testimonialsData];
                } else {
                    filteredTestimonials = testimonialsData.filter(
                        testimonial => testimonial.rating === parseInt(filterValue)
                    );
                }
                
                // Réinitialiser à la première page
                currentPage = 1;
                
                // Régénérer les témoignages
                generateTestimonials();
            });
        });
    }

    // Gestion de la notation par étoiles
    function setupStarRating() {
        const stars = document.querySelectorAll('.star-rating .star');
        const ratingInput = document.getElementById('userRating');
        
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const value = parseInt(this.dataset.value);
                ratingInput.value = value;
                
                // Mettre à jour l'affichage des étoiles
                stars.forEach((s, index) => {
                    if (index < value) {
                        s.querySelector('i').classList.remove('far');
                        s.querySelector('i').classList.add('fas');
                        s.classList.add('active');
                    } else {
                        s.querySelector('i').classList.remove('fas');
                        s.querySelector('i').classList.add('far');
                        s.classList.remove('active');
                    }
                });
            });
            
            // Effet au survol
            star.addEventListener('mouseover', function() {
                const value = parseInt(this.dataset.value);
                
                stars.forEach((s, index) => {
                    if (index < value) {
                        s.querySelector('i').classList.add('fas');
                        s.querySelector('i').classList.remove('far');
                    }
                });
            });
            
            star.addEventListener('mouseout', function() {
                const currentRating = parseInt(ratingInput.value);
                
                stars.forEach((s, index) => {
                    if (index >= currentRating) {
                        s.querySelector('i').classList.remove('fas');
                        s.querySelector('i').classList.add('far');
                    }
                });
            });
        });
    }

    // Gestion du formulaire de témoignage
    function setupTestimonialForm() {
        const form = document.getElementById('testimonialForm');
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs du formulaire
            const name = document.getElementById('userName').value;
            const email = document.getElementById('userEmail').value;
            const visit = document.getElementById('userVisit').value;
            const comment = document.getElementById('userComment').value;
            const rating = parseInt(document.getElementById('userRating').value);
            
            // Validation
            if (rating === 0) {
                alert('Veuillez donner une note en cliquant sur les étoiles.');
                return;
            }
            
            if (!name || !email || !comment) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Créer un nouveau témoignage
            const newTestimonial = {
                id: testimonialsData.length + 1,
                name: name,
                visit: visit || "Récemment",
                rating: rating,
                comment: comment,
                date: new Date().toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                }),
                avatar: name.split(' ').map(n => n[0]).join('').toUpperCase()
            };
            
            // Ajouter aux données
            testimonialsData.unshift(newTestimonial);
            filteredTestimonials = [...testimonialsData];
            
            // Réinitialiser le formulaire
            form.reset();
            
            // Réinitialiser les étoiles
            document.querySelectorAll('.star-rating .star').forEach(star => {
                star.querySelector('i').classList.remove('fas');
                star.querySelector('i').classList.add('far');
                star.classList.remove('active');
            });
            document.getElementById('userRating').value = 0;
            
            // Revenir au filtre "Tous"
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.filter === 'all') {
                    btn.classList.add('active');
                }
            });
            
            // Régénérer les témoignages
            currentPage = 1;
            generateTestimonials();
            
            // Afficher un message de confirmation
            alert('Merci pour votre témoignage ! Il a été ajouté avec succès.');
        });
    }
