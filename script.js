document.addEventListener('DOMContentLoaded', () => {
    // 1. ระบบเปิด-ปิดเมนูมือถือ (Hamburger Menu)
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navbarMenu = document.getElementById('navbarMenu');
    const navItems = document.querySelectorAll('.nav-item');

    if (hamburgerBtn && navbarMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navbarMenu.classList.toggle('show');
        });

        // ปิดเมนูอัตโนมัติเมื่อกดเลือกลิงก์
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navbarMenu.classList.remove('show');
            });
        });
    }

    // 2. เน้นสถานะเมนู (Active Link) ตามตำแหน่งการเลื่อนหน้าจอ
    const sections = document.querySelectorAll('section, footer');
    window.addEventListener('scroll', () => {
        let currentId = 'home';
        sections.forEach(sec => {
            const top = sec.offsetTop - 130;
            if (window.scrollY >= top) {
                currentId = sec.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentId}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. ระบบปุ่มสั่งซื้อสินค้าและรับสิทธิ์โปรโมชั่น (Order Modal)
    const orderButtons = document.querySelectorAll('.order-btn');
    const orderModal = document.getElementById('orderModal');
    const modalItemName = document.getElementById('modalItemName');
    const modalItemPrice = document.getElementById('modalItemPrice');
    const closeModal = document.getElementById('closeModal');
    const confirmOrderBtn = document.getElementById('confirmOrderBtn');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            modalItemName.textContent = name;
            modalItemPrice.textContent = price;
            orderModal.classList.add('open');
        });
    });

    const hideModal = () => {
        orderModal.classList.remove('open');
    };

    if (closeModal) closeModal.addEventListener('click', hideModal);
    if (confirmOrderBtn) confirmOrderBtn.addEventListener('click', hideModal);

    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            hideModal();
        }
    });
});