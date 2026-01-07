document.addEventListener('DOMContentLoaded', function () {

    // --------------------------------------------------------
    // 1. Menu Burger avec icône changeante
    // --------------------------------------------------------
    const burgerMenu = document.querySelector('.burger-menu');
    const menu = document.querySelector('.menu');
    const iconBurger = burgerMenu ? burgerMenu.querySelector('i') : null;

    if (burgerMenu) {
        burgerMenu.addEventListener('click', function () {
            menu.classList.toggle('actif');

            if (menu.classList.contains('actif')) {
                iconBurger.classList.remove('fa-bars');
                iconBurger.classList.add('fa-xmark');
            } else {
                iconBurger.classList.remove('fa-xmark');
                iconBurger.classList.add('fa-bars');
            }
        });
    }

    // --------------------------------------------------------
    // 2. Gestion automatique du lien "Actif"
    // --------------------------------------------------------
    const cheminActuel = window.location.pathname.split("/").pop() || "index.html";
    const liensMenu = document.querySelectorAll('.menu a');

    liensMenu.forEach(lien => {
        const hrefLien = lien.getAttribute('href');
        if (hrefLien === cheminActuel) {
            lien.classList.add('active');
        }
    });

    // --------------------------------------------------------
    // 3. Carte Leaflet (Pages À propos & Contact)
    // --------------------------------------------------------
    const mapDiv = document.getElementById('map');
    if (mapDiv) {
        // Coordonnées de Paris (centre par défaut)
        const lat = 48.8566;
        const lon = 2.3522;
        const macarte = L.map('map').setView([lat, lon], 6);

        // Tuiles: CartoDB Light (plus joli/pro) ou OSM standard
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
            maxZoom: 19
        }).addTo(macarte);

        // Icône personnalisée
        const customIcon = (color) => L.divIcon({
            className: 'custom-pin',
            html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 3px 6px rgba(0,0,0,0.3);"></div>`,
            iconSize: [14, 14],
            iconAnchor: [7, 7]
        });

        // Marqueurs
        const locations = [
            { name: "Île-de-France (Siège)", coords: [48.8584, 2.3512], color: "#e11d48" }, // Rose
            { name: "Nouvelle-Aquitaine", coords: [44.8378, -0.5792], color: "#3b82f6" }, // Bleu
            { name: "Occitanie", coords: [43.6047, 1.4442], color: "#22c55e" }, // Vert
            { name: "Centre-Val de Loire", coords: [47.5406, 1.5419], color: "#eab308" } // Jaune
        ];

        locations.forEach(loc => {
            L.marker(loc.coords, { icon: customIcon(loc.color) })
                .addTo(macarte)
                .bindPopup(`<b>${loc.name}</b>`);
        });
    }

    // --------------------------------------------------------
    // 4. Onglets Services (Page Accueil)
    // --------------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Désactiver tous les boutons et contenus
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // Activer l'élément cliqué
                btn.classList.add('active');

                // Afficher le contenu correspondant
                const targetId = btn.getAttribute('data-tab');
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }

    // --------------------------------------------------------
    // 5. Accordéon FAQ (Page Contact)
    // --------------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            item.addEventListener('click', () => {
                // Fermer les autres (optionnel, pour faire un vrai accordéon)
                faqItems.forEach(other => {
                    if (other !== item) other.classList.remove('active');
                });
                // Basculer l'actuel
                item.classList.toggle('active');
            });
        });
    }
});
