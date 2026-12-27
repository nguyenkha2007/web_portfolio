// THONG TIN FOOTER
const CONFIG = {
    authorName: "Nguyễn Kha",
    authorLink: "https://www.facebook.com/ngkhaz.0210",
    footerText: "© " + new Date().getFullYear() + " Nguyễn Kha. All rights reserved.",
    disclaimer: "Website Portfolio cá nhân phục vụ mục đích học tập."
};

// 1. HIEN THI FOOTER
function renderFooter() {
    const authorLink = CONFIG.authorLink
        ? `<a href="${CONFIG.authorLink}" target="_blank" rel="noopener">${CONFIG.authorName}</a>`
        : CONFIG.authorName;

    document.getElementById("footerAuthor").innerHTML = "Made with 💙 by " + authorLink;
    document.getElementById("footerText").textContent = CONFIG.footerText;
    document.getElementById("disclaimer").textContent = CONFIG.disclaimer;
}

// 2. MENU THU GON TREN DIEN THOAI
function setupMenu() {
    const menuButton = document.getElementById("menuButton");
    const mainNav = document.getElementById("mainNav");
    const navLinks = mainNav.querySelectorAll("a");

    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("show");

        const isOpen = mainNav.classList.contains("show");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕" : "☰";
    });

    // Chon muc menu xong thi dong menu tren dien thoai
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            mainNav.classList.remove("show");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
        });
    });
}

// 3. LOC DU AN THEO NHOM
function setupProjectFilter() {
    const filterButtons = document.querySelectorAll(".filter-button");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedType = button.getAttribute("data-filter");

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });
            button.classList.add("active");

            projectCards.forEach(function (card) {
                const projectType = card.getAttribute("data-category");

                if (selectedType === "all" || selectedType === projectType) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

// 4. MO VA DONG CHI TIET DU AN
const projectDetails = [
    {
        title: "Website giới thiệu sản phẩm",
        content: "<p><strong>Bài toán:</strong> Tạo trang web để giới thiệu và hiển thị danh sách sản phẩm.</p>" +
            "<p><strong>Chức năng:</strong> Hiển thị tiêu đề, menu và các thẻ sản phẩm.</p>" +
            "<p><strong>Đóng góp:</strong> Tự thực hành viết cấu trúc HTML và định dạng bằng CSS.</p>" +
            "<p><strong>Khó khăn và cách xử lý:</strong> Căn chỉnh các phần tử; mình điều chỉnh lại margin, padding và bố cục.</p>" +
            "<p><strong>Bài học:</strong> Hiểu rõ hơn cách kết hợp HTML với CSS.</p>"
    },
    {
        title: "Bài tập quản lý bằng Java",
        content: "<p><strong>Bài toán:</strong> Thực hành quản lý danh sách dữ liệu trong chương trình.</p>" +
            "<p><strong>Chức năng:</strong> Thêm, sửa, xóa và hiển thị phần tử trong danh sách theo yêu cầu bài tập.</p>" +
            "<p><strong>Đóng góp:</strong> Viết và chạy thử các chức năng bằng Java.</p>" +
            "<p><strong>Khó khăn và cách xử lý:</strong> Làm quen với ArrayList và cách duyệt danh sách; mình kiểm tra từng chức năng bằng dữ liệu mẫu.</p>" +
            "<p><strong>Bài học:</strong> Hiểu cách lưu trữ và xử lý danh sách trong Java.</p>"
    },
    {
        title: "Chương trình quản lý thư viện",
        content: "<p><strong>Bài toán:</strong> Thực hành xây dựng chương trình quản lý thông tin sách trong thư viện.</p>" +
            "<p><strong>Chức năng:</strong> Các chức năng được thực hiện theo từng bài tập học phần.</p>" +
            "<p><strong>Đóng góp:</strong> Thực hành xây dựng lớp, đối tượng và các chức năng quản lý theo yêu cầu.</p>" +
            "<p><strong>Khó khăn và cách xử lý:</strong> Phân chia chương trình thành các lớp; mình xem lại yêu cầu và kiểm tra từng phần.</p>" +
            "<p><strong>Bài học:</strong> Hiểu thêm về lập trình hướng đối tượng và cách tổ chức mã nguồn.</p>"
    }
];

function setupProjectDetails() {
    const modal = document.getElementById("projectModal");
    const closeButton = document.getElementById("closeModal");
    const detailButtons = document.querySelectorAll(".detail-button");

    detailButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const projectIndex = Number(button.getAttribute("data-project"));
            const project = projectDetails[projectIndex];

            document.getElementById("modalTitle").textContent = project.title;
            document.getElementById("modalDescription").innerHTML = project.content;

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    function closeModal() {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
    }

    closeButton.addEventListener("click", closeModal);

    // Bam ra ngoai hop thoai de dong
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Nhan phim Escape de dong hop thoai
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeModal();
        }
    });
}

// 5. KIEM TRA FORM LIEN HE
function setupContactForm() {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        let isValid = true;

        // Xoa thong bao loi cu
        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("subjectError").textContent = "";
        document.getElementById("messageError").textContent = "";
        document.getElementById("formResult").textContent = "";

        if (name === "") {
            document.getElementById("nameError").textContent = "Vui lòng nhập họ và tên.";
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            document.getElementById("emailError").textContent = "Vui lòng nhập email.";
            isValid = false;
        } else if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent = "Email chưa đúng định dạng.";
            isValid = false;
        }

        if (subject.length < 5) {
            document.getElementById("subjectError").textContent = "Chủ đề phải có ít nhất 5 ký tự.";
            isValid = false;
        }

        if (message.length < 20) {
            document.getElementById("messageError").textContent = "Nội dung phải có ít nhất 20 ký tự.";
            isValid = false;
        }

        if (isValid) {
            document.getElementById("formResult").textContent =
                "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
            form.reset();
        }
    });
}

// 6. DOI GIAO DIEN SANG / TOI VA LUU LUA CHON
function setupTheme() {
    const themeButton = document.getElementById("themeButton");

    // Doc giao dien da luu truoc do
    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeButton.textContent = "☀️";
    }

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("portfolioTheme", "dark");
            themeButton.textContent = "☀️";
        } else {
            localStorage.setItem("portfolioTheme", "light");
            themeButton.textContent = "🌙";
        }
    });
}

// 7. NUT VE DAU TRANG
function setupBackToTop() {
    const backTopButton = document.querySelector(".back-top");

    backTopButton.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// 8. BAT / TAT NHAC NEN
function setupMusic() {
    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");

    musicButton.addEventListener("click", function () {
        if (music.paused) {
            music.play().then(function () {
                musicButton.textContent = "🔇 Tắt nhạc";
                musicButton.setAttribute("aria-pressed", "true");
            }).catch(function () {
                musicButton.textContent = "⚠️ Không phát được";
                musicButton.setAttribute("aria-pressed", "false");
            });
        } else {
            music.pause();
            musicButton.textContent = "🎵 Bật nhạc";
            musicButton.setAttribute("aria-pressed", "false");
        }
    });

    music.addEventListener("ended", function () {
        musicButton.textContent = "🎵 Bật nhạc";
        musicButton.setAttribute("aria-pressed", "false");
    });
}

// 9. TAO HIEU UNG LA CAY ROI
function setupFallingLeaves() {
    const leafContainer = document.getElementById("fallingLeaves");
    const leafSymbols = ["🍃", "🍂", "🌿"];

    for (let i = 0; i < 18; i++) {
        const leaf = document.createElement("span");
        leaf.className = "falling-leaf";
        leaf.textContent = leafSymbols[i % leafSymbols.length];
        leaf.style.left = Math.random() * 100 + "%";
        leaf.style.animationDuration = (8 + Math.random() * 10) + "s";
        leaf.style.animationDelay = (Math.random() * -18) + "s";
        leaf.style.fontSize = (14 + Math.random() * 12) + "px";
        leaf.style.opacity = (0.45 + Math.random() * 0.4).toString();
        leafContainer.appendChild(leaf);
    }
}

// GOI CAC HAM KHI TRANG WEB DUOC TAI
setupMusic();
setupFallingLeaves();
renderFooter();
setupMenu();
setupProjectFilter();
setupProjectDetails();
setupContactForm();
setupTheme();
setupBackToTop();
