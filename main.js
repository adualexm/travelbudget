let countries = [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

document.addEventListener('DOMContentLoaded', () => {
    fetch('countries.json')
        .then(res => res.json())
        .then(data => {
            countries = data;
            filterCountries();
            renderWishlist();
        });
});

function filterCountries() {
    const budget = parseFloat(document.getElementById('budgetInput').value) || Infinity;
    const visaType = document.getElementById('visaFilter').value;

    const filtered = countries.filter(c => c.flightCost <= budget && (visaType === "" || c.visa === visaType));

    const list = document.getElementById('countryList');
    list.innerHTML = '';

    filtered.forEach(c => {
        // Fetch flag from restcountries API
        fetch(`https://restcountries.com/v3.1/alpha/${c.code}`)
            .then(res => res.json())
            .then(data => {
                const country = data[0];
                const flagUrl = country.flags.png;

                const card = document.createElement('div');
                card.className = 'col-md-4 mb-3';
                card.innerHTML = `
            <div class="card p-3 shadow-sm">
            <h5>${c.name}</h5>
            <img src="${flagUrl}" alt="Flag of ${c.name}" style="width:40px;height:auto;margin-bottom:8px;">
            <p>Flight: $${c.flightCost}</p>
            <p>Visa: ${c.visa}</p>
            <button class="btn btn-info" onclick="window.open('details.html?code=${c.code}&name=${encodeURIComponent(c.name)}', '_blank')">View Details</button>
            <button class="btn btn-outline-primary btn-sm" onclick="addToWishlist('${c.code}')">Add to Wishlist</button>
            </div>
          `;
                list.appendChild(card);
            })

    });
}

function addToWishlist(code) {
    if (!wishlist.some(c => c.code === code)) {
        const country = countries.find(c => c.code === code);
        if (country) {
            wishlist.push(country);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            renderWishlist();
        }
    }
}

function renderWishlist() {
    const list = document.getElementById('wishlist');
    list.innerHTML = wishlist.map((country, index) => `
    <li class="list-group-item d-flex justify-content-between align-items-center">
    
      ${country.name} 
       
      <button class="btn btn-sm btn-danger" onclick="removeFromWishlist(${index})">Remove</button>
    </li>
  `).join('');
}

function removeFromWishlist(index) {
    wishlist.splice(index, 1);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
}