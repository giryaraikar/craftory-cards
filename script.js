const INSTAGRAM_USER = "craftorycards";
    const INITIAL_CARDS = [{"id": 1, "title": "Crimson Velvet & Gold Calendar Nikah Invitation", "category": "Nikah & Wedding", "price": "Custom Quote", "badge": "Royal Printed", "description": "Luxury ivory cardstock featuring a custom Save-the-Date calendar highlight, red velvet ribbon bow, and gold calligraphy.", "image": "assets/card-01.jpg"}, {"id": 2, "title": "Olive Emerald Sleeve & Satin Bow Wedding Invite", "category": "Nikah & Wedding", "price": "Custom Quote", "badge": "Signature Sleeve", "description": "Deep olive-emerald pocket sleeve adorned with a satin bow, baby's breath floral sprig, and custom gold monogram.", "image": "assets/card-02.jpg"}, {"id": 3, "title": "Floral Bismillah Aqiqah Ceremony E-Invite", "category": "Aqiqah & Baby", "price": "Custom Quote", "badge": "Digital + QR Map", "description": "Serene botanical blue digital invitation with Islamic calligraphy, family details, and scannable venue location QR code.", "image": "assets/card-03.jpg"}, {"id": 4, "title": "Alhamdulillah Baby Girl Arrival Announcement", "category": "Aqiqah & Baby", "price": "Custom Quote", "badge": "Baby Announcement", "description": "Soft cream & gold-script digital announcement card with watercolor bassinet illustration and custom ribbon banner.", "image": "assets/card-04.jpg"}, {"id": 5, "title": "Diamond Ring Box Save-The-Date Engagement Card", "category": "Engagement", "price": "Custom Quote", "badge": "Save The Date", "description": "Romantic editorial Save-The-Date digital card featuring velvet ring boxes, clean modern serif typography, and event timing.", "image": "assets/card-05.jpg"}, {"id": 6, "title": "Lavender Rose Arch Engagement Invitation", "category": "Engagement", "price": "Custom Quote", "badge": "Floral + QR Map", "description": "Pastel floral archway e-invite with Arabic blessing calligraphy, couple names, venue details, and instant map QR code.", "image": "assets/card-06.jpg"}, {"id": 7, "title": "Editorial Ring Portrait Engagement Party Invite", "category": "Engagement", "price": "Custom Quote", "badge": "Luxury E-Card", "description": "Warm cinematic engagement celebration invitation with modern display serif typography and full venue details.", "image": "assets/card-07.jpg"}, {"id": 8, "title": "Custom Home Illustration Housewarming Invite", "category": "Housewarming", "price": "Custom Quote", "badge": "Custom Portrait", "description": "Bespoke watercolor-style illustration of your new home paired with script calligraphy and scannable location QR code.", "image": "assets/card-08.jpg"}, {"id": 9, "title": "Royal Gold & Floral Business Menu / Rate Card", "category": "Business & Flyers", "price": "Custom Quote", "badge": "Brand Flyer", "description": "Custom luxury promotional flyer and service menu card designed with ornate borders, photo collage, and contact details.", "image": "assets/card-09.jpg"}];

    let cards = [];
    try {
      const saved = localStorage.getItem("craftory_real_portfolio_v1");
      cards = saved ? JSON.parse(saved) : INITIAL_CARDS;
    } catch (e) {
      cards = INITIAL_CARDS;
    }

    let favorites = [];
    try {
      favorites = JSON.parse(localStorage.getItem("craftory_favs_v1") || "[]");
    } catch (e) {}

    let activeCategory = "All";
    let selectedCard = null;

    function renderCategoryPills() {
      const cats = ["All", ...new Set(cards.map(c => c.category).filter(Boolean))];
      document.getElementById("categoryPills").innerHTML = cats.map(cat => `
        <button class="pill ${cat === activeCategory ? 'active' : ''}" onclick="setCategory('${cat.replace(/'/g, "\'")}')">
          ${cat}
        </button>
      `).join("");
    }

    function setCategory(cat) {
      activeCategory = cat;
      renderCategoryPills();
      renderCatalog();
    }

    function toggleFav(id, e) {
      e.stopPropagation();
      if (favorites.includes(id)) {
        favorites = favorites.filter(x => x !== id);
      } else {
        favorites.push(id);
      }
      try { localStorage.setItem("craftory_favs_v1", JSON.stringify(favorites)); } catch (err) {}
      renderCatalog();
    }

    function renderCatalog() {
      const q = document.getElementById("searchInput").value.toLowerCase();
      const filtered = cards.filter(c => {
        const matchCat = activeCategory === "All" || c.category === activeCategory;
        const matchText = c.title.toLowerCase().includes(q) ||
                          c.description.toLowerCase().includes(q) ||
                          c.category.toLowerCase().includes(q);
        return matchCat && matchText;
      });

      const grid = document.getElementById("catalogGrid");
      if (filtered.length === 0) {
        grid.innerHTML = `<p class="sans" style="grid-column:1/-1; text-align:center; color:var(--muted); padding:44px;">No cards match your search.</p>`;
        return;
      }

      grid.innerHTML = filtered.map(item => {
        const liked = favorites.includes(item.id);
        return `
          <div class="card">
            <div class="card-visual" onclick="openLightbox(${item.id})">
              <button class="fav-btn ${liked ? 'liked' : ''}" onclick="toggleFav(${item.id}, event)" title="Save Favorite">
                ${liked ? '&#9829;' : '&#9825;'}
              </button>
              ${item.badge ? `<span class="badge-pill sans">${item.badge}</span>` : ''}
              <img src="${item.image}" alt="${item.title}" loading="lazy" />
              <span class="zoom-hint sans">&#128269; Tap to Zoom</span>
            </div>
            <div class="card-body">
              <div>
                <div class="card-top-row sans">
                  <span class="card-cat">${item.category}</span>
                  <span class="card-price">${item.price}</span>
                </div>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc sans">${item.description}</p>
              </div>
              <div class="card-btns sans">
                <button class="btn-royal" onclick="openOrderModal(${item.id})">Order on Instagram</button>
                <button class="btn-outline" onclick="openLightbox(${item.id})">View Full</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function openLightbox(id) {
      const card = cards.find(c => c.id === id);
      if (!card) return;
      document.getElementById("lightboxImage").src = card.image;
      document.getElementById("lightboxTitle").textContent = card.title;
      document.getElementById("lightboxDesc").textContent = card.description;
      document.getElementById("lightboxOrderBtn").onclick = () => {
        document.getElementById("lightboxModal").classList.remove("open");
        openOrderModal(id);
      };
      document.getElementById("lightboxModal").classList.add("open");
    }

    function closeLightbox(e) {
      if (e.target.id === "lightboxModal") {
        document.getElementById("lightboxModal").classList.remove("open");
      }
    }

    function openOrderModal(id) {
      selectedCard = cards.find(c => c.id === id);
      if (!selectedCard) return;
      document.getElementById("modalTitle").textContent = selectedCard.title;
      document.getElementById("modalPrice").textContent = selectedCard.price;
      document.getElementById("orderModal").classList.add("open");
    }

    function openCustomOrder() {
      selectedCard = { title: "Custom Bespoke Invitation / Card", price: "Custom Quote" };
      document.getElementById("modalTitle").textContent = selectedCard.title;
      document.getElementById("modalPrice").textContent = "Custom Quote via Instagram DM";
      document.getElementById("orderModal").classList.add("open");
    }

    function closeOrderModal() { document.getElementById("orderModal").classList.remove("open"); }
    function openOwnerModal() { document.getElementById("ownerModal").classList.add("open"); }
    function closeOwnerModal() { document.getElementById("ownerModal").classList.remove("open"); }

    function submitOrder() {
      const name = document.getElementById("custName").value.trim() || "Customer";
      const fmt = document.getElementById("custFormat").value;
      const note = document.getElementById("custNote").value.trim() || "Standard Design";
      const msg =
        `♛ CRAFTORY CARDS — NEW INQUIRY / ORDER ♛\n` +
        `• Design: ${selectedCard.title}\n` +
        `• Format/Qty: ${fmt}\n` +
        `• Name: ${name}\n` +
        `• Event & Custom Details: ${note}`;

      if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(() => {});
      const toast = document.getElementById("toast");
      toast.style.display = "block";
      setTimeout(() => toast.style.display = "none", 4500);

      closeOrderModal();
      window.open(`https://ig.me/m/${INSTAGRAM_USER}`, "_blank");
    }

    function addNewCard() {
      const title = document.getElementById("newTitle").value.trim();
      const fileInput = document.getElementById("newFileInput");
      if (!title) return alert("Please enter a card title.");

      const finishAdd = (imgSrc) => {
        cards.unshift({
          id: Date.now(),
          title,
          category: document.getElementById("newCat").value.trim() || "Custom",
          price: document.getElementById("newPrice").value.trim() || "Custom Quote",
          badge: "New Addition",
          description: document.getElementById("newDesc").value.trim() || "Bespoke handcrafted card by Craftory Cards.",
          image: imgSrc
        });
        try { localStorage.setItem("craftory_real_portfolio_v1", JSON.stringify(cards)); } catch (e) {}
        renderCategoryPills();
        renderCatalog();
        closeOwnerModal();
      };

      if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => finishAdd(e.target.result);
        reader.readAsDataURL(fileInput.files[0]);
      } else {
        finishAdd(INITIAL_CARDS[0].image);
      }
    }

    function resetCatalog() {
      cards = INITIAL_CARDS;
      try { localStorage.removeItem("craftory_real_portfolio_v1"); } catch (e) {}
      renderCategoryPills();
      renderCatalog();
      closeOwnerModal();
    }

    document.getElementById("year").textContent = new Date().getFullYear();
    renderCategoryPills();
    renderCatalog();
