/* =====================================
   BAKERY FRENCH - GIỎ HÀNG
   Dùng chung localStorage key: bfCart
   Hỗ trợ thêm hàng từ trang sản phẩm và chi tiết.
===================================== */

(function () {
    "use strict";

    const CART_KEY = "bfCart";

    function dinhDangTien(soTien) {
        return Number(soTien || 0).toLocaleString("vi-VN") + "đ";
    }

    function layGioHang() {
        try {
            const data = JSON.parse(localStorage.getItem(CART_KEY));
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.warn("Không đọc được giỏ hàng:", error);
            return [];
        }
    }

    function luuGioHang(gioHang) {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(gioHang));
            return true;
        } catch (error) {
            alert("Không thể lưu giỏ hàng trên trình duyệt!");
            return false;
        }
    }

    function capNhatSoLuong() {
        const gioHang = layGioHang();
        const tongSoLuong = gioHang.reduce(function (tong, sp) {
            return tong + Number(sp.quantity || sp.soLuong || 0);
        }, 0);

        ["bf-cart-count", "bf-cart-reopen-count", "so-luong-menu"].forEach(function (id) {
            const element = document.getElementById(id);
            if (element) element.textContent = tongSoLuong;
        });
    }

    function hienThiGioHang() {
        const cartList = document.getElementById("bf-cart-list");
        const cartEmpty = document.getElementById("bf-cart-empty");
        const cartBottom = document.getElementById("bf-cart-bottom");
        const cartTotal = document.getElementById("bf-cart-total");

        capNhatSoLuong();

        // Chỉ trang sản phẩm có khung giỏ hàng chi tiết.
        if (!cartList || !cartEmpty || !cartBottom || !cartTotal) return;

        const gioHang = layGioHang();
        let tongTien = 0;
        cartList.innerHTML = "";

        gioHang.forEach(function (sp, index) {
            const soLuong = Number(sp.quantity || sp.soLuong || 1);
            const gia = Number(sp.price || sp.gia || 0);
            const ten = sp.name || sp.ten || "Sản phẩm";
            const hinh = sp.image || sp.hinh || "";
            const duocChon = sp.duocChon !== false;

            if (duocChon) tongTien += gia * soLuong;

            const item = document.createElement("div");
            item.className = "bf-cart-item";
            item.innerHTML = `
                <input type="checkbox" class="bf-cart-select" data-index="${index}" ${duocChon ? "checked" : ""} aria-label="Chọn ${ten}">
                <img src="${hinh}" alt="${ten}">
                <div class="bf-cart-info">
                    <h3>${ten}</h3>
                    <p>${dinhDangTien(gia)}</p>
                    <div class="bf-cart-quantity">
                        <button type="button" class="bf-cart-minus" data-index="${index}" aria-label="Giảm số lượng"><i class="fa-solid fa-minus"></i></button>
                        <span>${soLuong}</span>
                        <button type="button" class="bf-cart-plus" data-index="${index}" aria-label="Tăng số lượng"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
                <div class="bf-cart-item-right">
                    <div class="bf-cart-subtotal">${dinhDangTien(gia * soLuong)}</div>
                    <button type="button" class="bf-cart-remove" data-index="${index}"><i class="fa-solid fa-trash"></i> Xóa</button>
                </div>`;
            cartList.appendChild(item);
        });

        cartTotal.textContent = dinhDangTien(tongTien);
        cartEmpty.style.display = gioHang.length === 0 ? "block" : "none";
        cartBottom.style.display = gioHang.length === 0 ? "none" : "flex";
    }

    function themVaoGio(sanPham, soLuong, kichThuoc) {
        const gioHang = layGioHang();
        const id = Number(sanPham.id);
        const size = kichThuoc || sanPham.size || "16 CM";
        const gia = Number(sanPham.price || sanPham.gia || 0);
        const ten = sanPham.name || sanPham.ten;
        const hinh = sanPham.image || sanPham.hinh;

        const daCo = gioHang.find(function (sp) {
            return Number(sp.id) === id && (sp.size || "16 CM") === size;
        });

        if (daCo) {
            daCo.quantity = Number(daCo.quantity || daCo.soLuong || 0) + Number(soLuong || 1);
            delete daCo.soLuong;
        } else {
            gioHang.push({
                id: id,
                name: ten,
                price: gia,
                image: hinh,
                quantity: Number(soLuong || 1),
                size: size,
                duocChon: true
            });
        }

        if (luuGioHang(gioHang)) {
            hienThiGioHang();
            return true;
        }
        return false;
    }

    // Cho chitietsp.js gọi hàm dùng chung.
    window.bfAddToCart = themVaoGio;
    window.bfRefreshCart = hienThiGioHang;

    document.addEventListener("DOMContentLoaded", function () {
        hienThiGioHang();

        const cartBox = document.getElementById("bf-cart");
        const cartReopen = document.getElementById("bf-cart-reopen");
        const moGioHang = document.getElementById("mo-gio-hang");
        const nutDong = document.getElementById("bf-cart-close");
        const nutThanhToan = document.getElementById("bf-cart-checkout");

        if (moGioHang && cartBox) {
            moGioHang.addEventListener("click", function (event) {
                event.preventDefault();
                cartBox.classList.add("active");
                cartBox.style.display = "block";
                hienThiGioHang();
                cartBox.scrollIntoView({ behavior: "smooth", block: "center" });
            });
        }

        if (nutDong && cartBox && cartReopen) {
            nutDong.addEventListener("click", function () {
                cartBox.style.display = "none";
                cartReopen.style.display = "block";
            });
        }

        if (cartReopen && cartBox) {
            cartReopen.addEventListener("click", function () {
                cartBox.style.display = "block";
                cartReopen.style.display = "none";
                cartBox.scrollIntoView({ behavior: "smooth", block: "center" });
            });
        }

        
/* =====================================
   THANH TOÁN - BAKERY FRENCH
===================================== */

const checkoutOverlay = document.getElementById("bf-checkout-overlay");
const checkoutForm = document.getElementById("bf-checkout-form");
const checkoutClose = document.getElementById("bf-checkout-close");
const checkoutCancel = document.getElementById("bf-checkout-cancel");
const checkoutProducts = document.getElementById("bf-checkout-products");
const checkoutTotal = document.getElementById("bf-checkout-total");

const orderSuccess = document.getElementById("bf-order-success");
const orderSuccessInfo = document.getElementById("bf-order-success-info");
const successClose = document.getElementById("bf-success-close");


// TÍNH TỔNG TIỀN SẢN PHẨM ĐƯỢC CHỌN
function tinhTongThanhToan(gioHang) {
    return gioHang.reduce(function (tong, sp) {
        if (sp.duocChon === false) return tong;

        const gia = Number(sp.price || sp.gia || 0);
        const soLuong = Number(sp.quantity || sp.soLuong || 1);

        return tong + gia * soLuong;
    }, 0);
}


// HIỂN THỊ TÓM TẮT ĐƠN HÀNG
function hienThiTomTat() {

    const gioHang = layGioHang().filter(function (sp) {
        return sp.duocChon !== false;
    });

    let tongTien = 0;

    checkoutProducts.innerHTML = "";

    gioHang.forEach(function (sp) {

        const ten = sp.name || sp.ten || "Sản phẩm";
        const gia = Number(sp.price || sp.gia || 0);
        const soLuong = Number(sp.quantity || sp.soLuong || 1);
        const thanhTien = gia * soLuong;

        tongTien += thanhTien;

        const item = document.createElement("div");
        item.className = "bf-checkout-product";

        const info = document.createElement("div");
        info.className = "bf-checkout-product-info";

        const name = document.createElement("strong");
        name.textContent = ten;

        const detail = document.createElement("small");
        detail.textContent = "Số lượng: " + soLuong +
            " | Size: " + (sp.size || "16 CM");

        info.appendChild(name);
        info.appendChild(detail);

        const price = document.createElement("span");
        price.className = "bf-checkout-product-price";
        price.textContent = dinhDangTien(thanhTien);

        item.appendChild(info);
        item.appendChild(price);

        checkoutProducts.appendChild(item);
    });

    checkoutTotal.textContent = dinhDangTien(tongTien);
}


// MỞ FORM THANH TOÁN
if (nutThanhToan && checkoutOverlay) {

    nutThanhToan.addEventListener("click", function () {

        const daChon = layGioHang().filter(function (sp) {
            return sp.duocChon !== false;
        });

        if (daChon.length === 0) {
            alert("Bạn chưa chọn sản phẩm để thanh toán!");
            return;
        }

        hienThiTomTat();

        checkoutOverlay.classList.add("active");
        document.body.style.overflow = "hidden";

    });

}


// ĐÓNG FORM THANH TOÁN
function dongCheckout() {

    checkoutOverlay.classList.remove("active");
    document.body.style.overflow = "";

}

if (checkoutClose) {
    checkoutClose.addEventListener("click", dongCheckout);
}

if (checkoutCancel) {
    checkoutCancel.addEventListener("click", dongCheckout);
}


// NHẤN RA NGOÀI FORM ĐỂ ĐÓNG
if (checkoutOverlay) {

    checkoutOverlay.addEventListener("click", function (event) {

        if (event.target === checkoutOverlay) {
            dongCheckout();
        }

    });

}


// NHẤN ESC ĐỂ ĐÓNG
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        checkoutOverlay.classList.contains("active")) {

        dongCheckout();

    }

});


// XỬ LÝ ĐẶT HÀNG
if (checkoutForm) {

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // LẤY THÔNG TIN KHÁCH HÀNG
        const hoTen = document.getElementById("bf-customer-name").value.trim();
        const dienThoai = document.getElementById("bf-customer-phone").value.trim();
        const email = document.getElementById("bf-customer-email").value.trim();
        const diaChi = document.getElementById("bf-customer-address").value.trim();
        const ghiChu = document.getElementById("bf-customer-note").value.trim();

        const phuongThuc = document.querySelector(
            'input[name="bf-payment"]:checked'
        ).value;


        // KIỂM TRA SỐ ĐIỆN THOẠI
        if (!/^0\d{9}$/.test(dienThoai)) {

            alert("Vui lòng nhập số điện thoại Việt Nam gồm 10 chữ số!");

            document.getElementById("bf-customer-phone").focus();

            return;
        }


        // LẤY SẢN PHẨM ĐƯỢC CHỌN
        const gioHang = layGioHang();

        const daChon = gioHang.filter(function (sp) {
            return sp.duocChon !== false;
        });

        if (daChon.length === 0) {

            alert("Giỏ hàng không còn sản phẩm để thanh toán!");

            dongCheckout();
            hienThiGioHang();

            return;
        }


        // TÍNH TỔNG TIỀN
        const tongTien = tinhTongThanhToan(daChon);


        // TẠO MÃ ĐƠN HÀNG
        const maDonHang = "BF" + Date.now();


        // TẠO THÔNG TIN ĐƠN HÀNG
        const donHang = {

            maDonHang: maDonHang,

            khachHang: {
                hoTen: hoTen,
                dienThoai: dienThoai,
                email: email,
                diaChi: diaChi,
                ghiChu: ghiChu
            },

            sanPham: daChon.map(function (sp) {

                return {
                    id: sp.id,
                    ten: sp.name || sp.ten,
                    gia: Number(sp.price || sp.gia || 0),
                    soLuong: Number(sp.quantity || sp.soLuong || 1),
                    size: sp.size || "16 CM"
                };

            }),

            tongTien: tongTien,

            phuongThucThanhToan: phuongThuc,

            ngayDat: new Date().toLocaleString("vi-VN"),

            trangThai: "Chờ xác nhận"

        };


        // LƯU ĐƠN HÀNG VÀO LOCALSTORAGE
        try {

            const danhSachDon = JSON.parse(
                localStorage.getItem("bfOrders") || "[]"
            );

            if (!Array.isArray(danhSachDon)) {
                throw new Error("Dữ liệu đơn hàng không hợp lệ");
            }

            danhSachDon.push(donHang);

            localStorage.setItem(
                "bfOrders",
                JSON.stringify(danhSachDon)
            );

        } catch (error) {

            console.error("Lỗi lưu đơn hàng:", error);

            alert("Không thể lưu đơn hàng. Vui lòng kiểm tra bộ nhớ trình duyệt!");

            return;
        }


        // XÓA SẢN PHẨM ĐÃ THANH TOÁN
        const gioHangMoi = gioHang.filter(function (sp) {
            return sp.duocChon === false;
        });

        if (!luuGioHang(gioHangMoi)) {

            alert("Đơn hàng đã được lưu nhưng không thể cập nhật giỏ hàng. Vui lòng tải lại trang!");

            return;
        }


        // HIỂN THỊ THÔNG BÁO THÀNH CÔNG
        orderSuccessInfo.innerHTML = "";

        const thongTin = document.createElement("div");

        const maDon = document.createElement("p");
        maDon.textContent = "Mã đơn hàng: " + maDonHang;

        const tong = document.createElement("p");
        tong.textContent = "Tổng tiền: " + dinhDangTien(tongTien);

        const hinhThuc = document.createElement("p");
        hinhThuc.textContent = "Thanh toán: " + phuongThuc;

        thongTin.appendChild(maDon);
        thongTin.appendChild(tong);
        thongTin.appendChild(hinhThuc);

        orderSuccessInfo.appendChild(thongTin);


        // ĐÓNG FORM VÀ MỞ THÔNG BÁO
        dongCheckout();

        hienThiGioHang();

        checkoutForm.reset();

        orderSuccess.classList.add("active");

    });

}


// ĐÓNG THÔNG BÁO THÀNH CÔNG
if (successClose) {

    successClose.addEventListener("click", function () {

        orderSuccess.classList.remove("active");

        document.body.style.overflow = "";

    });

}


        // Xử lý các nút trong giỏ hàng.
        const cartList = document.getElementById("bf-cart-list");
        if (cartList) {
            cartList.addEventListener("click", function (event) {
                const nut = event.target.closest("button[data-index]");
                if (!nut) return;
                const index = Number(nut.dataset.index);
                const gioHang = layGioHang();
                if (!gioHang[index]) return;

                if (nut.classList.contains("bf-cart-plus")) {
                    gioHang[index].quantity = Number(gioHang[index].quantity || gioHang[index].soLuong || 1) + 1;
                } else if (nut.classList.contains("bf-cart-minus")) {
                    gioHang[index].quantity = Math.max(1, Number(gioHang[index].quantity || gioHang[index].soLuong || 1) - 1);
                } else if (nut.classList.contains("bf-cart-remove")) {
                    gioHang.splice(index, 1);
                }
                luuGioHang(gioHang);
                hienThiGioHang();
            });

            cartList.addEventListener("change", function (event) {
                if (!event.target.classList.contains("bf-cart-select")) return;
                const index = Number(event.target.dataset.index);
                const gioHang = layGioHang();
                if (!gioHang[index]) return;
                gioHang[index].duocChon = event.target.checked;
                luuGioHang(gioHang);
                hienThiGioHang();
            });
        }


    });
})();
