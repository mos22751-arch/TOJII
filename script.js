// تتبع عيون الهيكل العظمي للماوس
document.addEventListener("mousemove", (e) => {
    const pupils = document.querySelectorAll(".pupil");
    pupils.forEach(pupil => {
        const rect = pupil.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const distance = 4; // حدود الحركة
        
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        pupil.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// تبديل الثيم مع تأثير ناعم
function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById("modeIcon");
    
    body.style.opacity = "0.6"; // تأثير انتقال بسيط
    setTimeout(() => {
        body.classList.toggle("light");
        body.classList.toggle("dark");
        icon.textContent = body.classList.contains("light") ? "🌞" : "🌙";
        body.style.opacity = "1";
    }, 200);
}

// سكرول للسكاشن
function scrollToPage(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// مراقبة السكرول لتحديث الدوك وتشغيل الأنيميشن
const container = document.querySelector('.scroll-container');
container.addEventListener("scroll", () => {
    let current = "";
    const sections = document.querySelectorAll("section");
    const items = document.querySelectorAll(".dock-item");

    sections.forEach(sec => {
        const top = sec.offsetTop;
        if (container.scrollTop >= top - 300) {
            current = sec.getAttribute("id");
            sec.querySelector('.reveal')?.classList.add('active');
        }
    });

    items.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("data-section") === current) {
            item.classList.add("active");
        }
    });
});

// تشغيل أنيميشن أول سكشن عند التحميل
window.onload = () => {
    document.querySelector('.reveal').classList.add('active');
};