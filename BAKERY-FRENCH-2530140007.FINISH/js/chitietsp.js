
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. LẤY SẢN PHẨM THEO ID
    ===================================== */

    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    let products = [];

    try {
        products = JSON.parse(localStorage.getItem("bfProducts")) || [];
    } catch (error) {
        products = [];
    }

    // Dữ liệu có thể được cung cấp từ sanpham.js
    if (Array.isArray(window.bfProducts) && window.bfProducts.length > 0) {
        products = window.bfProducts;
    }

    const product = products.find(function (item) {
        return Number(item.id) === productId;
    });

    /* =====================================
       2. KIỂM TRA SẢN PHẨM
    ===================================== */

    if (!product) {
        document.getElementById("ct-name").textContent = "Không tìm thấy sản phẩm";
        document.getElementById("ct-description").textContent =
            "Sản phẩm không tồn tại hoặc đường dẫn không hợp lệ.";

        document.getElementById("ct-price").textContent = "";
        document.getElementById("ct-long-description").textContent =
            "Cậu hãy quay lại trang sản phẩm và chọn một sản phẩm khác.";

        document.getElementById("ct-main-img").style.display = "none";

        return;
    }

    /* =====================================
       3. CÁC PHẦN TỬ HTML
    ===================================== */

    const mainImage = document.getElementById("ct-main-img");
    const productName = document.getElementById("ct-name");
    const productPrice = document.getElementById("ct-price");
    const productDescription = document.getElementById("ct-description");
    const productCategory = document.getElementById("ct-category");
    const productIdElement = document.getElementById("ct-id");
    const breadcrumbName = document.getElementById("ct-breadcrumb-name");
    const longDescription = document.getElementById("ct-long-description");

    const quantityInput = document.getElementById("ct-quantity");
    const minusButton = document.getElementById("ct-minus");
    const plusButton = document.getElementById("ct-plus");
    const addCartButton = document.getElementById("ct-add-cart");

    const thumbnailContainer = document.getElementById("ct-thumbnails");
    const relatedGrid = document.getElementById("ct-related-grid");
    const toast = document.getElementById("bf-toast");

    /* =====================================
       4. TÊN DANH MỤC
    ===================================== */

    function getCategoryName(category) {

        const names = {
            birthday: "Bánh sinh nhật",
            mousse: "Bánh Mousse",
            bento: "Bento Cake",
            fruit: "Bánh trái cây",
            "salted-egg": "Bông lan trứng muối",
            chocolate: "Bánh Chocolate",
            matcha: "Bánh Matcha",
            christmas: "Bánh Giáng Sinh"
        };

        return names[category] || "BAKERY FRENCH";
    }

    /* =====================================
       5. ĐỊNH DẠNG GIÁ
    ===================================== */

    function formatPrice(price) {
        return Number(price).toLocaleString("vi-VN") + "đ";
    }

    /* =====================================
       6. HIỂN THỊ THÔNG TIN SẢN PHẨM
    ===================================== */

    productName.textContent = product.ten;
    productDescription.textContent = product.mota;
    longDescription.textContent = product.mota;

    productCategory.textContent = getCategoryName(product.loai);
    productIdElement.textContent = String(product.id).padStart(3, "0");
    breadcrumbName.textContent = product.ten;

    document.title = product.ten + " | BAKERY FRENCH";

    mainImage.src = product.hinh;
    mainImage.alt = product.ten;

    mainImage.onerror = function () {
        this.onerror = null;
        this.alt = "Không tìm thấy ảnh sản phẩm";
        this.style.objectFit = "contain";
    };

    // Tạo ảnh thu nhỏ từ ảnh chính
    thumbnailContainer.innerHTML = `
        <button type="button" class="ct-thumb active">
            <img src="${product.hinh}" alt="${product.ten}">
        </button>
    `;

    /* =====================================
       7. CHỌN KÍCH THƯỚC VÀ TÍNH GIÁ
    ===================================== */

    let selectedExtra = 0;
    let selectedSize = "16 CM";

    const sizeButtons = document.querySelectorAll(".ct-size");

    function updatePrice() {

        const finalPrice = Number(product.gia) + selectedExtra;

        productPrice.textContent = formatPrice(finalPrice);
    }

    sizeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            sizeButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

            selectedExtra = Number(this.dataset.extra || 0);
            selectedSize = this.dataset.size + " CM";

            updatePrice();

        });

    });

    updatePrice();

    /* =====================================
       8. TĂNG GIẢM SỐ LƯỢNG
    ===================================== */

    function getQuantity() {

        let quantity = Number(quantityInput.value);

        if (!Number.isFinite(quantity) || quantity < 1) {
            quantity = 1;
        }

        if (quantity > 99) {
            quantity = 99;
        }

        quantityInput.value = quantity;

        return quantity;
    }

    minusButton.addEventListener("click", function () {

        let quantity = getQuantity();

        if (quantity > 1) {
            quantity--;
        }

        quantityInput.value = quantity;

    });

    plusButton.addEventListener("click", function () {

        let quantity = getQuantity();

        if (quantity < 99) {
            quantity++;
        }

        quantityInput.value = quantity;

    });

    quantityInput.addEventListener("change", getQuantity);

    /* =====================================
       9. THÔNG BÁO
    ===================================== */

    let toastTimer;

    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2500);
    }

    /* =====================================
       10. CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG
    ===================================== */

    function getCart() {

        try {
            const cart = JSON.parse(localStorage.getItem("bfCart"));
            return Array.isArray(cart) ? cart : [];
        } catch (error) {
            return [];
        }
    }

    function updateCartCount() {

        const cart = getCart();

        const total = cart.reduce(function (sum, item) {
            return sum + Number(item.quantity || 0);
        }, 0);

        const menuCount = document.getElementById("so-luong-menu");

        if (menuCount) {
            menuCount.textContent = total;
        }
    }

    /* =====================================
       11. THÊM VÀO GIỎ HÀNG
    ===================================== */

    addCartButton.addEventListener("click", function () {

        const quantity = getQuantity();

        const finalPrice = Number(product.gia) + selectedExtra;

        // Dùng chung hàm giỏ hàng với trang sản phẩm.
        if (typeof window.bfAddToCart === "function") {
            const added = window.bfAddToCart({
                id: product.id,
                name: product.ten,
                price: finalPrice,
                image: product.hinh,
                size: selectedSize
            }, quantity, selectedSize);

            if (added) {
                updateCartCount();
                showToast("Đã thêm " + product.ten + " vào giỏ hàng!");
            } else {
                showToast("Không thể lưu giỏ hàng. Vui lòng thử lại!");
            }
        } else {
            showToast("Chức năng giỏ hàng chưa được tải. Vui lòng tải lại trang!");
        }

    });

    /* =====================================
       12. SẢN PHẨM LIÊN QUAN
    ===================================== */

    function renderRelatedProducts() {

        const relatedProducts = products.filter(function (item) {
            return item.loai === product.loai &&
                Number(item.id) !== Number(product.id);
        }).slice(0, 4);

        if (relatedProducts.length === 0) {

            relatedGrid.innerHTML =
                "<p>Hiện chưa có sản phẩm liên quan.</p>";

            return;
        }

        relatedGrid.innerHTML = relatedProducts.map(function (item) {

            return `
                <article class="ct-related-card">

                    <img
                        src="${item.hinh}"
                        alt="${item.ten}"
                        loading="lazy"
                    >

                    <div class="ct-related-info">

                        <h3>${item.ten}</h3>

                        <p>${formatPrice(item.gia)}</p>

                        <a href="chitietsp.html?id=${item.id}">
                            XEM CHI TIẾT
                        </a>

                    </div>

                </article>
            `;

        }).join("");

    }

    renderRelatedProducts();

    /* =====================================
       13. HỆ THỐNG ĐÁNH GIÁ
    ===================================== */

    const reviewForm = document.getElementById("ct-review-form");
    const reviewName = document.getElementById("ct-review-name");
    const reviewContent = document.getElementById("ct-review-content");

    const starButtons = document.querySelectorAll(
        "#ct-star-select button"
    );

    const reviewList = document.getElementById("ct-review-list");
    const averageElement = document.getElementById("ct-average");
    const totalReviewsElement = document.getElementById("ct-total-reviews");
    const ratingText = document.getElementById("ct-rating-text");

    let selectedStar = 0;

    const reviewStorageKey = "bfReviews_" + product.id;

    function getReviews() {

        try {

            const reviews = JSON.parse(
                localStorage.getItem(reviewStorageKey)
            );

            return Array.isArray(reviews) ? reviews : [];

        } catch (error) {

            return [];

        }

    }

    function renderReviews() {

        const reviews = getReviews();

        const total = reviews.length;

        const average = total > 0
            ? reviews.reduce(function (sum, review) {
                return sum + Number(review.star);
            }, 0) / total
            : 0;

        averageElement.textContent = average.toFixed(1);

        totalReviewsElement.textContent = total + " đánh giá";

        ratingText.textContent = total > 0
            ? total + " đánh giá"
            : "Chưa có đánh giá";

        if (total === 0) {

            reviewList.innerHTML = `
                <p class="ct-review-empty">
                    Sản phẩm chưa có đánh giá. Hãy là người đầu tiên chia sẻ cảm nhận!
                </p>
            `;

            return;
        }

        reviewList.innerHTML = reviews.slice().reverse().map(function (review) {

            return `
                <div class="ct-review-item">

                    <div class="ct-review-item-top">

                        <strong>${escapeHTML(review.name)}</strong>

                        <span class="ct-stars">
                            ${"★".repeat(review.star)}
                            <span style="color:#D8C8BA">
                                ${"★".repeat(5 - review.star)}
                            </span>
                        </span>

                    </div>

                    <p>${escapeHTML(review.content)}</p>

                </div>
            `;

        }).join("");

    }

    // Ngăn nội dung người dùng nhập thành HTML
    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (character) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];

        });

    }

    /* =====================================
       14. CHỌN SỐ SAO
    ===================================== */

    starButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedStar = Number(this.dataset.star);

            starButtons.forEach(function (item) {

                const star = Number(item.dataset.star);

                item.classList.toggle("active", star <= selectedStar);

            });

        });

    });

    /* =====================================
       15. GỬI ĐÁNH GIÁ
    ===================================== */

    reviewForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = reviewName.value.trim();
        const content = reviewContent.value.trim();

        if (!name || !content) {
            showToast("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        if (selectedStar < 1 || selectedStar > 5) {
            showToast("Cậu hãy chọn số sao đánh giá!");
            return;
        }

        const reviews = getReviews();

        reviews.push({
            name: name,
            star: selectedStar,
            content: content,
            date: new Date().toISOString()
        });

        try {

            localStorage.setItem(
                reviewStorageKey,
                JSON.stringify(reviews)
            );

            reviewForm.reset();

            selectedStar = 0;

            starButtons.forEach(function (button) {
                button.classList.remove("active");
            });

            renderReviews();

            showToast("Cảm ơn cậu đã gửi đánh giá!");

        } catch (error) {

            showToast("Không thể lưu đánh giá. Vui lòng thử lại!");

        }

    });

    /* =====================================
       16. KHỞI ĐỘNG
    ===================================== */

    updateCartCount();
    renderReviews();

});
