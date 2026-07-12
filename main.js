const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        alert("شكراً لك! تم استلام طلبك، وسنتواصل معك قريباً لتأكيد تفاصيل الحجز.");
        
        e.target.reset();
    });
}
function addProduct() {
    const name = document.getElementById('prod-name').value;
    const price = document.getElementById('prod-price').value;
    const img = document.getElementById('prod-img').value;

    const grid = document.querySelector('.products-grid');
    const newCard = document.createElement('div');
    newCard.classList.add('card');
    
    newCard.innerHTML = `
        <img src="${img}" alt="${name}">
        <h3>${name}</h3>
        <p>السعر: ${price}</p>
    `;

    grid.appendChild(newCard);

    document.getElementById('prod-name').value = '';
    document.getElementById('prod-price').value = '';
    document.getElementById('prod-img').value = '';
}