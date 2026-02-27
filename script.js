/* ====================================================
   DriveDuel — script.js
   All interactivity: form validation, category tabs,
   car data, compare logic, toast notifications.
   ==================================================== */

// ───────────── CAR DATA (12 cars across 4 categories) ─────────────
const carData = {
    suv: [
        {
            id: 'suv1',
            name: 'Toyota RAV4',
            price: 32000,
            engine: '2.5L 4-Cylinder',
            mileage: '30 MPG',
            transmission: 'Automatic (8-speed)',
            fuelType: 'Gasoline',
            category: 'SUV'
        },
        {
            id: 'suv2',
            name: 'Honda CR-V',
            price: 34000,
            engine: '1.5L Turbo 4-Cylinder',
            mileage: '32 MPG',
            transmission: 'CVT',
            fuelType: 'Gasoline',
            category: 'SUV'
        },
        {
            id: 'suv3',
            name: 'Ford Explorer',
            price: 38000,
            engine: '2.3L EcoBoost',
            mileage: '27 MPG',
            transmission: 'Automatic (10-speed)',
            fuelType: 'Gasoline',
            category: 'SUV'
        }
    ],

    sedan: [
        {
            id: 'sedan1',
            name: 'Toyota Camry',
            price: 28000,
            engine: '2.5L 4-Cylinder',
            mileage: '34 MPG',
            transmission: 'Automatic (8-speed)',
            fuelType: 'Gasoline',
            category: 'Sedan'
        },
        {
            id: 'sedan2',
            name: 'Honda Accord',
            price: 29500,
            engine: '1.5L Turbo',
            mileage: '33 MPG',
            transmission: 'CVT',
            fuelType: 'Gasoline',
            category: 'Sedan'
        },
        {
            id: 'sedan3',
            name: 'Hyundai Sonata',
            price: 27000,
            engine: '2.5L GDI',
            mileage: '32 MPG',
            transmission: 'Automatic (8-speed)',
            fuelType: 'Gasoline',
            category: 'Sedan'
        }
    ],

    offroad: [
        {
            id: 'off1',
            name: 'Jeep Wrangler',
            price: 42000,
            engine: '3.6L V6',
            mileage: '22 MPG',
            transmission: 'Automatic (8-speed)',
            fuelType: 'Gasoline',
            category: 'Off-Road'
        },
        {
            id: 'off2',
            name: 'Toyota 4Runner',
            price: 44000,
            engine: '4.0L V6',
            mileage: '19 MPG',
            transmission: 'Automatic (5-speed)',
            fuelType: 'Gasoline',
            category: 'Off-Road'
        },
        {
            id: 'off3',
            name: 'Ford Bronco',
            price: 40000,
            engine: '2.7L EcoBoost V6',
            mileage: '21 MPG',
            transmission: 'Automatic (10-speed)',
            fuelType: 'Gasoline',
            category: 'Off-Road'
        }
    ],

    midsize: [
        {
            id: 'mid1',
            name: 'Kia Telluride',
            price: 36000,
            engine: '3.8L V6',
            mileage: '23 MPG',
            transmission: 'Automatic (8-speed)',
            fuelType: 'Gasoline',
            category: 'Mid-Size'
        },
        {
            id: 'mid2',
            name: 'Hyundai Palisade',
            price: 37000,
            engine: '3.8L V6',
            mileage: '23 MPG',
            transmission: 'Automatic (8-speed)',
            fuelType: 'Gasoline',
            category: 'Mid-Size'
        },
        {
            id: 'mid3',
            name: 'Chevrolet Traverse',
            price: 35500,
            engine: '2.0L Turbo',
            mileage: '25 MPG',
            transmission: 'Automatic (9-speed)',
            fuelType: 'Gasoline',
            category: 'Mid-Size'
        }
    ]
};

// ───────────── STATE ─────────────
let selectedCars = []; // Cars added for comparison

// ───────────── DOM REFERENCES ─────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const categoryTabs = document.querySelectorAll('.cat-tab');
const carCardsGrid = document.getElementById('carCardsGrid');
const comparisonTable = document.getElementById('comparisonTable');
const comparisonWrapper = document.getElementById('comparisonTableWrapper');
const emptyComparison = document.getElementById('emptyComparison');
const registrationForm = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');

// ───────────── HAMBURGER MENU ─────────────
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ───────────── TOAST NOTIFICATION ─────────────
function showToast(message, duration = 3000) {
    // Remove existing toast if any
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, duration);
}

// ───────────── FORM VALIDATION ─────────────
registrationForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    // Clear previous errors
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    // Full Name
    const fullName = document.getElementById('fullName').value.trim();
    if (!fullName) {
        document.getElementById('nameError').textContent = 'Full name is required.';
        isValid = false;
    }

    // Email
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        document.getElementById('emailError').textContent = 'Email is required.';
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // Phone
    const phone = document.getElementById('phone').value.trim();
    if (!phone) {
        document.getElementById('phoneError').textContent = 'Phone number is required.';
        isValid = false;
    }

    // City
    const city = document.getElementById('city').value.trim();
    if (!city) {
        document.getElementById('cityError').textContent = 'City is required.';
        isValid = false;
    }

    // Terms
    const terms = document.getElementById('terms').checked;
    if (!terms) {
        document.getElementById('termsError').textContent = 'You must accept the Terms & Conditions.';
        isValid = false;
    }

    if (isValid) {
        // Hide form, show success
        registrationForm.querySelectorAll('.form-group, .btn-block').forEach(el => el.style.display = 'none');
        successMessage.style.display = 'block';
        showToast('Registration submitted successfully!');
    }
});

// ───────────── RENDER CAR CARDS ─────────────
function renderCategory(category) {
    const cars = carData[category];
    carCardsGrid.innerHTML = '';

    cars.forEach(car => {
        const isAdded = selectedCars.some(c => c.id === car.id);

        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
      <div class="car-card-img">
        <i class="fa-solid fa-car-side car-icon"></i>
      </div>
      <div class="car-card-body">
        <h3>${car.name}</h3>
        <div class="car-specs">
          <div class="spec"><strong>Engine:</strong> ${car.engine}</div>
          <div class="spec"><strong>Mileage:</strong> ${car.mileage}</div>
          <div class="spec"><strong>Trans:</strong> ${car.transmission}</div>
          <div class="spec"><strong>Fuel:</strong> ${car.fuelType}</div>
        </div>
      </div>
      <div class="car-card-footer">
        <span class="car-price">$${car.price.toLocaleString()}</span>
        <button class="btn btn-outline btn-sm compare-btn ${isAdded ? 'btn-added' : ''}"
                data-id="${car.id}"
                ${isAdded ? 'disabled' : ''}>
          ${isAdded ? '✓ Added' : 'Add to Compare'}
        </button>
      </div>
    `;

        carCardsGrid.appendChild(card);
    });

    // Attach click handlers to compare buttons
    document.querySelectorAll('.compare-btn:not(.btn-added)').forEach(btn => {
        btn.addEventListener('click', () => addToCompare(btn.dataset.id));
    });
}

// ───────────── CATEGORY TAB SWITCHING ─────────────
categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        categoryTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderCategory(tab.dataset.category);
    });
});

// ───────────── ADD TO COMPARE ─────────────
function findCarById(id) {
    for (const category of Object.values(carData)) {
        const found = category.find(c => c.id === id);
        if (found) return found;
    }
    return null;
}

function addToCompare(carId) {
    const car = findCarById(carId);
    if (!car) return;

    // Already added?
    if (selectedCars.some(c => c.id === carId)) {
        showToast('This car is already in your comparison list.');
        return;
    }

    // Price range check (± $5,000) against all already-selected cars
    if (selectedCars.length > 0) {
        const outOfRange = selectedCars.find(
            sc => Math.abs(sc.price - car.price) > 5000
        );
        if (outOfRange) {
            showToast(
                `⚠ Price difference too large! ${car.name} ($${car.price.toLocaleString()}) ` +
                `vs ${outOfRange.name} ($${outOfRange.price.toLocaleString()}). Must be within $5,000.`
                , 5000);
            return;
        }
    }

    selectedCars.push(car);
    showToast(`${car.name} added to comparison.`);

    // Refresh current category cards to show "Added" state
    const activeTab = document.querySelector('.cat-tab.active');
    if (activeTab) renderCategory(activeTab.dataset.category);

    renderComparisonTable();
}

// ───────────── REMOVE FROM COMPARE ─────────────
function removeFromCompare(carId) {
    selectedCars = selectedCars.filter(c => c.id !== carId);
    showToast('Car removed from comparison.');

    // Refresh category cards
    const activeTab = document.querySelector('.cat-tab.active');
    if (activeTab) renderCategory(activeTab.dataset.category);

    renderComparisonTable();
}

// ───────────── RENDER COMPARISON TABLE ─────────────
function renderComparisonTable() {
    if (selectedCars.length === 0) {
        comparisonWrapper.style.display = 'none';
        emptyComparison.style.display = 'block';
        return;
    }

    emptyComparison.style.display = 'none';
    comparisonWrapper.style.display = 'block';

    // Build table HTML
    let html = '<thead><tr><th>Attribute</th>';
    selectedCars.forEach(car => {
        html += `<th>${car.name}</th>`;
    });
    html += '</tr></thead><tbody>';

    // Rows
    const rows = [
        { label: 'Category', key: 'category' },
        { label: 'Price', key: 'price', format: v => `$${v.toLocaleString()}` },
        { label: 'Engine', key: 'engine' },
        { label: 'Mileage', key: 'mileage' },
        { label: 'Transmission', key: 'transmission' },
        { label: 'Fuel Type', key: 'fuelType' }
    ];

    rows.forEach(row => {
        html += `<tr><td><strong>${row.label}</strong></td>`;
        selectedCars.forEach(car => {
            const val = row.format ? row.format(car[row.key]) : car[row.key];
            html += `<td>${val}</td>`;
        });
        html += '</tr>';
    });

    // Remove buttons row
    html += '<tr><td><strong>Action</strong></td>';
    selectedCars.forEach(car => {
        html += `<td><button class="remove-btn" data-id="${car.id}">✕ Remove</button></td>`;
    });
    html += '</tr>';

    html += '</tbody>';
    comparisonTable.innerHTML = html;

    // Attach remove handlers
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => removeFromCompare(btn.dataset.id));
    });
}

// ───────────── INITIAL RENDER ─────────────
renderCategory('suv');
renderComparisonTable();
