// ตัวแปรเก็บประวัติหน้าเพื่อใช้ทำปุ่มย้อนกลับ
let pageHistory = ['home'];

function showPage(pageId) {
    // ซ่อนทุกหน้า
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => page.classList.remove('active'));

    // เปิดหน้าเป้าหมาย
    const targetPage = document.getElementById('page-' + pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // บันทึกประวัติการเปลี่ยนหน้า
        if (pageHistory[pageHistory.length - 1] !== pageId) {
            pageHistory.push(pageId);
        }
    }
}

// ฟังก์ชันปุ่มย้อนกลับ
function goBackPage() {
    if (pageHistory.length > 1) {
        pageHistory.pop();
        const previousPage = pageHistory[pageHistory.length - 1];
        
        const pages = document.querySelectorAll('.page-content');
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById('page-' + previousPage).classList.add('active');
    } else {
        showPage('home');
    }
}