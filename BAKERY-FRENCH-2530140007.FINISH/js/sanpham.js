
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. DỮ LIỆU 90 SẢN PHẨM
    ===================================== */

    let ds = [

        // ===== BÁNH SINH NHẬT: ID 1 - 20 =====

        { id: 1, ten: "Strawberry Cream Cake", gia: 350000, hinh: "img2/bk1.png", loai: "birthday", mota: "Bánh kem dâu tươi với lớp kem mềm mịn và vị ngọt thanh." },
        { id: 2, ten: "Vanilla Fresh Cream", gia: 360000, hinh: "img2/bk2.png", loai: "birthday", mota: "Bánh vanilla thơm dịu với cốt bánh mềm xốp." },
        { id: 3, ten: "Red Velvet Cake", gia: 370000, hinh: "img2/bk3.png", loai: "birthday", mota: "Bánh nhung đỏ với lớp kem phô mai béo nhẹ." },
        { id: 4, ten: "Rose Garden Cake", gia: 380000, hinh: "img2/bk4.png", loai: "birthday", mota: "Bánh kem hoa hồng mang phong cách thanh lịch." },
        { id: 5, ten: "White Pearl Cake", gia: 390000, hinh: "img2/bk5.png", loai: "birthday", mota: "Bánh kem trắng ngọc trai với vẻ ngoài sang trọng." },
        { id: 6, ten: "Pink Princess Cake", gia: 400000, hinh: "img2/bk6.png", loai: "birthday", mota: "Bánh kem hồng ngọt ngào dành cho những dịp đặc biệt." },
        { id: 7, ten: "Chocolate Birthday Cake", gia: 410000, hinh: "img2/bk7.png", loai: "birthday", mota: "Bánh sinh nhật chocolate đậm vị cacao." },
        { id: 8, ten: "Fresh Fruit Birthday", gia: 420000, hinh: "img2/bk8.png", loai: "birthday", mota: "Bánh kem trái cây tươi với hương vị thanh mát." },
        { id: 9, ten: "Blueberry Cream Cake", gia: 430000, hinh: "img2/bk9.png", loai: "birthday", mota: "Bánh việt quất kết hợp kem tươi mềm mịn." },
        { id: 10, ten: "Elegant White Cake", gia: 440000, hinh: "img2/bk10.png", loai: "birthday", mota: "Bánh kem trắng tối giản với phong cách tinh tế." },
        { id: 11, ten: "Caramel Birthday Cake", gia: 450000, hinh: "img2/bk11.png", loai: "birthday", mota: "Bánh kem caramel thơm béo với vị ngọt dịu." },
        { id: 12, ten: "Peach Blossom Cake", gia: 460000, hinh: "img2/bk12.png", loai: "birthday", mota: "Bánh kem đào nhẹ nhàng với hương trái cây." },
        { id: 13, ten: "Black Forest Cake", gia: 470000, hinh: "img2/bk13.png", loai: "birthday", mota: "Bánh chocolate kết hợp kem tươi và quả anh đào." },
        { id: 14, ten: "Tiramisu Birthday Cake", gia: 480000, hinh: "img2/bk14.png", loai: "birthday", mota: "Bánh tiramisu thơm cà phê với lớp kem mềm mượt." },
        { id: 15, ten: "Golden Crown Cake", gia: 490000, hinh: "img2/bk15.png", loai: "birthday", mota: "Bánh kem trang trí vương miện nổi bật và sang trọng." },
        { id: 16, ten: "Vintage Heart Cake", gia: 500000, hinh: "img2/bk16.png", loai: "birthday", mota: "Bánh trái tim phong cách vintage đầy lãng mạn." },
        { id: 17, ten: "Mango Cream Cake", gia: 510000, hinh: "img2/bk17.png", loai: "birthday", mota: "Bánh kem xoài thơm ngọt với vị trái cây tự nhiên." },
        { id: 18, ten: "Lavender Dream Cake", gia: 520000, hinh: "img2/bk18.png", loai: "birthday", mota: "Bánh kem lavender nhẹ nhàng với sắc tím thanh lịch." },
        { id: 19, ten: "Classic French Cake", gia: 530000, hinh: "img2/bk19.png", loai: "birthday", mota: "Bánh kem cổ điển mang cảm hứng từ nước Pháp." },
        { id: 20, ten: "Signature Birthday Cake", gia: 540000, hinh: "img2/bk20.png", loai: "birthday", mota: "Bánh sinh nhật đặc trưng của Bakery French." },


        // ===== BÁNH MOUSSE: ID 21 - 30 =====

        { id: 21, ten: "Chocolate Mousse", gia: 280000, hinh: "img3/bk21.png", loai: "mousse", mota: "Mousse chocolate mềm mịn với hương cacao đậm đà." },
        { id: 22, ten: "Strawberry Mousse", gia: 290000, hinh: "img3/bk22.png", loai: "mousse", mota: "Mousse dâu tây chua ngọt với kết cấu nhẹ nhàng." },
        { id: 23, ten: "Mango Mousse", gia: 300000, hinh: "img3/bk23.png", loai: "mousse", mota: "Mousse xoài thơm mát với vị trái cây tự nhiên." },
        { id: 24, ten: "Matcha Mousse", gia: 310000, hinh: "img3/bk24.png", loai: "mousse", mota: "Mousse matcha thanh nhẹ với chút đắng dịu." },
        { id: 25, ten: "Blueberry Mousse", gia: 320000, hinh: "img3/bk25.png", loai: "mousse", mota: "Mousse việt quất có vị chua ngọt hài hòa." },
        { id: 26, ten: "Passion Fruit Mousse", gia: 330000, hinh: "img3/bk26.png", loai: "mousse", mota: "Mousse chanh dây thơm dịu với vị chua thanh." },
        { id: 27, ten: "Lemon Mousse", gia: 340000, hinh: "img3/bk27.png", loai: "mousse", mota: "Mousse chanh tươi mát với vị ngọt nhẹ." },
        { id: 28, ten: "Raspberry Mousse", gia: 350000, hinh: "img3/bk28.png", loai: "mousse", mota: "Mousse mâm xôi mềm mịn với hương trái cây." },
        { id: 29, ten: "Vanilla Mousse", gia: 360000, hinh: "img3/bk29.png", loai: "mousse", mota: "Mousse vanilla thơm dịu với kết cấu béo mượt." },
        { id: 30, ten: "Oreo Mousse", gia: 370000, hinh: "img3/bk30.png", loai: "mousse", mota: "Mousse Oreo kết hợp kem sữa và bánh quy giòn." },


        // ===== BENTO CAKE: ID 31 - 40 =====

        { id: 31, ten: "Sweet Love Bento", gia: 120000, hinh: "img/products/bento-01.jpg", loai: "bento", mota: "Bánh mini ngọt ngào dành tặng người thương." },
        { id: 32, ten: "Happy Birthday Bento", gia: 130000, hinh: "img/products/bento-02.jpg", loai: "bento", mota: "Bánh sinh nhật mini với phong cách đáng yêu." },
        { id: 33, ten: "Mini Strawberry Bento", gia: 140000, hinh: "img/products/bento-03.jpg", loai: "bento", mota: "Bánh mini dâu tây với lớp kem mềm mịn." },
        { id: 34, ten: "Chocolate Heart Bento", gia: 150000, hinh: "img/products/bento-04.jpg", loai: "bento", mota: "Bánh chocolate hình trái tim ngọt ngào." },
        { id: 35, ten: "Pink Ribbon Bento", gia: 160000, hinh: "img/products/bento-05.jpg", loai: "bento", mota: "Bánh mini trang trí nơ hồng xinh xắn." },
        { id: 36, ten: "Little Bear Bento", gia: 170000, hinh: "img/products/bento-06.jpg", loai: "bento", mota: "Bánh mini tạo hình gấu nhỏ dễ thương." },
        { id: 37, ten: "Minimal White Bento", gia: 180000, hinh: "img/products/bento-07.jpg", loai: "bento", mota: "Bánh mini trắng tối giản và thanh lịch." },
        { id: 38, ten: "Vintage Flower Bento", gia: 190000, hinh: "img/products/bento-08.jpg", loai: "bento", mota: "Bánh mini trang trí hoa phong cách vintage." },
        { id: 39, ten: "Cute Cat Bento", gia: 200000, hinh: "img/products/bento-09.jpg", loai: "bento", mota: "Bánh mini tạo hình mèo đáng yêu." },
        { id: 40, ten: "Sweet Couple Bento", gia: 210000, hinh: "img/products/bento-10.jpg", loai: "bento", mota: "Bánh đôi dành cho những khoảnh khắc yêu thương." },


        // ===== BÁNH TRÁI CÂY: ID 41 - 50 =====

        { id: 41, ten: "Fresh Strawberry Cake", gia: 320000, hinh: "img/products/fruit-01.jpg", loai: "fruit", mota: "Bánh kem dâu tươi với vị chua ngọt thanh mát." },
        { id: 42, ten: "Tropical Fruit Cake", gia: 330000, hinh: "img/products/fruit-02.jpg", loai: "fruit", mota: "Bánh kem trái cây nhiệt đới tươi ngon." },
        { id: 43, ten: "Mango Cream Cake", gia: 340000, hinh: "img/products/fruit-03.jpg", loai: "fruit", mota: "Bánh xoài kem tươi thơm ngọt tự nhiên." },
        { id: 44, ten: "Kiwi Fresh Cake", gia: 350000, hinh: "img/products/fruit-04.jpg", loai: "fruit", mota: "Bánh kiwi tươi với vị chua nhẹ dễ ăn." },
        { id: 45, ten: "Blueberry Fruit Cake", gia: 360000, hinh: "img/products/fruit-05.jpg", loai: "fruit", mota: "Bánh việt quất với hương vị trái cây dịu nhẹ." },
        { id: 46, ten: "Mixed Berry Cake", gia: 370000, hinh: "img/products/fruit-06.jpg", loai: "fruit", mota: "Bánh kem kết hợp nhiều loại quả mọng tươi." },
        { id: 47, ten: "Peach Cream Cake", gia: 380000, hinh: "img/products/fruit-07.jpg", loai: "fruit", mota: "Bánh đào kem tươi với vị ngọt thanh." },
        { id: 48, ten: "Orange Fresh Cake", gia: 390000, hinh: "img/products/fruit-08.jpg", loai: "fruit", mota: "Bánh cam tươi thơm mát với vị chua dịu." },
        { id: 49, ten: "Grape Cream Cake", gia: 400000, hinh: "img/products/fruit-09.jpg", loai: "fruit", mota: "Bánh nho tươi kết hợp lớp kem mềm mịn." },
        { id: 50, ten: "Passion Fruit Cake", gia: 410000, hinh: "img/products/fruit-10.jpg", loai: "fruit", mota: "Bánh chanh dây thơm nồng với vị chua ngọt." },


        // ===== BÔNG LAN TRỨNG MUỐI: ID 51 - 60 =====

        { id: 51, ten: "Bông Lan Trứng Muối Classic", gia: 220000, hinh: "img/products/salted-egg-01.jpg", loai: "salted-egg", mota: "Bông lan mềm xốp kết hợp sốt trứng muối béo thơm." },
        { id: 52, ten: "Bông Lan Chà Bông", gia: 230000, hinh: "img/products/salted-egg-02.jpg", loai: "salted-egg", mota: "Bông lan chà bông với lớp sốt đậm đà." },
        { id: 53, ten: "Bông Lan Phô Mai", gia: 240000, hinh: "img/products/salted-egg-03.jpg", loai: "salted-egg", mota: "Bông lan mềm mịn kết hợp phô mai béo thơm." },
        { id: 54, ten: "Bông Lan Sốt Dầu Trứng", gia: 250000, hinh: "img/products/salted-egg-04.jpg", loai: "salted-egg", mota: "Bông lan vàng mềm phủ sốt dầu trứng hấp dẫn." },
        { id: 55, ten: "Bông Lan Trứng Muối Mini", gia: 260000, hinh: "img/products/salted-egg-05.jpg", loai: "salted-egg", mota: "Bông lan trứng muối mini tiện lợi và thơm ngon." },
        { id: 56, ten: "Bông Lan Trứng Muối Đặc Biệt", gia: 270000, hinh: "img/products/salted-egg-06.jpg", loai: "salted-egg", mota: "Bông lan đặc biệt với trứng muối và sốt béo." },
        { id: 57, ten: "Bông Lan Rong Biển", gia: 280000, hinh: "img/products/salted-egg-07.jpg", loai: "salted-egg", mota: "Bông lan kết hợp rong biển thơm vị đặc trưng." },
        { id: 58, ten: "Bông Lan Phô Mai Tan Chảy", gia: 290000, hinh: "img/products/salted-egg-08.jpg", loai: "salted-egg", mota: "Bông lan mềm với nhân phô mai tan chảy." },
        { id: 59, ten: "Bông Lan Sốt Trứng Muối", gia: 300000, hinh: "img/products/salted-egg-09.jpg", loai: "salted-egg", mota: "Bông lan phủ sốt trứng muối đậm vị." },
        { id: 60, ten: "Bông Lan Chà Bông Phô Mai", gia: 310000, hinh: "img/products/salted-egg-10.jpg", loai: "salted-egg", mota: "Bông lan chà bông kết hợp phô mai béo nhẹ." },


        // ===== BÁNH CHOCOLATE: ID 61 - 70 =====

        { id: 61, ten: "Dark Chocolate Cake", gia: 300000, hinh: "img/products/chocolate-01.jpg", loai: "chocolate", mota: "Bánh chocolate đen đậm vị cacao và kem mềm mượt." },
        { id: 62, ten: "Chocolate Fudge Cake", gia: 310000, hinh: "img/products/chocolate-02.jpg", loai: "chocolate", mota: "Bánh chocolate ẩm mềm với hương vị ngọt ngào." },
        { id: 63, ten: "Chocolate Ganache Cake", gia: 320000, hinh: "img/products/chocolate-03.jpg", loai: "chocolate", mota: "Bánh phủ ganache chocolate bóng mịn hấp dẫn." },
        { id: 64, ten: "Triple Chocolate Cake", gia: 330000, hinh: "img/products/chocolate-04.jpg", loai: "chocolate", mota: "Bánh kết hợp ba tầng chocolate đậm đà." },
        { id: 65, ten: "Chocolate Oreo Cake", gia: 340000, hinh: "img/products/chocolate-05.jpg", loai: "chocolate", mota: "Bánh chocolate kết hợp bánh quy Oreo giòn thơm." },
        { id: 66, ten: "Chocolate Brownie Cake", gia: 350000, hinh: "img/products/chocolate-06.jpg", loai: "chocolate", mota: "Bánh brownie chocolate mềm ẩm và đậm vị." },
        { id: 67, ten: "Chocolate Truffle Cake", gia: 360000, hinh: "img/products/chocolate-07.jpg", loai: "chocolate", mota: "Bánh truffle chocolate với lớp kem béo mịn." },
        { id: 68, ten: "Chocolate Hazelnut Cake", gia: 370000, hinh: "img/products/chocolate-08.jpg", loai: "chocolate", mota: "Bánh chocolate kết hợp hạt phỉ bùi thơm." },
        { id: 69, ten: "Chocolate Almond Cake", gia: 380000, hinh: "img/products/chocolate-09.jpg", loai: "chocolate", mota: "Bánh chocolate thêm hạnh nhân giòn bùi." },
        { id: 70, ten: "Chocolate Lava Cake", gia: 390000, hinh: "img/products/chocolate-10.jpg", loai: "chocolate", mota: "Bánh chocolate với phần nhân tan chảy hấp dẫn." },


        // ===== BÁNH MATCHA: ID 71 - 80 =====

        { id: 71, ten: "Matcha Green Tea Cake", gia: 280000, hinh: "img/products/matcha-01.jpg", loai: "matcha", mota: "Bánh matcha thơm vị trà xanh với chút đắng dịu." },
        { id: 72, ten: "Matcha Strawberry Cake", gia: 290000, hinh: "img/products/matcha-02.jpg", loai: "matcha", mota: "Bánh matcha kết hợp dâu tươi chua ngọt." },
        { id: 73, ten: "Matcha Red Bean Cake", gia: 300000, hinh: "img/products/matcha-03.jpg", loai: "matcha", mota: "Bánh matcha hòa quyện vị đậu đỏ bùi ngọt." },
        { id: 74, ten: "Matcha White Chocolate", gia: 310000, hinh: "img/products/matcha-04.jpg", loai: "matcha", mota: "Bánh matcha kết hợp chocolate trắng béo dịu." },
        { id: 75, ten: "Matcha Mousse Cake", gia: 320000, hinh: "img/products/matcha-05.jpg", loai: "matcha", mota: "Mousse matcha mềm mịn với hương trà xanh." },
        { id: 76, ten: "Matcha Tiramisu", gia: 330000, hinh: "img/products/matcha-06.jpg", loai: "matcha", mota: "Tiramisu matcha mang phong vị trà xanh độc đáo." },
        { id: 77, ten: "Matcha Cream Cake", gia: 340000, hinh: "img/products/matcha-07.jpg", loai: "matcha", mota: "Bánh kem matcha với lớp kem tươi mềm mượt." },
        { id: 78, ten: "Matcha Oreo Cake", gia: 350000, hinh: "img/products/matcha-08.jpg", loai: "matcha", mota: "Bánh matcha kết hợp bánh quy Oreo giòn thơm." },
        { id: 79, ten: "Matcha Coconut Cake", gia: 360000, hinh: "img/products/matcha-09.jpg", loai: "matcha", mota: "Bánh matcha kết hợp hương dừa béo nhẹ." },
        { id: 80, ten: "Matcha Almond Cake", gia: 370000, hinh: "img/products/matcha-10.jpg", loai: "matcha", mota: "Bánh matcha thêm hạnh nhân bùi giòn." },


        // ===== BÁNH GIÁNG SINH: ID 81 - 90 =====

        { id: 81, ten: "Christmas Red Velvet", gia: 380000, hinh: "img/products/christmas-01.jpg", loai: "christmas", mota: "Bánh nhung đỏ trang trí theo phong cách Giáng sinh." },
        { id: 82, ten: "Christmas Strawberry Cake", gia: 390000, hinh: "img/products/christmas-02.jpg", loai: "christmas", mota: "Bánh kem dâu tươi mang không khí lễ hội." },
        { id: 83, ten: "Snow White Christmas Cake", gia: 400000, hinh: "img/products/christmas-03.jpg", loai: "christmas", mota: "Bánh kem trắng như tuyết với vẻ ngoài tinh khôi." },
        { id: 84, ten: "Christmas Chocolate Cake", gia: 410000, hinh: "img/products/christmas-04.jpg", loai: "christmas", mota: "Bánh chocolate đậm vị dành cho mùa lễ hội." },
        { id: 85, ten: "Christmas Tree Cake", gia: 420000, hinh: "img/products/christmas-05.jpg", loai: "christmas", mota: "Bánh tạo hình cây thông nổi bật và đáng yêu." },
        { id: 86, ten: "Santa Claus Cake", gia: 430000, hinh: "img/products/christmas-06.jpg", loai: "christmas", mota: "Bánh kem trang trí ông già Noel vui nhộn." },
        { id: 87, ten: "Christmas Berry Cake", gia: 440000, hinh: "img/products/christmas-07.jpg", loai: "christmas", mota: "Bánh kem quả mọng với sắc màu mùa đông." },
        { id: 88, ten: "Winter Snow Cake", gia: 450000, hinh: "img/products/christmas-08.jpg", loai: "christmas", mota: "Bánh kem chủ đề tuyết trắng thanh lịch." },
        { id: 89, ten: "Christmas Vanilla Cake", gia: 460000, hinh: "img/products/christmas-09.jpg", loai: "christmas", mota: "Bánh vanilla thơm dịu dành cho mùa Giáng sinh." },
        { id: 90, ten: "Christmas Ginger Cake", gia: 470000, hinh: "img/products/christmas-10.jpg", loai: "christmas", mota: "Bánh gừng thơm ấm với hương vị mùa đông." }

    ];

    /* =====================================
       MÔ TẢ SẢN PHẨM - PHONG CÁCH QUÝ TỘC
    ===================================== */

    const moTaMoi = {

        // BÁNH SINH NHẬT: 1 - 20
        1: "Strawberry Cream Cake là sự kết hợp tinh tế giữa những trái dâu tây tươi mọng và lớp kem sữa mềm mịn. Cốt bánh bông lan nhẹ nhàng, vị ngọt thanh tao tạo nên một tuyệt phẩm trang nhã cho những buổi tiệc sinh nhật đáng nhớ.",
        2: "Vanilla Fresh Cream chinh phục thực khách bằng hương vanilla thuần khiết và dịu dàng. Từng tầng cốt bánh mềm xốp hòa quyện cùng kem tươi béo nhẹ, mang đến dư vị thanh lịch như một nét chấm phá của nghệ thuật bánh ngọt Pháp.",
        3: "Red Velvet Cake nổi bật với sắc đỏ nhung quyến rũ, tựa một tác phẩm nghệ thuật dành riêng cho những dịp đặc biệt. Lớp kem phô mai mượt mà kết hợp cùng cốt bánh ẩm mềm, tạo nên hương vị đậm đà nhưng vẫn vô cùng tinh tế.",
        4: "Rose Garden Cake được tô điểm bằng những đóa hoa hồng mềm mại, mang vẻ đẹp kiêu sa và lãng mạn. Hương vị kem dịu nhẹ hòa quyện cùng cốt bánh thơm mềm, tựa một khu vườn hoa thanh nhã trong buổi dạ tiệc hoàng gia.",
        5: "White Pearl Cake sở hữu sắc trắng ngọc trai thuần khiết cùng phong cách trang trí đầy sang trọng. Lớp kem mịn màng kết hợp với cốt bánh mềm xốp, đem đến trải nghiệm thưởng thức nhẹ nhàng và quý phái.",
        6: "Pink Princess Cake mang sắc hồng dịu dàng, gợi lên vẻ đẹp kiêu kỳ của những nàng công chúa. Từng lớp bánh mềm mại hòa quyện cùng kem tươi ngọt dịu, tạo nên một lựa chọn hoàn mỹ cho những buổi tiệc trang trọng.",
        7: "Chocolate Birthday Cake là bản hòa tấu dành cho những tâm hồn yêu thích hương vị cacao nồng nàn. Cốt bánh ẩm mềm kết hợp cùng lớp kem chocolate béo mượt, đem đến cảm giác thưởng thức đậm đà và đầy cuốn hút.",
        8: "Fresh Fruit Birthday gây ấn tượng với sự sắp đặt hài hòa của những loại trái cây tươi ngon. Lớp kem thanh nhẹ ôm trọn cốt bánh mềm xốp, tạo nên hương vị cân bằng, tinh tế và đầy sức sống.",
        9: "Blueberry Cream Cake là sự hòa quyện duyên dáng giữa vị chua ngọt của việt quất và kem tươi mềm mịn. Từng tầng bánh được chăm chút tỉ mỉ, mang đến dư vị thanh tao dành cho những buổi tiệc đầy phong cách.",
        10: "Elegant White Cake tôn vinh vẻ đẹp tối giản qua sắc trắng trang nhã và đường nét trang trí tinh tế. Hương kem sữa dịu nhẹ kết hợp cùng cốt bánh bông lan mềm mại, tạo nên một tuyệt phẩm mang phong thái thanh lịch vượt thời gian.",
        11: "Caramel Birthday Cake quyến rũ thực khách bằng hương caramel thơm lừng cùng sắc vàng nâu đầy cuốn hút. Lớp kem béo nhẹ kết hợp với cốt bánh mềm mịn, mang đến dư vị ngọt ngào và sang trọng trong từng lát bánh.",
        12: "Peach Blossom Cake lấy cảm hứng từ những cánh hoa đào thanh nhã, tạo nên vẻ đẹp nhẹ nhàng và đầy thi vị. Hương đào dịu ngọt hòa quyện cùng lớp kem mềm mượt, đem đến trải nghiệm thưởng thức tinh tế khó quên.",
        13: "Black Forest Cake mang phong vị cổ điển với sự kết hợp đặc sắc giữa chocolate, kem tươi và anh đào. Từng tầng bánh ẩm mềm cùng hương cacao sâu lắng tạo nên một tuyệt phẩm đậm chất châu Âu.",
        14: "Tiramisu Birthday Cake tái hiện nét quyến rũ của món tráng miệng nước Ý trong hình hài một chiếc bánh sinh nhật thanh lịch. Hương cà phê thơm nồng hòa quyện cùng lớp kem mượt mà, để lại dư vị tinh tế và lưu luyến.",
        15: "Golden Crown Cake được điểm xuyết bằng chi tiết vương miện sang trọng, tựa món quà dành cho những vị khách đặc biệt. Cốt bánh mềm xốp cùng lớp kem béo dịu tạo nên sự kết hợp hài hòa giữa vẻ đẹp lộng lẫy và hương vị tinh tế.",
        16: "Vintage Heart Cake mang dáng hình trái tim cùng phong cách trang trí cổ điển đầy lãng mạn. Lớp kem mềm mịn kết hợp với cốt bánh thơm nhẹ, gửi gắm nét duyên dáng và tình cảm chân thành trong từng chi tiết.",
        17: "Mango Cream Cake tôn vinh hương vị xoài chín tự nhiên với sắc vàng óng ánh đầy quyến rũ. Vị trái cây ngọt thanh hòa quyện cùng kem tươi béo nhẹ, tạo nên một trải nghiệm thanh nhã và tươi mới.",
        18: "Lavender Dream Cake mang sắc tím lavender dịu dàng, gợi nhắc vẻ đẹp thơ mộng của những miền hoa nước Pháp. Lớp kem mịn màng cùng cốt bánh mềm nhẹ tạo nên dư vị thanh tao, đầy cuốn hút.",
        19: "Classic French Cake được lấy cảm hứng từ nghệ thuật làm bánh truyền thống của nước Pháp. Hương vị hài hòa, kết cấu mềm mịn cùng vẻ ngoài trang nhã tạo nên một lựa chọn cổ điển dành cho những thực khách sành điệu.",
        20: "Signature Birthday Cake là dấu ấn đặc trưng trong bộ sưu tập của Bakery French, được chăm chút từ hương vị đến diện mạo. Sự hòa quyện tinh tế giữa cốt bánh mềm và kem tươi tạo nên một tuyệt phẩm xứng đáng cho những dịp trọng đại.",

        // BÁNH MOUSSE: 21 - 30
        21: "Chocolate Mousse sở hữu kết cấu mềm mượt như nhung cùng hương cacao đậm đà đầy mê hoặc. Từng lớp mousse tan nhẹ nơi đầu lưỡi, mang đến trải nghiệm thưởng thức tinh tế dành cho những người yêu vị chocolate cổ điển.",
        22: "Strawberry Mousse là bản hòa quyện duyên dáng giữa dâu tây chua ngọt và lớp mousse nhẹ nhàng. Hương trái cây tươi mát cùng kết cấu mềm mịn tạo nên món tráng miệng thanh lịch, thích hợp cho những buổi trà chiều.",
        23: "Mango Mousse mang sắc vàng óng cùng hương xoài chín ngọt ngào, gợi lên cảm giác tươi mát của mùa hè. Lớp mousse mềm nhẹ hòa quyện cùng vị trái cây tự nhiên, tạo nên dư vị thanh tao và đầy quyến rũ.",
        24: "Matcha Mousse dành riêng cho những thực khách yêu nét trầm lắng của trà xanh Nhật Bản. Vị matcha thanh nhẹ với chút đắng dịu hòa quyện trong kết cấu mousse mềm mượt, tạo nên phong vị tinh tế và khác biệt.",
        25: "Blueberry Mousse gây thương nhớ bởi sắc tím quyến rũ và hương việt quất chua ngọt hài hòa. Lớp mousse mịn nhẹ tan đều nơi đầu lưỡi, mang đến cảm giác thanh tao như một món tráng miệng tại những phòng trà quý phái.",
        26: "Passion Fruit Mousse nổi bật với hương chanh dây đặc trưng, mang vị chua thanh đầy sức sống. Kết cấu mousse mềm mượt kết hợp cùng vị ngọt dịu, tạo nên sự cân bằng tinh tế trong từng thìa bánh.",
        27: "Lemon Mousse là lựa chọn dành cho những ai yêu thích sự thanh khiết của hương chanh tươi. Vị chua dịu hòa quyện cùng lớp mousse béo nhẹ, đem đến cảm giác sảng khoái và thanh lịch sau mỗi bữa tiệc.",
        28: "Raspberry Mousse quyến rũ với sắc đỏ hồng cùng hương mâm xôi chua ngọt đầy tinh tế. Lớp mousse mềm mịn tạo cảm giác nhẹ nhàng, mang đến một món tráng miệng duyên dáng và đầy cuốn hút.",
        29: "Vanilla Mousse tôn vinh vẻ đẹp giản dị của hương vanilla thuần khiết và thanh tao. Kết cấu mousse béo mượt, nhẹ nhàng tan trong miệng, để lại dư vị ngọt dịu đầy tinh tế.",
        30: "Oreo Mousse là sự kết hợp thú vị giữa lớp mousse kem sữa mềm mịn và bánh quy Oreo giòn thơm. Sự tương phản trong kết cấu cùng hương vị hài hòa tạo nên một món tráng miệng hiện đại nhưng vẫn đầy sang trọng.",

        // BENTO CAKE: 31 - 40
        31: "Sweet Love Bento mang vẻ đẹp nhỏ nhắn và duyên dáng, tựa món quà được chuẩn bị riêng cho người thương. Cốt bánh mềm mại kết hợp cùng lớp kem ngọt dịu, gửi gắm những tình cảm chân thành qua từng chi tiết tinh tế.",
        32: "Happy Birthday Bento là chiếc bánh sinh nhật mini được thiết kế với phong cách đáng yêu và trang nhã. Hương vị kem tươi dịu nhẹ cùng cốt bánh bông xốp tạo nên món quà nhỏ đầy ý nghĩa cho ngày đặc biệt.",
        33: "Mini Strawberry Bento kết hợp vẻ xinh xắn của bánh mini cùng hương vị dâu tây tươi mọng. Lớp kem mềm mịn hòa quyện với cốt bánh nhẹ xốp, mang đến trải nghiệm ngọt ngào và thanh lịch.",
        34: "Chocolate Heart Bento gây ấn tượng với tạo hình trái tim đầy lãng mạn cùng hương chocolate đậm đà. Từng lớp bánh mềm ẩm kết hợp với kem mượt mà, tạo nên món quà tinh tế dành cho những khoảnh khắc yêu thương.",
        35: "Pink Ribbon Bento được tô điểm bằng chiếc nơ hồng duyên dáng, mang phong thái nhẹ nhàng và kiêu kỳ. Cốt bánh mềm xốp cùng lớp kem ngọt dịu tạo nên một chiếc bánh mini vừa thanh lịch vừa đáng nhớ.",
        36: "Little Bear Bento sở hữu tạo hình chú gấu nhỏ đáng yêu với từng đường nét được chăm chút tỉ mỉ. Hương vị kem sữa béo nhẹ hòa quyện cùng cốt bánh mềm mại, đem đến niềm vui ngọt ngào trong mỗi dịp đặc biệt.",
        37: "Minimal White Bento chinh phục thực khách bằng vẻ đẹp tối giản với sắc trắng tinh khôi và bố cục trang trí hài hòa. Hương vị nhẹ nhàng cùng kết cấu mềm mịn tạo nên nét thanh lịch không cần phô trương.",
        38: "Vintage Flower Bento mang cảm hứng từ nghệ thuật trang trí hoa cổ điển với vẻ đẹp đầy hoài niệm. Lớp kem mịn màng cùng cốt bánh thơm mềm tạo nên một chiếc bánh mini mang phong thái quý phái.",
        39: "Cute Cat Bento gây thiện cảm với tạo hình mèo nhỏ tinh nghịch nhưng không kém phần duyên dáng. Cốt bánh mềm xốp kết hợp cùng kem tươi ngọt dịu, mang đến món quà nhỏ đầy thú vị và ngọt ngào.",
        40: "Sweet Couple Bento được thiết kế dành cho những cặp đôi muốn lưu giữ khoảnh khắc đáng nhớ theo cách thật đặc biệt. Hương vị bánh mềm mại cùng lớp kem béo nhẹ tạo nên sự kết hợp hài hòa, lãng mạn và tinh tế.",

        // BÁNH TRÁI CÂY: 41 - 50
        41: "Fresh Strawberry Cake tôn vinh vẻ đẹp của những trái dâu tây tươi mọng được tuyển chọn kỹ lưỡng. Vị chua ngọt thanh tao kết hợp cùng lớp kem tươi mềm mịn, tạo nên chiếc bánh đầy cuốn hút và trang nhã.",
        42: "Tropical Fruit Cake là sự hội tụ của những hương vị trái cây nhiệt đới tươi ngon và rực rỡ. Lớp kem dịu nhẹ ôm trọn cốt bánh mềm xốp, mang đến cảm giác tươi mới cùng dư vị ngọt ngào đầy tinh tế.",
        43: "Mango Cream Cake mang hương xoài chín tự nhiên với sắc vàng sang trọng và đầy hấp dẫn. Từng tầng cốt bánh mềm mại hòa quyện cùng kem tươi béo nhẹ, tạo nên món bánh thanh nhã dành cho những thực khách sành vị.",
        44: "Kiwi Fresh Cake nổi bật với sắc xanh tươi mát cùng vị chua nhẹ đặc trưng của kiwi. Sự kết hợp giữa trái cây tươi, kem mềm và cốt bánh bông xốp đem đến trải nghiệm thưởng thức cân bằng và đầy tinh tế.",
        45: "Blueberry Fruit Cake mang vẻ đẹp thanh lịch với những trái việt quất căng mọng được sắp đặt hài hòa. Vị chua ngọt dịu dàng hòa quyện cùng kem tươi mềm mượt, để lại dư vị nhẹ nhàng và đáng nhớ.",
        46: "Mixed Berry Cake là bản giao hưởng của nhiều loại quả mọng với sắc màu quyến rũ và hương vị phong phú. Lớp kem béo nhẹ kết hợp cùng cốt bánh mềm xốp, tạo nên một tuyệt phẩm hài hòa giữa vị ngọt và nét chua thanh.",
        47: "Peach Cream Cake mang hương đào dịu ngọt cùng sắc màu nhẹ nhàng đầy thanh lịch. Từng lớp kem mềm mượt hòa quyện với cốt bánh thơm xốp, đem đến cảm giác thưởng thức tinh tế như một buổi tiệc trà tao nhã.",
        48: "Orange Fresh Cake gây ấn tượng bởi hương cam tươi thanh mát và sắc vàng rạng rỡ. Vị chua dịu kết hợp cùng lớp kem mềm nhẹ, tạo nên một chiếc bánh cân bằng hương vị và đầy sức sống.",
        49: "Grape Cream Cake được tô điểm bằng những trái nho tươi căng mọng, mang vẻ đẹp trang nhã và tinh tế. Lớp kem mềm mịn kết hợp cùng cốt bánh bông xốp tạo nên dư vị ngọt dịu, thanh tao.",
        50: "Passion Fruit Cake mang hương chanh dây nồng nàn cùng vị chua ngọt đặc trưng đầy cuốn hút. Cốt bánh mềm mại kết hợp với lớp kem dịu nhẹ, tạo nên trải nghiệm thưởng thức tươi mới và sang trọng.",

        // BÔNG LAN TRỨNG MUỐI: 51 - 60
        51: "Bông Lan Trứng Muối Classic là sự kết hợp hài hòa giữa cốt bánh vàng óng mềm xốp và sốt trứng muối béo thơm. Hương vị mặn ngọt cân bằng cùng kết cấu nhẹ nhàng tạo nên món bánh cổ điển được nhiều thực khách yêu mến.",
        52: "Bông Lan Chà Bông mang đến sự hòa quyện hấp dẫn giữa cốt bánh bông mềm, chà bông tơi mịn và lớp sốt đậm đà. Mỗi thành phần được kết hợp hài hòa, tạo nên hương vị phong phú nhưng vẫn giữ được nét tinh tế.",
        53: "Bông Lan Phô Mai chinh phục thực khách bằng cốt bánh mềm mịn kết hợp cùng vị phô mai béo thơm. Hương vị đậm đà nhưng không quá nặng, đem đến trải nghiệm thưởng thức đầy quyến rũ cho những người yêu bánh mặn.",
        54: "Bông Lan Sốt Dầu Trứng sở hữu sắc vàng hấp dẫn cùng lớp sốt dầu trứng óng mượt phủ bên trên. Cốt bánh nhẹ xốp hòa quyện với vị béo thơm đặc trưng, tạo nên món bánh đậm vị và đầy lôi cuốn.",
        55: "Bông Lan Trứng Muối Mini mang kích thước nhỏ nhắn nhưng vẫn giữ trọn hương vị đặc trưng đầy hấp dẫn. Cốt bánh mềm xốp kết hợp cùng sốt béo thơm và trứng muối, thích hợp cho những buổi thưởng trà thanh nhã.",
        56: "Bông Lan Trứng Muối Đặc Biệt là sự kết hợp phong phú giữa cốt bánh mềm, trứng muối đậm vị và lớp sốt béo mượt. Từng tầng hương vị được cân chỉnh hài hòa, tạo nên lựa chọn dành cho những thực khách yêu thích sự đậm đà.",
        57: "Bông Lan Rong Biển mang nét biến tấu độc đáo với hương rong biển đặc trưng kết hợp cùng cốt bánh mềm nhẹ. Sự hòa quyện giữa các nguyên liệu tạo nên phong vị mới lạ, tinh tế và đầy cuốn hút.",
        58: "Bông Lan Phô Mai Tan Chảy ẩn chứa phần nhân phô mai mềm béo bên trong lớp cốt bánh vàng ươm. Khi thưởng thức, vị phô mai lan tỏa hòa quyện cùng kết cấu bông xốp, tạo nên trải nghiệm đầy mê hoặc.",
        59: "Bông Lan Sốt Trứng Muối gây thương nhớ với lớp sốt trứng muối vàng óng, béo thơm và đậm đà. Phần cốt bánh mềm mại cân bằng hương vị, mang đến món bánh hấp dẫn cho những buổi gặp gỡ thân mật.",
        60: "Bông Lan Chà Bông Phô Mai là sự kết hợp tinh tế giữa chà bông thơm mặn, phô mai béo nhẹ và cốt bánh mềm xốp. Sự cân bằng giữa các tầng hương vị tạo nên món bánh đậm đà nhưng vẫn vô cùng hài hòa.",

        // BÁNH CHOCOLATE: 61 - 70
        61: "Dark Chocolate Cake dành cho những thực khách say mê vị cacao nguyên bản và sâu lắng. Lớp kem mềm mượt hòa quyện cùng cốt bánh ẩm đậm vị, tạo nên một tuyệt phẩm chocolate mang phong thái cổ điển và sang trọng.",
        62: "Chocolate Fudge Cake nổi bật với kết cấu ẩm mềm cùng hương chocolate ngọt ngào đầy quyến rũ. Từng lớp bánh đậm đà hòa quyện với kem mịn, đem đến cảm giác thưởng thức trọn vẹn và đầy lưu luyến.",
        63: "Chocolate Ganache Cake được phủ lớp ganache chocolate bóng mượt, tạo nên diện mạo sang trọng và đầy mê hoặc. Hương cacao đậm đà kết hợp cùng cốt bánh mềm ẩm, mang đến dư vị tinh tế cho những tâm hồn sành điệu.",
        64: "Triple Chocolate Cake là tuyệt phẩm dành cho những tín đồ chocolate với sự kết hợp của ba tầng hương vị đặc sắc. Từ cốt bánh mềm ẩm đến lớp kem mượt mà, mỗi tầng đều góp phần tạo nên trải nghiệm đậm đà và khó quên.",
        65: "Chocolate Oreo Cake kết hợp hương cacao nồng nàn cùng vị bánh quy Oreo giòn thơm đặc trưng. Sự hòa quyện giữa lớp kem mềm mịn và chút giòn tan tạo nên một chiếc bánh hiện đại, tinh tế và đầy hấp dẫn.",
        66: "Chocolate Brownie Cake mang phong vị chocolate đậm sâu với kết cấu brownie ẩm mềm đặc trưng. Hương cacao quyến rũ kết hợp cùng vị ngọt vừa phải, đem đến trải nghiệm thưởng thức đầy cá tính và sang trọng.",
        67: "Chocolate Truffle Cake sở hữu lớp kem chocolate béo mịn cùng hương cacao nồng nàn đầy lôi cuốn. Từng tầng bánh được kết hợp hài hòa, tạo nên một tuyệt phẩm mang vẻ đẹp tinh tế và dư vị khó phai.",
        68: "Chocolate Hazelnut Cake là sự kết hợp đầy tinh tế giữa chocolate đậm vị và hạt phỉ bùi thơm. Lớp kem mềm mượt cùng cốt bánh ẩm nhẹ tạo nên sự cân bằng hoàn hảo giữa vị ngọt, béo và hương hạt đặc trưng.",
        69: "Chocolate Almond Cake gây ấn tượng với sự kết hợp giữa chocolate mềm mịn và hạnh nhân giòn bùi. Hương cacao sâu lắng hòa quyện cùng vị hạt thơm nhẹ, tạo nên món bánh thanh lịch dành cho những thực khách yêu thích sự tinh tế.",
        70: "Chocolate Lava Cake ẩn chứa phần nhân chocolate tan chảy đầy quyến rũ bên trong lớp bánh mềm ấm. Hương cacao đậm đà lan tỏa trong từng miếng bánh, mang đến trải nghiệm thưởng thức sang trọng và khó quên.",

        // BÁNH MATCHA: 71 - 80
        71: "Matcha Green Tea Cake tôn vinh hương trà xanh thanh tao với sắc xanh dịu mắt và đầy trang nhã. Vị matcha hơi đắng nhẹ hòa quyện cùng lớp kem mềm mượt, tạo nên dư vị cân bằng và tinh tế.",
        72: "Matcha Strawberry Cake là sự kết hợp duyên dáng giữa hương trà xanh trầm lắng và dâu tây tươi chua ngọt. Cốt bánh mềm mại cùng lớp kem dịu nhẹ tạo nên bản hòa quyện hương vị đầy thanh lịch.",
        73: "Matcha Red Bean Cake kết hợp vị trà xanh đặc trưng cùng đậu đỏ bùi ngọt, tạo nên phong vị Á Đông tinh tế. Từng lớp bánh mềm mịn hòa quyện hài hòa, mang đến trải nghiệm thưởng thức nhẹ nhàng nhưng đầy cuốn hút.",
        74: "Matcha White Chocolate là sự giao thoa tinh tế giữa vị trà xanh thanh nhẹ và chocolate trắng béo dịu. Sự cân bằng giữa chút đắng đặc trưng và vị ngọt mượt mà tạo nên món bánh mang phong thái hiện đại, sang trọng.",
        75: "Matcha Mousse Cake sở hữu kết cấu mousse mềm mịn cùng hương trà xanh thanh tao. Vị matcha dịu nhẹ hòa quyện trong từng lớp bánh, tạo nên món tráng miệng tinh tế dành cho những buổi thưởng trà đầy phong cách.",
        76: "Matcha Tiramisu mang đến nét biến tấu độc đáo của món tráng miệng Ý kinh điển với hương trà xanh Nhật Bản. Lớp kem mượt mà kết hợp cùng vị matcha thanh dịu, tạo nên dư vị mới lạ và đầy quyến rũ.",
        77: "Matcha Cream Cake nổi bật với lớp kem trà xanh mềm mượt cùng hương thơm dịu dàng đặc trưng. Cốt bánh bông xốp hòa quyện cùng vị matcha thanh nhẹ, tạo nên tuyệt phẩm cân bằng giữa sự ngọt ngào và tinh tế.",
        78: "Matcha Oreo Cake kết hợp hương trà xanh thanh tao cùng bánh quy Oreo giòn thơm đầy thú vị. Lớp kem mềm mịn cân bằng vị đắng nhẹ của matcha, tạo nên món bánh hiện đại với phong vị riêng biệt.",
        79: "Matcha Coconut Cake là sự hòa quyện độc đáo giữa trà xanh thanh nhẹ và hương dừa béo dịu. Kết cấu bánh mềm mịn cùng dư vị thơm ngọt tinh tế đem đến trải nghiệm thưởng thức đầy thư thái.",
        80: "Matcha Almond Cake kết hợp hương trà xanh dịu nhẹ với vị hạnh nhân bùi giòn đầy quyến rũ. Từng thành phần được cân chỉnh hài hòa, tạo nên món bánh thanh lịch dành cho những thực khách yêu thích phong vị tinh tế.",

        // BÁNH GIÁNG SINH: 81 - 90
        81: "Christmas Red Velvet mang sắc đỏ nhung quyến rũ, hòa cùng không khí lễ hội ấm áp và sang trọng. Cốt bánh mềm ẩm kết hợp cùng lớp kem phô mai mượt mà, tạo nên tuyệt phẩm dành cho những buổi tiệc Giáng sinh đáng nhớ.",
        82: "Christmas Strawberry Cake được trang trí với những trái dâu tươi mọng, gợi lên vẻ đẹp rực rỡ của mùa lễ hội. Lớp kem mềm mịn cùng vị dâu chua ngọt thanh tao tạo nên món bánh ngọt ngào và đầy tinh tế.",
        83: "Snow White Christmas Cake tái hiện vẻ đẹp tinh khôi của mùa đông qua sắc trắng thanh khiết và trang nhã. Cốt bánh mềm xốp kết hợp cùng kem tươi dịu nhẹ, mang đến cảm giác thưởng thức nhẹ nhàng trong những ngày lễ an lành.",
        84: "Christmas Chocolate Cake mang hương cacao đậm đà cùng diện mạo ấm áp, sang trọng cho mùa Giáng sinh. Từng lớp bánh mềm mịn hòa quyện với kem chocolate béo nhẹ, tạo nên dư vị ngọt ngào và đầy cuốn hút.",
        85: "Christmas Tree Cake gây ấn tượng với tạo hình cây thông độc đáo, mang trọn tinh thần rộn ràng của mùa lễ hội. Hương vị bánh mềm thơm kết hợp cùng lớp kem ngọt dịu, tạo nên món quà Giáng sinh vừa duyên dáng vừa đáng nhớ.",
        86: "Santa Claus Cake mang hình ảnh ông già Noel vui nhộn được thể hiện qua những chi tiết trang trí tỉ mỉ. Lớp kem mềm mịn cùng cốt bánh thơm xốp tạo nên món bánh ngọt ngào, góp phần làm bừng sáng không khí sum vầy.",
        87: "Christmas Berry Cake kết hợp những loại quả mọng với sắc màu rực rỡ, gợi nhớ vẻ đẹp của mùa đông châu Âu. Vị trái cây chua ngọt hòa quyện cùng kem tươi béo nhẹ, tạo nên một tuyệt phẩm thanh lịch cho bàn tiệc lễ hội.",
        88: "Winter Snow Cake mang cảm hứng từ những miền tuyết trắng với diện mạo tinh khôi và đầy thi vị. Lớp kem mềm mượt cùng cốt bánh nhẹ xốp tạo nên hương vị thanh tao, phù hợp với những buổi tiệc Giáng sinh trang nhã.",
        89: "Christmas Vanilla Cake tỏa hương vanilla dịu dàng, gợi lên cảm giác ấm áp trong mùa lễ hội cuối năm. Cốt bánh bông mềm hòa quyện cùng lớp kem tươi ngọt nhẹ, tạo nên món bánh cổ điển với vẻ đẹp thanh lịch.",
        90: "Christmas Ginger Cake mang hương gừng ấm nồng đặc trưng, gợi nhắc những ngày đông an lành và sum vầy. Vị ngọt dịu hòa quyện cùng hương gia vị tinh tế, tạo nên món bánh độc đáo khép lại mùa lễ hội bằng dư vị khó quên."
    };

    // TỰ ĐỘNG CẬP NHẬT MÔ TẢ CHO 90 SẢN PHẨM
    ds.forEach(function (sp) {
        if (moTaMoi[sp.id]) {
            sp.mota = moTaMoi[sp.id];
        }
    });



    /* =====================================
       2. LƯU DỮ LIỆU SẢN PHẨM
       ĐỂ TRANG CHI TIẾT SỬ DỤNG
    ===================================== */

    window.bfProducts = ds;

    try {
        localStorage.setItem("bfProducts", JSON.stringify(ds));
    } catch (error) {
        console.error("Không thể lưu dữ liệu sản phẩm:", error);
    }


    /* =====================================
       3. LẤY CÁC PHẦN TỬ HTML
    ===================================== */

    const grid = document.getElementById("bf-product-grid");
    const search = document.getElementById("bf-product-search");
    const sort = document.getElementById("bf-product-sort");
    const count = document.getElementById("bf-result-count");
    const pagination = document.getElementById("bf-pagination");
    const noResult = document.getElementById("bf-no-result");
    const toast = document.getElementById("bf-toast");

    const categoryButtons = document.querySelectorAll(".bf-category-btn");

    if (!grid || !search || !sort || !count || !pagination || !noResult) {
        console.error("Thiếu HTML cần thiết cho khu vực sản phẩm.");
        return;
    }


    /* =====================================
       4. BIẾN ĐIỀU KHIỂN
    ===================================== */

    let selectedCategory = "all";
    let currentPage = 1;

    const productsPerPage = 12;


    /* =====================================
       5. ĐỊNH DẠNG GIÁ
    ===================================== */

    function formatPrice(price) {
        return Number(price).toLocaleString("vi-VN") + "đ";
    }


    /* =====================================
       6. TÊN DANH MỤC
    ===================================== */

    function getCategoryName(category) {

        const names = {
            birthday: "BÁNH SINH NHẬT",
            mousse: "BÁNH MOUSSE",
            bento: "BENTO CAKE",
            fruit: "BÁNH TRÁI CÂY",
            "salted-egg": "BÔNG LAN TRỨNG MUỐI",
            chocolate: "BÁNH CHOCOLATE",
            matcha: "BÁNH MATCHA",
            christmas: "BÁNH GIÁNG SINH"
        };

        return names[category] || "BAKERY FRENCH";
    }


    /* =====================================
       7. TẠO THẺ SẢN PHẨM
    ===================================== */

    function createProductCard(item) {

        return `
            <article class="bf-product-card">

                <div class="bf-product-image">

                    <img
                        src="${item.hinh}"
                        alt="${item.ten}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='img/image-not-found.png';"
                    >

                    <span class="bf-product-label">
                        BAKERY FRENCH
                    </span>

                </div>

                <div class="bf-product-info">

                    <span class="bf-product-category-name">
                        ${getCategoryName(item.loai)}
                    </span>

                    <h3 class="bf-product-title">
                        ${item.ten}
                    </h3>

                    <p class="bf-product-description">
                        ${item.mota}
                    </p>

                    <p class="bf-product-price">
                        ${formatPrice(item.gia)}
                    </p>

                    <div class="bf-product-buttons">

                        <a
                            href="chitietsp.html?id=${item.id}"
                            class="bf-product-detail"
                            data-id="${item.id}">
                            XEM CHI TIẾT
                        </a>

                        <button
                            type="button"
                            class="bf-product-add"
                            data-id="${item.id}">

                            <i class="fa-solid fa-cart-shopping"></i>
                            THÊM VÀO GIỎ

                        </button>

                    </div>

                </div>

            </article>
        `;
    }


    /* =====================================
       8. LỌC VÀ TÌM KIẾM SẢN PHẨM
    ===================================== */

    function getFilteredProducts() {

        const keyword = search.value.trim().toLocaleLowerCase("vi");

        let products = ds.filter(function (item) {

            const matchCategory =
                selectedCategory === "all" ||
                item.loai === selectedCategory;

            const matchKeyword =
                item.ten.toLocaleLowerCase("vi").includes(keyword) ||
                item.mota.toLocaleLowerCase("vi").includes(keyword);

            return matchCategory && matchKeyword;

        });


        switch (sort.value) {

            case "az":
                products.sort(function (a, b) {
                    return a.ten.localeCompare(b.ten, "vi");
                });
                break;

            case "za":
                products.sort(function (a, b) {
                    return b.ten.localeCompare(a.ten, "vi");
                });
                break;

            case "low":
                products.sort(function (a, b) {
                    return a.gia - b.gia;
                });
                break;

            case "high":
                products.sort(function (a, b) {
                    return b.gia - a.gia;
                });
                break;

        }

        return products;
    }


    /* =====================================
       9. CUỘN ĐẾN DANH SÁCH SẢN PHẨM
    ===================================== */

    function scrollToProducts() {

        const productSection = document.getElementById("tat-ca-san-pham");

        if (productSection) {
            productSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    }


    /* =====================================
       10. HIỂN THỊ PHÂN TRANG
    ===================================== */

    function renderPagination(totalPages) {

        pagination.innerHTML = "";

        if (totalPages <= 1) return;


        // NÚT TRANG TRƯỚC
        const previous = document.createElement("button");

        previous.type = "button";
        previous.className = "bf-page-btn";
        previous.textContent = "‹";
        previous.disabled = currentPage === 1;
        previous.setAttribute("aria-label", "Trang trước");

        previous.addEventListener("click", function () {

            if (currentPage > 1) {
                currentPage--;
                renderProducts();
                scrollToProducts();
            }

        });

        pagination.appendChild(previous);


        // CÁC SỐ TRANG
        for (let page = 1; page <= totalPages; page++) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "bf-page-btn";
            button.textContent = page;

            if (page === currentPage) {
                button.classList.add("active");
                button.setAttribute("aria-current", "page");
            }

            button.addEventListener("click", function () {

                currentPage = page;

                renderProducts();
                scrollToProducts();

            });

            pagination.appendChild(button);
        }


        // NÚT TRANG SAU
        const next = document.createElement("button");

        next.type = "button";
        next.className = "bf-page-btn";
        next.textContent = "›";
        next.disabled = currentPage === totalPages;
        next.setAttribute("aria-label", "Trang sau");

        next.addEventListener("click", function () {

            if (currentPage < totalPages) {
                currentPage++;
                renderProducts();
                scrollToProducts();
            }

        });

        pagination.appendChild(next);
    }


    /* =====================================
       11. HIỂN THỊ SẢN PHẨM
    ===================================== */

    function renderProducts() {

        const products = getFilteredProducts();

        const totalPages = Math.ceil(
            products.length / productsPerPage
        );

        if (currentPage > totalPages) {
            currentPage = Math.max(1, totalPages);
        }

        const start = (currentPage - 1) * productsPerPage;

        const currentProducts = products.slice(
            start,
            start + productsPerPage
        );

        count.textContent = products.length;

        grid.innerHTML = currentProducts
            .map(createProductCard)
            .join("");

        grid.style.display = products.length > 0 ? "grid" : "none";

        noResult.style.display = products.length > 0 ? "none" : "block";

        renderPagination(totalPages);
    }


    /* =====================================
       12. LỌC DANH MỤC
    ===================================== */

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            currentPage = 1;

            renderProducts();

        });

    });


    /* =====================================
       13. TÌM KIẾM VÀ SẮP XẾP
    ===================================== */

    search.addEventListener("input", function () {

        currentPage = 1;
        renderProducts();

    });

    sort.addEventListener("change", function () {

        currentPage = 1;
        renderProducts();

    });


    /* =====================================
       14. GIỎ HÀNG
    ===================================== */

    function getCart() {

        try {

            const cart = JSON.parse(
                localStorage.getItem("bfCart")
            );

            return Array.isArray(cart) ? cart : [];

        } catch (error) {

            return [];

        }

    }


    function saveCart(cart) {

        try {

            localStorage.setItem("bfCart", JSON.stringify(cart));

            return true;

        } catch (error) {

            showToast("Không thể lưu giỏ hàng trên trình duyệt!");

            return false;

        }

    }


    function updateCartCount() {

        const cart = getCart();

        const total = cart.reduce(function (sum, item) {

            return sum + Number(item.quantity || 0);

        }, 0);


        const cartCount = document.getElementById("bf-cart-count");
        const menuCount = document.getElementById("so-luong-menu");
        const reopenCount = document.getElementById("bf-cart-reopen-count");


        if (cartCount) {
            cartCount.textContent = total;
        }

        if (menuCount) {
            menuCount.textContent = total;
        }

        if (reopenCount) {
            reopenCount.textContent = total;
        }

    }


    /* =====================================
       15. THÔNG BÁO
    ===================================== */

    let toastTimer;

    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {

            toast.classList.remove("show");

        }, 2200);

    }


    /* =====================================
       16. SỰ KIỆN XEM CHI TIẾT
       VÀ THÊM VÀO GIỎ HÀNG
    ===================================== */

    grid.addEventListener("click", function (event) {

        /* ---------------------------------
           A. NÚT XEM CHI TIẾT
        --------------------------------- */

        const detailButton = event.target.closest(".bf-product-detail");

        if (detailButton) {

            const productId = Number(detailButton.dataset.id);

            const product = ds.find(function (item) {

                return Number(item.id) === productId;

            });

            if (!product) {

                event.preventDefault();

                console.error("Không tìm thấy sản phẩm có ID:", productId);

                return;

            }

            // LƯU TOÀN BỘ DANH SÁCH SẢN PHẨM
            try {

                localStorage.setItem(
                    "bfProducts",
                    JSON.stringify(ds)
                );

            } catch (error) {

                event.preventDefault();

                console.error("Không thể lưu dữ liệu sản phẩm:", error);

                showToast("Không thể mở trang chi tiết sản phẩm!");

                return;

            }

            // ĐỂ THẺ A TỰ CHUYỂN SANG chitietsp.html
            // KHÔNG GỌI window.location.href Ở ĐÂY

            console.log("Đang mở sản phẩm ID:", productId);

            return;
        }


        /* ---------------------------------
           B. NÚT THÊM VÀO GIỎ
        --------------------------------- */

        const button = event.target.closest(".bf-product-add");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const product = ds.find(function (item) {

            return Number(item.id) === productId;

        });

        if (!product) {

            console.error("Không tìm thấy sản phẩm:", productId);

            return;

        }

        const cart = getCart();

        const existingItem = cart.find(function (item) {

            return Number(item.id) === productId;

        });


        if (existingItem) {

            existingItem.quantity =
                Number(existingItem.quantity || 0) + 1;

        } else {

            cart.push({

                id: product.id,
                name: product.ten,
                price: product.gia,
                image: product.hinh,
                quantity: 1

            });

        }


        if (saveCart(cart)) {

            updateCartCount();

            showToast("Đã thêm " + product.ten + " vào giỏ hàng!");

        }

    });


    /* =====================================
       17. KIỂM TRA DỮ LIỆU
    ===================================== */

    console.log("Tổng số sản phẩm:", ds.length);

    if (ds.length !== 90) {

        console.warn("Danh sách sản phẩm không đủ 90 sản phẩm.");

    }


    const duplicateIds = ds.filter(function (item, index, array) {

        return array.findIndex(function (product) {

            return product.id === item.id;

        }) !== index;

    });


    if (duplicateIds.length > 0) {

        console.warn("Có ID sản phẩm bị trùng:", duplicateIds);

    }


    /* =====================================
       18. KHỞI ĐỘNG TRANG
    ===================================== */

    updateCartCount();

    renderProducts();

});
