/* =====================================
   BAKERY FRENCH - BANNER TRANG CHỦ
   Chỉ chạy khi trang có banner tương ứng.
===================================== */

document.addEventListener("DOMContentLoaded", function () {
    const banner = document.getElementById("banner-danh-sach");
    const nutTrai = document.getElementById("nut-trai");
    const nutPhai = document.getElementById("nut-phai");

    // Các trang khác không có banner thì bỏ qua.
    if (!banner || !nutTrai || !nutPhai) return;

    const soAnh = banner.children.length;
    if (soAnh === 0) return;

    let viTri = 0;

    function hienThiAnh() {
        banner.style.transform = "translateX(-" + viTri * 100 + "%)";
    }

    nutPhai.addEventListener("click", function () {
        viTri = (viTri + 1) % soAnh;
        hienThiAnh();
    });

    nutTrai.addEventListener("click", function () {
        viTri = (viTri - 1 + soAnh) % soAnh;
        hienThiAnh();
    });

    // Tự động chuyển ảnh mỗi 3 giây.
    setInterval(function () {
        viTri = (viTri + 1) % soAnh;
        hienThiAnh();
    }, 3000);
});
