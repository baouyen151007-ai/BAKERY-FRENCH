/* =====================================
   BAKERY FRENCH - BẢN ĐỒ LIÊN HỆ
   Trang liên hệ hiện dùng Google Maps iframe.
   Đoạn Leaflet/GPS cũ chỉ khởi tạo khi HTML có đủ phần tử tương ứng.
===================================== */

document.addEventListener("DOMContentLoaded", function () {
    const mapElement = document.getElementById("contact-map");
    const gpsButton = document.getElementById("gps-button");

    // HTML hiện tại dùng Google Maps iframe và không có nút GPS Leaflet.
    // Không khởi tạo Leaflet nếu trang không có các phần tử cần thiết.
    if (!mapElement || !gpsButton || typeof L === "undefined") return;

    const gpsStatus = document.getElementById("gps-status");
    const latitude = document.getElementById("gps-latitude");
    const longitude = document.getElementById("gps-longitude");
    const direction = document.getElementById("gps-direction");

    if (!gpsStatus || !latitude || !longitude || !direction) return;

    const map = L.map(mapElement).setView([10.8231, 106.6297], 5);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    let gpsMarker = null;
    let accuracyCircle = null;

    gpsButton.addEventListener("click", function () {
        if (!navigator.geolocation) {
            gpsStatus.textContent = "Trình duyệt của bạn không hỗ trợ định vị GPS.";
            return;
        }

        gpsButton.disabled = true;
        gpsStatus.textContent = "Đang xác định vị trí của bạn...";

        navigator.geolocation.getCurrentPosition(function (position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const accuracy = position.coords.accuracy;

            latitude.textContent = lat.toFixed(6);
            longitude.textContent = lng.toFixed(6);
            gpsStatus.textContent = "Đã xác định vị trí thành công!";
            map.setView([lat, lng], 17);

            if (gpsMarker) map.removeLayer(gpsMarker);
            if (accuracyCircle) map.removeLayer(accuracyCircle);

            gpsMarker = L.marker([lat, lng]).addTo(map)
                .bindPopup("Vị trí hiện tại của bạn").openPopup();

            accuracyCircle = L.circle([lat, lng], {
                radius: accuracy,
                color: "#D18A35",
                fillColor: "#D18A35",
                fillOpacity: 0.15
            }).addTo(map);

            direction.href = "https://www.google.com/maps/dir/?api=1&destination=" + lat + "," + lng;
            direction.style.display = "block";
            gpsButton.disabled = false;
        }, function (error) {
            gpsButton.disabled = false;
            if (error.code === error.PERMISSION_DENIED) {
                gpsStatus.textContent = "Bạn đã từ chối quyền truy cập vị trí. Hãy cấp quyền GPS trong trình duyệt.";
            } else if (error.code === error.POSITION_UNAVAILABLE) {
                gpsStatus.textContent = "Không thể xác định vị trí hiện tại.";
            } else if (error.code === error.TIMEOUT) {
                gpsStatus.textContent = "Đã hết thời gian chờ. Vui lòng thử lại.";
            } else {
                gpsStatus.textContent = "Đã xảy ra lỗi khi định vị.";
            }
        }, {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        });
    });
});
