document.addEventListener('DOMContentLoaded', () => {
    // 1. เปิด-ปิดเมนูบนมือถือ (Mobile Hamburger Menu)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // ปิดเมนูอัตโนมัติเมื่อคลิกลิงก์
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. ระบบปุ่มสั่งซื้อสินค้าและรับสิทธิ์โปรโมชั่น (Order Modal)
    const orderTriggers = document.querySelectorAll('.order-trigger');
    const orderModal = document.getElementById('orderModal');
    const modalProductText = document.getElementById('modalProductText');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const confirmModalBtn = document.getElementById('confirmModalBtn');

    orderTriggers.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.getAttribute('data-product');
            modalProductText.textContent = productName;
            orderModal.classList.add('show');
        });
    });

    const closeModal = () => {
        orderModal.classList.remove('show');
    };

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (confirmModalBtn) confirmModalBtn.addEventListener('click', closeModal);

    // ปิด Modal เมื่อคลิกพื้นที่ด้านนอกกล่อง
    window.addEventListener('click', (event) => {
        if (event.target === orderModal) {
            closeModal();
        }
    });
});