let wisataData = [];

// 1. Fetch & Load
async function loadData() {
    try {
        const res = await fetch('wisata.json');
        wisataData = await res.json();
        render(wisataData);
    } catch (err) {
        console.error("Data missing", err);
        document.getElementById('wisataGrid').innerHTML = "<p>Data gagal dimuat.</p>";
    }
}

// 2. Render Cards (Versi 2 dengan Badge Kategori)
function render(data) {
    const grid = document.getElementById('wisataGrid');
    grid.innerHTML = '';

    if(data.length === 0) {
        grid.innerHTML = '<p style="text-align:center; grid-column: 1/-1">Hasil tidak ditemukan.</p>';
        return;
    }

    data.forEach(item => {
        const card = `
            <article class="card-v2">
                <img src="gambar/${item.gambar}" alt="${item.nama}" onerror="this.src='https://via.placeholder.com/500x350?text=Explore+Tanggamus'">
                <div class="card-content">
                    <span class="cat">${item.kategori}</span>
                    <h3>${item.nama}</h3>
                    <p>${item.deskripsi.substring(0, 85)}...</p>
                    <div class="card-footer">
                        <span class="price">Rp ${item.harga_tiket.toLocaleString('id-ID')}</span>
                        <span class="rating">⭐ ${item.rating}</span>
                    </div>
                </div>
            </article>
        `;
        grid.innerHTML += card;
    });
}

// 3. Search real-time
document.getElementById('searchBar').addEventListener('input', (e) => {
    const key = e.target.value.toLowerCase();
    const filtered = wisataData.filter(i => 
        i.nama.toLowerCase().includes(key) || 
        i.lokasi.toLowerCase().includes(key)
    );
    render(filtered);
});

// 4. Filter Buttons
const btns = document.querySelectorAll('.filter-btn');
btns.forEach(btn => {
    btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.getAttribute('data-category');
        cat === 'all' ? render(wisataData) : render(wisataData.filter(i => i.kategori === cat));
    });
});

// 5. Mobile Nav Toggle
const initNav = () => {
    const burger = document.getElementById('burger');
    const menu = document.querySelector('.nav-menu');

    burger.addEventListener('click', () => {
        menu.classList.toggle('active');
        // Simple animation toggle
        burger.children[0].style.transform = menu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        burger.children[1].style.transform = menu.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
    });
}

// 6. Form Validation Simple
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    alert(`Terima kasih, ${nama}! Pesan Anda sedang kami proses secara offline.`);
    e.target.reset();
});

// Load everything
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initNav();
});