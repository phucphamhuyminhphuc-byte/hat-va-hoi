// Hạt & Hội — Visual Multi-Page Web App (v2.0)
(function () {
  "use strict";

  const STORAGE_KEY = "hat_va_hoi_mvp_state_v2";

  const INITIAL_CAFES = [
    {
      id: "c1",
      name: "Xưởng Cà Phê Thủ Công Tạ Quang Bửu",
      district: "Hai Bà Trưng – Bách Khoa",
      shortLoc: "104K Tạ Quang Bửu • Cách ĐHBK 350m",
      hours: "07:00 – 22:30",
      priceShort: "35k – 55k",
      priceTier: "mid",
      minPrice: 35000,
      purposes: ["study", "specialty"],
      verified: true,
      photo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
      fullCup: true,
      powerWifi: true,
      deliveryOpen: true,
      hasToppingInfo: true,
      iceBadge: "🧊 Ít đá đầy 90% cốc",
      meters: { taste: 96, quiet: 94, portion: 95 },
      icePolicy: "Chọn ít đá vẫn đầy 90% cốc (bù sữa tươi thanh trùng / cốt cold brew, không bị vơi nửa cốc).",
      ingredients: "100% Arabica Cầu Đất & Fine Robusta Đắk Lắk rang mộc; sữa tươi Đà Lạt.",
      toppings: "Sẵn lớp kem muối trên Bạc xỉu; gọi thêm trân châu cà phê (+7k).",
      deliveryStatus: "Đang mở GrabFood & ShopeeFood (tách đá riêng miễn phí).",
      spaceNotes: "Tầng 2 yên tĩnh chạy deadline, 100% bàn có ổ cắm, Wifi 150Mbps.",
      menu: [
        { item: "Cold Brew Cam Sả Cầu Đất", price: "45.000đ", note: "Ít đá giữ nguyên 320ml cốt" },
        { item: "Bạc Xỉu Kem Muối Rang Vừa", price: "42.000đ", note: "Đã gồm sẵn kem muối biển" },
        { item: "Pour-over V60 Hạt Sơn La", price: "55.000đ", note: "Pha thủ công tại quầy bar" }
      ]
    },
    {
      id: "c2",
      name: "Góc Nhỏ Roastery & Pour-over",
      district: "Hai Bà Trưng – Bách Khoa",
      shortLoc: "58 Lê Thanh Nghị • Quầy Bar V60 mở",
      hours: "07:30 – 22:00",
      priceShort: "40k – 65k",
      priceTier: "mid",
      minPrice: 40000,
      purposes: ["specialty", "study"],
      verified: true,
      photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      fullCup: true,
      powerWifi: true,
      deliveryOpen: true,
      hasToppingInfo: true,
      iceBadge: "🧊 Ghi rõ ml cốt & đá",
      meters: { taste: 98, quiet: 90, portion: 92 },
      icePolicy: "Công khai ml cốt trên menu; gọi ít đá được bù sữa/nước lọc đầy cốc.",
      ingredients: "Hạt rang mới mỗi tuần: Ethiopia Washed, Arabica Điện Biên, Robusta Honey.",
      toppings: "Không dùng siro công nghiệp; thạch cà phê nhà làm (+5k).",
      deliveryStatus: "Đang mở ShopeeFood & Zalo quán.",
      spaceNotes: "Ngồi quầy bar xem Barista rót V60; tầng lửng đọc sách yên tĩnh.",
      menu: [
        { item: "Pour-over V60 Ethiopia", price: "65.000đ", note: "Hương hoa nhài, cam chanh" },
        { item: "Latte Hạt Điện Biên", price: "48.000đ", note: "Ít đá vẫn đầy cốc 300ml" },
        { item: "Phin Fine Robusta Honey", price: "38.000đ", note: "Đậm sô-cô-la, hậu ngọt" }
      ]
    },
    {
      id: "c3",
      name: "Trạm Phin & Học Tập Trần Đại Nghĩa",
      district: "Hai Bà Trưng – Bách Khoa",
      shortLoc: "189 Trần Đại Nghĩa • Sát KTX Kinh Tế",
      hours: "06:45 – 23:00",
      priceShort: "25k – 35k",
      priceTier: "low",
      minPrice: 25000,
      purposes: ["study", "takeaway"],
      verified: true,
      photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      fullCup: false,
      powerWifi: true,
      deliveryOpen: true,
      hasToppingInfo: true,
      iceBadge: "ℹ️ Phin đặc 70% cốc",
      meters: { taste: 88, quiet: 93, portion: 86 },
      icePolicy: "Minh bạch: Phin đong chuẩn 50ml cốt đặc; ít đá cốc ở mức 70% để không loãng vị.",
      ingredients: "Hạt Robusta Buôn Ma Thuột phối 20% Arabica rang mộc, sữa đặc.",
      toppings: "Trân châu trắng (+5k), dừa khô giòn (+5k).",
      deliveryStatus: "Mở GrabFood & BeFood (giao khu Bách – Kinh – Xây 15 phút).",
      spaceNotes: "Bàn dài họp nhóm 6–8 người, đèn vàng dịu mắt, giá sinh viên.",
      menu: [
        { item: "Nâu Đá Phin Truyền Thống", price: "28.000đ", note: "Đậm vị, tỉnh táo học sáng" },
        { item: "Cà Phê Cốt Dừa Đá Xay", price: "35.000đ", note: "Gồm sẵn dừa khô giòn" }
      ]
    },
    {
      id: "c4",
      name: "Lò Rang Hạt Việt Đặng Văn Ngữ",
      district: "Đống Đa",
      shortLoc: "24 Ngõ 4C Đặng Văn Ngữ • Sân vườn",
      hours: "08:00 – 22:30",
      priceShort: "45k – 60k",
      priceTier: "mid",
      minPrice: 45000,
      purposes: ["hangout", "specialty"],
      verified: true,
      photo: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      fullCup: true,
      powerWifi: true,
      deliveryOpen: false,
      hasToppingInfo: true,
      iceBadge: "🧊 Ít đá đầy 90% cốc",
      meters: { taste: 95, quiet: 84, portion: 94 },
      icePolicy: "Gọi ít đá cốc vẫn đầy 90% (cân chỉnh sữa hạt Oatside / sữa tươi).",
      ingredients: "Hạt Việt sơ chế Natural & sữa yến mạch Oatside thân thiện dạ dày.",
      toppings: "Có sẵn lát mơ má đào ngâm thủ công trên dòng Cold Brew.",
      deliveryStatus: "Chỉ phục vụ tại quán để giữ chất lượng lớp bọt mịn.",
      spaceNotes: "Sân vườn rợp cây xanh quanh hồ Đắc Di, hợp gặp gỡ cuối tuần.",
      menu: [
        { item: "Oatmilk Latte Hạt Sơn La", price: "55.000đ", note: "Sữa hạt Oatside thơm béo" },
        { item: "Cold Brew Mơ Má Đào", price: "52.000đ", note: "Gồm sẵn mơ ngâm Tây Bắc" }
      ]
    },
    {
      id: "c5",
      name: "Hương Cầu Đất Specialty Hàng Hành",
      district: "Hoàn Kiếm",
      shortLoc: "19 Hàng Hành • Ban công Phố Cổ",
      hours: "07:30 – 21:30",
      priceShort: "60k – 85k",
      priceTier: "high",
      minPrice: 60000,
      purposes: ["specialty", "hangout"],
      verified: true,
      photo: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
      fullCup: true,
      powerWifi: false,
      deliveryOpen: true,
      hasToppingInfo: true,
      iceBadge: "🧊 Tách đá viên già riêng",
      meters: { taste: 99, quiet: 82, portion: 93 },
      icePolicy: "Phục vụ kèm đá viên già lâu tan để khách tự chỉnh mức lạnh.",
      ingredients: "Hạt Specialty SCA 84+ từ Cầu Đất, Kenya và Colombia.",
      toppings: "Kem trứng đánh tươi mỗi sáng, không tanh.",
      deliveryStatus: "Đang mở GrabFood (cốc giữ nhiệt 2 lớp).",
      spaceNotes: "View phố cổ cực đẹp; cuối tuần hạn chế dùng laptop lâu.",
      menu: [
        { item: "Cà Phê Trứng Arabica", price: "60.000đ", note: "Kem trứng mịn như tiramisu" },
        { item: "Hand-brew Kenya AA", price: "85.000đ", note: "Hương quả mọng đỏ" }
      ]
    },
    {
      id: "c6",
      name: "Tĩnh Cà Phê & Sách Quảng An",
      district: "Tây Hồ",
      shortLoc: "42 Quảng An • View mặt Hồ Tây",
      hours: "08:00 – 22:00",
      priceShort: "45k – 65k",
      priceTier: "mid",
      minPrice: 45000,
      purposes: ["study", "hangout"],
      verified: true,
      photo: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80",
      fullCup: true,
      powerWifi: true,
      deliveryOpen: false,
      hasToppingInfo: true,
      iceBadge: "🧊 Đong chuẩn 350ml đầy",
      meters: { taste: 92, quiet: 98, portion: 91 },
      icePolicy: "Ít đá vẫn đầy 90% cốc 350ml tiêu chuẩn.",
      ingredients: "Arabica rang sáng – vừa, bánh sừng bò bơ Pháp nướng tại chỗ.",
      toppings: "Kem phô mai mặn (+12k), thạch thảo mộc (+8k).",
      deliveryStatus: "Phục vụ tại quán & mang đi trực tiếp.",
      spaceNotes: "Không gian tĩnh lặng nhìn thẳng ra Hồ Tây, có tủ sách cà phê.",
      menu: [
        { item: "Americano Hương Hoa Bưởi", price: "50.000đ", note: "Thanh mát, 0 calo đường" },
        { item: "Matcha Espresso Fusion", price: "58.000đ", note: "2 tầng trà Uji & espresso" }
      ]
    },
    {
      id: "c7",
      name: "Mộc Study Hub & Cold Brew",
      district: "Cầu Giấy",
      shortLoc: "86 Trần Thái Tông • Mở tới 23:30",
      hours: "07:00 – 23:30",
      priceShort: "35k – 55k",
      priceTier: "mid",
      minPrice: 35000,
      purposes: ["study", "takeaway"],
      verified: true,
      photo: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
      fullCup: true,
      powerWifi: true,
      deliveryOpen: true,
      hasToppingInfo: true,
      iceBadge: "🧊 Không đá vẫn đầy 330ml",
      meters: { taste: 91, quiet: 95, portion: 97 },
      icePolicy: "Ít đá hoặc không đá vẫn đong đủ 330ml đầy cốc.",
      ingredients: "Blend 70% Arabica / 30% Robusta cân bằng, sữa tươi Meiji.",
      toppings: "Món Latte Sương Sáo đã có sẵn topping sương sáo nhà nấu.",
      deliveryStatus: "Mở trên GrabFood, ShopeeFood & BeFood.",
      spaceNotes: "Có phòng họp nhóm kính cách âm 4–6 người miễn phí đặt trước.",
      menu: [
        { item: "Latte Sương Sáo Ít Ngọt", price: "45.000đ", note: "Có sẵn topping sương sáo" },
        { item: "Cold Brew Nguyên Bản", price: "42.000đ", note: "Đầy 330ml kể cả không đá" }
      ]
    },
    {
      id: "c8",
      name: "Kiosk Phin Nhanh Cổng Parabol",
      district: "Hai Bà Trưng – Bách Khoa",
      shortLoc: "Ki-ốt 12 Giải Phóng • Lấy món 60 giây",
      hours: "06:30 – 19:30",
      priceShort: "20k – 32k",
      priceTier: "low",
      minPrice: 20000,
      purposes: ["takeaway"],
      verified: false,
      photo: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
      fullCup: true,
      powerWifi: false,
      deliveryOpen: true,
      hasToppingInfo: true,
      iceBadge: "🧊 Ít đá bù sữa đầy 90%",
      meters: { taste: 89, quiet: 70, portion: 94 },
      icePolicy: "Bạc xỉu & Sữa tươi cà phê gọi ít đá được bù sữa tươi đầy 90% cốc.",
      ingredients: "Hạt Đắk Lắk rang mộc 100%, xay trực tiếp mỗi sáng trước kíp học.",
      toppings: "Kem muối (+6k), trân châu đường đen (+5k).",
      deliveryStatus: "Đang mở ShopeeFood — giao cực nhanh quanh Bách Khoa.",
      spaceNotes: "Quầy Kiosk mang đi nhanh cho sinh viên vào tiết 1 lúc 6h45.",
      menu: [
        { item: "Sữa Tươi Cà Phê Kem Muối", price: "28.000đ", note: "Best-seller sáng sớm" },
        { item: "Đen Đá Rang Mộc", price: "20.000đ", note: "Nguyên chất không tẩm bơ" }
      ]
    }
  ];

  const INITIAL_REVIEWS = [
    {
      id: "r1",
      cafeId: "c1",
      author: "Minh Quân",
      role: "SV K68 ĐHBK",
      drink: "Cold Brew Cam Sả (ít đá)",
      rating: 5,
      date: "11/12/2026",
      sponsored: false,
      helpful: 19,
      tags: ["Ít đá vẫn đầy cốc", "Học bài yên tĩnh", "Ổ cắm & Wifi tốt"],
      content: "Gọi ít đá cốc vẫn đầy 90% chứ không bị lưng cốc tụt mood. Tầng 2 yên tĩnh, ổ cắm ngay từng bàn chạy đồ án cực sướng."
    },
    {
      id: "r2",
      cafeId: "c2",
      author: "Thu Hà",
      role: "Top Reviewer",
      drink: "Pour-over V60 Ethiopia",
      rating: 5,
      date: "10/12/2026",
      sponsored: false,
      helpful: 14,
      tags: ["Hạt rang thơm rõ vị", "Rõ nguyên liệu & topping"],
      content: "Barista nhiệt tình chỉ cho người mới ngửi hương hạt khô trước khi pha. Vị cam chanh thanh sạch, không hề đắng khét!"
    },
    {
      id: "r3",
      cafeId: "c7",
      author: "Ngọc Linh",
      role: "Freelancer",
      drink: "Latte Sương Sáo Ít Ngọt",
      rating: 5,
      date: "09/12/2026",
      sponsored: false,
      helpful: 11,
      tags: ["Ít đá vẫn đầy cốc", "Ổ cắm & Wifi tốt", "Rõ nguyên liệu & topping"],
      content: "Web ghi sẵn món này đã có topping sương sáo nên đặt ShopeeFood không bị mua trùng. Wifi nhanh, mở tận 23h30."
    },
    {
      id: "r4",
      cafeId: "c4",
      author: "Lò Rang Hạt Việt",
      role: "Đối tác xác thực",
      drink: "Hạt Arabica Sơn La Vụ Mới",
      rating: 5,
      date: "08/12/2026",
      sponsored: true,
      helpful: 6,
      tags: ["Hạt rang thơm rõ vị"],
      content: "[Giới thiệu gắn nhãn Tài trợ — Tách khỏi điểm sao] Mời thành viên Hạt & Hội ghé thử nếm miễn phí mẻ hạt Sơn La thu hoạch tháng 12."
    }
  ];

  const ARTICLES = [
    {
      id: "a1",
      level: "Cấp 1: Nhập môn",
      readTime: "3 phút",
      photo: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=700&q=80",
      title: "Phân biệt nhanh Arabica, Robusta & Fine Robusta Việt Nam",
      summary: "30 giây nắm rõ gu đậm truyền thống vs chua thanh hương hoa quả để gọi món không bao giờ sai.",
      body: `<p><strong>1. Robusta truyền thống &amp; Fine Robusta:</strong> Giàu caffeine (2,2%), vị đậm dày, hương sô-cô-la &amp; hạt dẻ. Khi thu hái chín 100% (Fine Robusta), vị đắng êm và hậu ngọt rất sâu.</p>
             <p><strong>2. Arabica (Cầu Đất, Sơn La):</strong> Caffeine nhẹ bằng một nửa, thơm hương hoa và trái cây cam chanh, chua thanh dễ chịu — cực hợp pha Cold Brew và V60.</p>`
    },
    {
      id: "a2",
      level: "Cấp 1: Nhập môn",
      readTime: "3 phút",
      photo: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",
      title: "Giải mã Menu Specialty: Espresso, Latte, Cold Brew & V60",
      summary: "Đọc hiểu toàn bộ tên đồ uống tiếng Anh trên bảng menu chỉ qua một sơ đồ ngắn gọn.",
      body: `<p><strong>• Americano:</strong> Espresso thêm nước — thơm nhẹ, uống cả ngày không ngấy.<br/>
             <strong>• Latte vs Cappuccino:</strong> Đều là Espresso + sữa tươi, Latte nhiều sữa mịn còn Cappuccino dày bọt.<br/>
             <strong>• Cold Brew:</strong> Ủ nước mát 16–18 giờ trong tủ lạnh, vị ngọt dịu êm bụng.<br/>
             <strong>• Pour-over V60:</strong> Rót tay qua giấy lọc giữ hương vị trong trẻo như trà hoa quả.</p>`
    },
    {
      id: "a3",
      level: "Cấp 2: Hiểu hạt & Dụng cụ",
      readTime: "4 phút",
      photo: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80",
      title: "Combo tự pha tại nhà dưới 500k cho sinh viên: Bền, gọn, ngon",
      summary: "Chọn đúng dụng cụ thiết yếu (cân tiểu ly, bình Cold Brew, phễu V60 nhựa), không tốn tiền mua thừa.",
      body: `<p><strong>Gói 150k (Đậm đà):</strong> Phin nhôm Anode + cân tiểu ly điện tử 80k đong chuẩn tỷ lệ.<br/>
             <strong>Gói 250k (Tiện lợi):</strong> Bình thủy tinh ủ Cold Brew 1 lít trong tủ lạnh dùng 3 ngày.<br/>
             <strong>Gói 480k (Trải nghiệm hương):</strong> Phễu nhựa Hario V60 01 + giấy lọc + cối xay tay lưỡi thép cơ bản.</p>`
    },
    {
      id: "a4",
      level: "Cấp 2: Hiểu hạt & Dụng cụ",
      readTime: "4 phút",
      photo: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=700&q=80",
      title: "3 mức độ rang Light – Medium – Dark ảnh hưởng hương vị ra sao?",
      summary: "Nhìn màu hạt đoán ngay độ chua, độ ngọt caramel và cách pha phù hợp nhất.",
      body: `<p><strong>• Light Roast (Rang sáng):</strong> Sáng màu, giữ trọn hương hoa quả và vị chua thanh cho V60.<br/>
             <strong>• Medium Roast (Rang vừa):</strong> Ngọt caramel, cân bằng hoàn hảo cho Cold Brew và máy Espresso.<br/>
             <strong>• Medium-Dark (Rang đậm vừa):</strong> Đậm sô-cô-la, quyện tuyệt hảo với sữa đặc pha Phin Việt Nam.</p>`
    },
    {
      id: "a5",
      level: "Cấp 3: Chiết xuất sâu",
      readTime: "5 phút",
      photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80",
      title: "Công thức vàng 1:15 khi rót V60 & cách sửa lỗi chua gắt / đắng khô",
      summary: "Nắm quy tắc chỉnh cỡ xay và nhiệt độ nước (90–93°C) để mẻ pha nào cũng tròn vị.",
      body: `<p><strong>Tỷ lệ chuẩn:</strong> 15g cà phê : 225ml nước ở 92°C (Ủ nở 45ml trong 30 giây đầu).<br/>
             <strong>Nếu quá chua nhạt:</strong> Xay mịn hơn 1 nấc hoặc tăng nhiệt lên 93°C.<br/>
             <strong>Nếu đắng chát cổ:</strong> Xay thô hơn và hạ nhiệt xuống 89–90°C.</p>`
    },
    {
      id: "a6",
      level: "Cấp 3: Chiết xuất sâu",
      readTime: "5 phút",
      photo: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80",
      title: "Sơ chế Washed, Natural và Honey tạo ra mùi trái cây thế nào?",
      summary: "Bí mật đằng sau hương mít chín, dâu tây hay hoa nhài hoàn toàn tự nhiên không hương liệu.",
      body: `<p><strong>• Washed (Ướt):</strong> Lên men rửa sạch nhầy — vị trong trẻo, thanh khiết.<br/>
             <strong>• Natural (Khô tự nhiên):</strong> Phơi nguyên quả chín — thơm nồng hương trái cây nhiệt đới.<br/>
             <strong>• Honey (Mật ong):</strong> Giữ lớp đường thịt quả — ngọt dịu, body mượt mà.</p>`
    }
  ];

  const GLOSSARY = [
    { term: "🫧 Blooming (Ủ nở 30s)", desc: "Rót ít nước nóng đầu tiên để bột cà phê thoát khí CO2, giúp nước ngấm đều hương." },
    { term: "🍊 Acidity (Chua thanh)", desc: "Vị chua sáng tự nhiên như cam, táo của hạt Arabica chín — dấu hiệu hạt chất lượng cao." },
    { term: "🍫 Body (Độ sánh đậm)", desc: "Độ dày của cà phê trong khoang miệng: Phin dày đậm, Pour-over thanh nhẹ như trà." },
    { term: "🏔️ Single Origin", desc: "Hạt từ một vùng trồng duy nhất (VD: Cầu Đất 1600m) thay vì trộn nhiều nguồn." },
    { term: "🥄 Cupping (Thử nếm)", desc: "Buổi nếm đối chiếu nhiều mẫu hạt rang cùng lúc để rèn khứu giác & vị giác." },
    { term: "🇻🇳 Fine Robusta", desc: "Cà phê Vối Việt Nam hái chín 100% đạt chuẩn quốc tế, ngọt hậu không khét." }
  ];

  const INITIAL_QA = [
    {
      id: "q1",
      topic: "📍 Tư vấn chọn quán",
      author: "Đức Anh (K67 ĐHBK)",
      date: "11/12/2026",
      title: "Quanh Bách Khoa quán nào bàn rộng đủ ổ cắm cho 4 người mà gọi ít đá không vơi nửa cốc?",
      detail: "Nhóm mình họp làm báo cáo ĐMST tối nay, ngân sách 35–50k/người.",
      answers: [
        { author: "Minh Quân (Top Reviewer)", text: "Qua 104K Tạ Quang Bửu nhé! Tầng 2 bàn dài có ổ cắm tận nơi, Cold Brew gọi ít đá vẫn đầy 90% cốc.", votes: 14 },
        { author: "Hải Yến", text: "Tiết kiệm hơn (28k) thì qua Trạm Phin 189 Trần Đại Nghĩa mở tới 23h rất rộng.", votes: 6 }
      ]
    },
    {
      id: "q2",
      topic: "⚙️ Dụng cụ & Máy xay",
      author: "Thanh Tùng",
      date: "10/12/2026",
      title: "Tự ủ Cold Brew mang đi học thì mua hạt xay sẵn được không hay bắt buộc mua cối xay?",
      detail: "Mình uống 3–4 bữa/tuần, muốn gọn nhẹ nhất có thể.",
      answers: [
        { author: "Barista Hoàng Vũ", text: "Cold Brew nhờ xưởng rang xay sẵn mức Thô (Coarse) gói 250g dùng 2–3 tuần vẫn rất ngon. Khi nào pha V60 nóng hẵng mua cối xay tay nhé!", votes: 18 }
      ]
    }
  ];

  const INITIAL_EVENTS = [
    {
      id: "e1",
      photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80",
      title: "Workshop: Tự tay rót V60 & Thử nếm 4 vùng hạt Việt",
      date: "CN, 20/12 • 09:00 – 11:30",
      host: "Góc Nhỏ Roastery — 58 Lê Thanh Nghị",
      fee: "Phụ thu hạt 50.000đ",
      spotsLeft: 6,
      joined: false
    },
    {
      id: "e2",
      photo: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80",
      title: "Cupping Mở: Fine Robusta Đắk Lắk vs Arabica Sơn La",
      date: "T7, 26/12 • 14:30 – 16:30",
      host: "Lò Rang Hạt Việt — Đặng Văn Ngữ",
      fee: "Miễn phí 100% thành viên",
      spotsLeft: 4,
      joined: false
    },
    {
      id: "e3",
      photo: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80",
      title: "Pha Cold Brew ngon tại KTX chỉ 12.000đ/ly",
      date: "CN, 03/01 • 15:00 – 17:00",
      host: "Xưởng Cà Phê — 104K Tạ Quang Bửu",
      fee: "Gọi 1 đồ uống bất kỳ",
      spotsLeft: 9,
      joined: false
    }
  ];

  const INITIAL_BREW_LOGS = [
    {
      id: "b1",
      bean: "Arabica Cầu Đất Washed — Rang vừa",
      method: "Pour-over V60",
      dose: 15,
      water: 225,
      temp: 92,
      time: "2p25s",
      notes: "Hương cam vàng thanh sạch, hậu ngọt trà đen."
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      savedCafes: ["c1", "c2"],
      savedArticles: ["a1"],
      reviews: INITIAL_REVIEWS,
      myReviewCount: 0,
      qa: INITIAL_QA,
      brewLogs: INITIAL_BREW_LOGS,
      events: INITIAL_EVENTS
    };
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toastMsg");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getCafeStats(cafeId) {
    const indep = state.reviews.filter((r) => r.cafeId === cafeId && !r.sponsored);
    const baseCount = 14;
    const sum = 4.7 * baseCount + indep.reduce((acc, r) => acc + Number(r.rating), 0);
    const total = baseCount + indep.length;
    return {
      avg: (sum / total).toFixed(1).replace(".", ","),
      avgNum: sum / total,
      count: total
    };
  }

  // TRUE MULTI-PAGE ROUTER
  const VALID_PAGES = ["home", "explore", "reviews", "knowledge", "qa", "brewlog", "saved"];
  function navigateTo(pageName, skipHash) {
    const target = VALID_PAGES.includes(pageName) ? pageName : "home";
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === target);
    });
    document.querySelectorAll(".page-view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === "page-" + target);
    });
    if (!skipHash && window.location.hash !== "#" + target) {
      history.pushState(null, "", "#" + target);
    }
    if (target === "saved") renderSavedTab();
    if (target === "reviews") renderReviewsFeed();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.addEventListener("popstate", () => {
    const h = (window.location.hash || "#home").replace("#", "");
    navigateTo(h, true);
  });

  // VISUAL LOW-TEXT CAFE CARD
  function buildCafeCardHtml(cafe) {
    const st = getCafeStats(cafe.id);
    const isSaved = state.savedCafes.includes(cafe.id);
    return `
      <article class="cafe-card">
        <div class="cafe-photo-wrap" data-view-cafe="${cafe.id}">
          <img src="${cafe.photo}" alt="${escapeHtml(cafe.name)}" loading="lazy" />
          <span class="photo-badge-top">📍 ${escapeHtml(cafe.district.replace("Hai Bà Trưng – ", ""))}</span>
          <button type="button" class="heart-btn ${isSaved ? "saved" : ""}" data-save-cafe="${cafe.id}" title="Lưu quán">
            ${isSaved ? "❤️" : "🤍"}
          </button>
          <div class="photo-bottom-bar">
            <span class="score-pill">★ ${st.avg} (${st.count})</span>
            <span class="price-pill">${escapeHtml(cafe.priceShort)}</span>
          </div>
        </div>

        <div class="cafe-card-body">
          <h3 class="cafe-title-link" data-view-cafe="${cafe.id}">${escapeHtml(cafe.name)}</h3>
          <div class="cafe-short-loc">${escapeHtml(cafe.shortLoc)}</div>

          <div class="visual-badges">
            <span class="v-badge green">${escapeHtml(cafe.iceBadge)}</span>
            ${cafe.powerWifi ? '<span class="v-badge">🔌 Đủ ổ cắm</span>' : ""}
            ${cafe.deliveryOpen ? '<span class="v-badge blue">🛵 Giao Online</span>' : ""}
          </div>

          <div class="mini-meters">
            <div class="m-item">
              <span>Hương vị ${cafe.meters.taste}%</span>
              <div class="m-track"><div class="m-fill" style="width:${cafe.meters.taste}%"></div></div>
            </div>
            <div class="m-item">
              <span>Yên tĩnh ${cafe.meters.quiet}%</span>
              <div class="m-track"><div class="m-fill" style="width:${cafe.meters.quiet}%"></div></div>
            </div>
            <div class="m-item">
              <span>Định lượng ${cafe.meters.portion}%</span>
              <div class="m-track"><div class="m-fill" style="width:${cafe.meters.portion}%"></div></div>
            </div>
          </div>

          <button type="button" class="card-cta-btn" data-view-cafe="${cafe.id}">Xem Menu &amp; Minh bạch món →</button>
        </div>
      </article>
    `;
  }

  function renderHomeFeatured() {
    const top3 = INITIAL_CAFES.slice(0, 3);
    document.getElementById("homeFeaturedGrid").innerHTML = top3.map(buildCafeCardHtml).join("");
  }

  function renderExploreCafes() {
    const q = document.getElementById("globalSearchInput").value.trim().toLowerCase();
    const dist = document.getElementById("districtFilter").value;
    const purp = document.getElementById("purposeFilter").value;
    const price = document.getElementById("priceFilter").value;
    const reqFull = document.getElementById("chkFullCup").checked;
    const reqPower = document.getElementById("chkPowerWifi").checked;
    const reqDeliv = document.getElementById("chkDelivery").checked;
    const reqTop = document.getElementById("chkTopping").checked;
    const sortBy = document.getElementById("sortCafesSelect").value;

    let list = INITIAL_CAFES.filter((c) => {
      if (dist !== "all" && c.district !== dist) return false;
      if (purp !== "all" && !c.purposes.includes(purp)) return false;
      if (price !== "all" && c.priceTier !== price) return false;
      if (reqFull && !c.fullCup) return false;
      if (reqPower && !c.powerWifi) return false;
      if (reqDeliv && !c.deliveryOpen) return false;
      if (reqTop && !c.hasToppingInfo) return false;
      if (q) {
        const hay = `${c.name} ${c.district} ${c.shortLoc} ${c.ingredients} ${c.menu.map((m) => m.item).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      const sa = getCafeStats(a.id);
      const sb = getCafeStats(b.id);
      if (sortBy === "priceAsc") return a.minPrice - b.minPrice;
      if (sortBy === "reviews") return sb.count - sa.count;
      return sb.avgNum - sa.avgNum;
    });

    document.getElementById("resultsCountText").textContent = `Hiển thị ${list.length} / ${INITIAL_CAFES.length} quán phù hợp`;
    const grid = document.getElementById("cafeGrid");
    grid.innerHTML = list.length
      ? list.map(buildCafeCardHtml).join("")
      : `<div class="empty-state">Chưa có quán khớp bộ lọc này. Bấm <strong>↺ Đặt lại</strong> để xem tất cả nhé!</div>`;
  }

  // Cafe Detail Modal (Visual Hero + Grid Tiles + Menu)
  function openCafeDetail(cafeId) {
    const cafe = INITIAL_CAFES.find((c) => c.id === cafeId);
    if (!cafe) return;
    const st = getCafeStats(cafe.id);
    const cafeReviews = state.reviews.filter((r) => r.cafeId === cafeId);

    document.getElementById("cafeDetailBody").innerHTML = `
      <div class="modal-hero-img">
        <img src="${cafe.photo}" alt="${escapeHtml(cafe.name)}" />
        <div class="modal-hero-caption">
          <span class="score-pill">★ ${st.avg} (${st.count} đánh giá)</span>
          <h2 style="margin-top:6px;">${escapeHtml(cafe.name)}</h2>
          <div style="font-size:0.86rem;color:#EADFD3;">${escapeHtml(cafe.shortLoc)} • ⏰ ${escapeHtml(cafe.hours)}</div>
        </div>
      </div>

      <div class="modal-inner-pad">
        <div class="info-grid-2">
          <div class="info-tile highlight">
            <strong>🧊 Định lượng khi gọi ít đá</strong>
            <span>${escapeHtml(cafe.icePolicy)}</span>
          </div>
          <div class="info-tile highlight">
            <strong>🥛 Topping &amp; Nguyên liệu</strong>
            <span>${escapeHtml(cafe.toppings)} (${escapeHtml(cafe.ingredients)})</span>
          </div>
          <div class="info-tile">
            <strong>🔌 Không gian &amp; Ổ cắm</strong>
            <span>${escapeHtml(cafe.spaceNotes)}</span>
          </div>
          <div class="info-tile">
            <strong>🛵 Giao hàng Online</strong>
            <span>${escapeHtml(cafe.deliveryStatus)}</span>
          </div>
        </div>

        <h3 style="font-size:1.05rem;margin-bottom:10px;">🍹 Món nổi bật &amp; Ghi chú định lượng</h3>
        <div style="display:grid;gap:8px;margin-bottom:20px;">
          ${cafe.menu
            .map(
              (m) => `
            <div style="display:flex;justify-content:space-between;align-items:center;background:#FAF7F2;padding:10px 14px;border-radius:10px;font-size:0.88rem;">
              <div><strong>${escapeHtml(m.item)}</strong> <span style="color:#6E6259;">• ${escapeHtml(m.note)}</span></div>
              <strong style="color:#C87933;">${escapeHtml(m.price)}</strong>
            </div>`
            )
            .join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h3 style="font-size:1.05rem;">⭐ Review thực tế (${cafeReviews.length})</h3>
          <button type="button" class="btn btn-primary" data-write-for-cafe="${cafe.id}">✍️ Viết Review quán này</button>
        </div>

        <div style="display:grid;gap:10px;">
          ${
            cafeReviews.length === 0
              ? '<div class="empty-state">Hãy là người đầu tiên check-in đánh giá quán này!</div>'
              : cafeReviews
                  .map(
                    (r) => `
                <div class="review-card ${r.sponsored ? "sponsored" : ""}" style="padding:13px;">
                  <div style="display:flex;justify-content:space-between;font-size:0.86rem;">
                    <strong>${escapeHtml(r.author)} • <span style="color:#C87933;">${escapeHtml(r.drink)}</span></strong>
                    <span>${r.sponsored ? "🏷️ Tài trợ" : "⭐".repeat(r.rating)}</span>
                  </div>
                  <p style="font-size:0.87rem;">${escapeHtml(r.content)}</p>
                </div>`
                  )
                  .join("")
          }
        </div>
      </div>
    `;
    document.getElementById("cafeDetailModal").classList.remove("hidden");
  }

  // Visual Reviews Masonry
  let currentReviewTag = "all";
  function renderReviewsFeed() {
    const list = state.reviews.filter((r) => currentReviewTag === "all" || (r.tags || []).includes(currentReviewTag));
    document.getElementById("reviewsFeedList").innerHTML = list
      .map((r) => {
        const cafe = INITIAL_CAFES.find((c) => c.id === r.cafeId) || INITIAL_CAFES[0];
        const initials = r.author.trim().slice(0, 1).toUpperCase();
        return `
          <article class="review-card ${r.sponsored ? "sponsored" : ""}">
            <div class="rev-user-row">
              <div class="avatar-circle">${escapeHtml(initials)}</div>
              <div>
                <strong style="display:block;font-size:0.94rem;">${escapeHtml(r.author)}</strong>
                <span style="font-size:0.76rem;color:#6E6259;">${escapeHtml(r.role || "Thành viên")} • ${escapeHtml(r.date)}</span>
              </div>
              ${
                r.sponsored
                  ? '<span class="sponsored-label">🏷️ Tài trợ (Tách điểm)</span>'
                  : `<span class="stars-gold">${"★".repeat(r.rating)} ${r.rating}/5</span>`
              }
            </div>

            <div class="rev-cafe-thumb" data-view-cafe="${cafe.id}">
              <img src="${cafe.photo}" alt="${escapeHtml(cafe.name)}" />
              <div>
                <strong style="font-size:0.88rem;color:#26160E;display:block;">${escapeHtml(cafe.name)}</strong>
                <span style="font-size:0.8rem;color:#C87933;font-weight:600;">🍹 ${escapeHtml(r.drink)}</span>
              </div>
            </div>

            <p style="font-size:0.9rem;">${escapeHtml(r.content)}</p>

            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;">
              <div class="visual-badges">
                ${(r.tags || []).slice(0, 3).map((t) => `<span class="v-badge green">${escapeHtml(t)}</span>`).join("")}
              </div>
              <button type="button" class="btn-ghost-sm" data-helpful-rev="${r.id}">👍 ${r.helpful || 0}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Visual Magazine Knowledge Cards
  let currentLevel = "all";
  function renderKnowledge() {
    const list = ARTICLES.filter((a) => currentLevel === "all" || a.level === currentLevel);
    document.getElementById("articlesGrid").innerHTML = list
      .map((a) => {
        const saved = state.savedArticles.includes(a.id);
        return `
          <article class="article-card">
            <div class="article-thumb" data-read-article="${a.id}">
              <img src="${a.photo}" alt="${escapeHtml(a.title)}" loading="lazy" />
              <span class="level-float">${escapeHtml(a.level)} • ⏱️ ${escapeHtml(a.readTime)}</span>
              <button type="button" class="heart-btn ${saved ? "saved" : ""}" data-save-article="${a.id}" title="Lưu bài viết">
                ${saved ? "🔖" : "➕"}
              </button>
            </div>
            <div class="article-body">
              <h3 data-read-article="${a.id}">${escapeHtml(a.title)}</h3>
              <p>${escapeHtml(a.summary)}</p>
              <button type="button" class="card-cta-btn" data-read-article="${a.id}">Đọc nhanh →</button>
            </div>
          </article>
        `;
      })
      .join("");

    document.getElementById("glossaryGrid").innerHTML = GLOSSARY.map(
      (g) => `<div class="glossary-item"><strong>${escapeHtml(g.term)}</strong><span>${escapeHtml(g.desc)}</span></div>`
    ).join("");
  }

  function openArticleModal(articleId) {
    const art = ARTICLES.find((a) => a.id === articleId);
    if (!art) return;
    document.getElementById("articleModalBody").innerHTML = `
      <div class="modal-hero-img">
        <img src="${art.photo}" alt="${escapeHtml(art.title)}" />
        <div class="modal-hero-caption">
          <span class="score-pill">${escapeHtml(art.level)} • ${escapeHtml(art.readTime)}</span>
          <h2 style="margin-top:6px;">${escapeHtml(art.title)}</h2>
        </div>
      </div>
      <div class="modal-inner-pad" style="display:grid;gap:12px;font-size:0.96rem;line-height:1.75;">
        ${art.body}
      </div>
    `;
    document.getElementById("articleModal").classList.remove("hidden");
  }

  function openTransparencyRulesModal() {
    document.getElementById("articleModalBody").innerHTML = `
      <div class="modal-inner-pad" style="display:grid;gap:12px;">
        <span class="eyebrow-badge" style="background:#ECFDF5;color:#065F46;justify-self:start;">🛡️ Cam kết cộng đồng Hạt &amp; Hội</span>
        <h2>5 Nguyên tắc Minh bạch Tuyệt đối</h2>
        <div class="info-grid-2" style="margin-top:6px;">
          <div class="info-tile highlight"><strong>1. Không bán điểm sao</strong><span>100% điểm quán tính từ trải nghiệm thật, không xóa review trung thực.</span></div>
          <div class="info-tile highlight"><strong>2. Tách bạch bài Tài trợ</strong><span>Mọi bài hợp tác đều gắn nhãn vàng &amp; tách khỏi bảng xếp hạng.</span></div>
          <div class="info-tile"><strong>3. Minh bạch đá &amp; topping</strong><span>Công khai gọi ít đá đầy hay vơi cốc, nguyên liệu &amp; topping sẵn có.</span></div>
          <div class="info-tile"><strong>4. Bảo vệ người viết</strong><span>Hỗ trợ chế độ Nickname để bạn thoải mái góp ý khách quan.</span></div>
        </div>
      </div>
    `;
    document.getElementById("articleModal").classList.remove("hidden");
  }

  function renderQA() {
    document.getElementById("qaList").innerHTML = state.qa
      .map(
        (q) => `
        <article class="qa-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;">
            <span class="v-badge">${escapeHtml(q.topic)}</span>
            <span style="font-size:0.78rem;color:#6E6259;"><strong>${escapeHtml(q.author)}</strong> • ${escapeHtml(q.date)}</span>
          </div>
          <h3 style="font-size:1.05rem;margin-bottom:4px;">${escapeHtml(q.title)}</h3>
          <p style="font-size:0.87rem;color:#6E6259;">${escapeHtml(q.detail)}</p>
          <div class="qa-answers">
            ${q.answers
              .slice()
              .sort((a, b) => b.votes - a.votes)
              .map(
                (ans, i) => `
                <div class="qa-answer-item">
                  <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
                    <strong style="color:#5A3720;">${i === 0 ? "🏆 Ghim hữu ích — " : ""}${escapeHtml(ans.author)}</strong>
                    <span style="color:#065F46;font-weight:700;font-size:0.78rem;">+${ans.votes} vote</span>
                  </div>
                  <div>${escapeHtml(ans.text)}</div>
                </div>`
              )
              .join("")}
          </div>
          <form class="reply-inline-form" data-reply-qid="${q.id}">
            <input type="text" placeholder="Viết câu trả lời ngắn..." required />
            <button type="submit" class="btn btn-outline">Gửi</button>
          </form>
        </article>`
      )
      .join("");
  }

  function renderBrewAndEvents() {
    document.getElementById("brewLogsList").innerHTML = state.brewLogs
      .map((b) => {
        const ratio = (b.water / b.dose).toFixed(1).replace(".0", "");
        return `
          <div class="brew-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>🫘 ${escapeHtml(b.bean)}</strong>
              <span class="v-badge green">Tỷ lệ 1:${ratio}</span>
            </div>
            <div style="font-size:0.82rem;color:#C87933;font-weight:700;margin-bottom:4px;">
              ${escapeHtml(b.method)} • ${b.dose}g : ${b.water}ml • ${b.temp}°C • ⏱️ ${escapeHtml(b.time)}
            </div>
            <p style="font-size:0.86rem;color:#4B5563;">${escapeHtml(b.notes)}</p>
          </div>`;
      })
      .join("");

    document.getElementById("eventsList").innerHTML = state.events
      .map(
        (ev) => `
        <div class="event-ticket">
          <img src="${ev.photo}" alt="${escapeHtml(ev.title)}" loading="lazy" />
          <div class="event-ticket-body">
            <span style="font-size:0.75rem;font-weight:700;color:#065F46;">📅 ${escapeHtml(ev.date)}</span>
            <h3 style="font-size:0.98rem;">${escapeHtml(ev.title)}</h3>
            <span style="font-size:0.8rem;color:#6E6259;">📍 ${escapeHtml(ev.host)}</span>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;">
              <strong style="font-size:0.8rem;color:#C87933;">${escapeHtml(ev.fee)} (Còn ${ev.spotsLeft} chỗ)</strong>
              <button type="button" class="btn ${ev.joined ? "btn-outline" : "btn-primary"}" style="padding:6px 13px;font-size:0.78rem;" data-join-event="${ev.id}">
                ${ev.joined ? "✓ Đã giữ chỗ" : "Giữ chỗ"}
              </button>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  function updateCounters() {
    document.getElementById("savedCountBadge").textContent = state.savedCafes.length + state.savedArticles.length;
    document.getElementById("statCafes").textContent = INITIAL_CAFES.length;
    const totalRevs = state.reviews.filter((r) => !r.sponsored).length + INITIAL_CAFES.length * 14;
    document.getElementById("statReviews").textContent = totalRevs;
    document.getElementById("countSavedCafes").textContent = state.savedCafes.length;
    document.getElementById("countMyReviews").textContent = state.myReviewCount;
    document.getElementById("countSavedArticles").textContent = state.savedArticles.length;

    if (state.myReviewCount >= 1) {
      document.getElementById("profileBadgeTitle").textContent = "🏆 Huy hiệu: Top Reviewer Uy Tín";
      document.getElementById("profileProgressText").textContent = "Cảm ơn bạn đã đóng góp đánh giá thực tế cho cộng đồng!";
    }
  }

  function renderSavedTab() {
    updateCounters();
    const cafes = INITIAL_CAFES.filter((c) => state.savedCafes.includes(c.id));
    document.getElementById("savedCafesGrid").innerHTML = cafes.length
      ? cafes.map(buildCafeCardHtml).join("")
      : '<div class="empty-state">Chưa có quán nào được lưu. Bấm biểu tượng 🤍 trên ảnh quán để lưu nhé!</div>';

    const arts = ARTICLES.filter((a) => state.savedArticles.includes(a.id));
    document.getElementById("savedArticlesGrid").innerHTML = arts.length
      ? arts
          .map(
            (a) => `
          <article class="article-card">
            <div class="article-thumb" data-read-article="${a.id}">
              <img src="${a.photo}" alt="${escapeHtml(a.title)}" />
              <span class="level-float">${escapeHtml(a.level)}</span>
            </div>
            <div class="article-body">
              <h3 data-read-article="${a.id}">${escapeHtml(a.title)}</h3>
              <button type="button" class="card-cta-btn" data-read-article="${a.id}">Mở đọc →</button>
            </div>
          </article>`
          )
          .join("")
      : '<div class="empty-state">Chưa lưu bài viết nào từ Thư viện.</div>';
  }

  function populateReviewCafeSelect(preId) {
    document.getElementById("revCafeSelect").innerHTML = INITIAL_CAFES.map(
      (c) => `<option value="${c.id}" ${c.id === preId ? "selected" : ""}>${escapeHtml(c.name)}</option>`
    ).join("");
  }

  function bindEvents() {
    // Delegated navigation clicks ([data-nav])
    document.body.addEventListener("click", (e) => {
      const navEl = e.target.closest("[data-nav]");
      if (navEl) {
        e.preventDefault();
        navigateTo(navEl.dataset.nav);
        return;
      }

      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        document.getElementById(closeBtn.dataset.closeModal).classList.add("hidden");
        return;
      }
      if (e.target.classList.contains("modal-backdrop")) {
        e.target.classList.add("hidden");
        return;
      }

      const saveCafeBtn = e.target.closest("[data-save-cafe]");
      if (saveCafeBtn) {
        e.stopPropagation();
        const cid = saveCafeBtn.dataset.saveCafe;
        const idx = state.savedCafes.indexOf(cid);
        if (idx >= 0) {
          state.savedCafes.splice(idx, 1);
          showToast("Đã bỏ lưu quán.");
        } else {
          state.savedCafes.push(cid);
          showToast("❤️ Đã lưu vào bộ sưu tập của bạn!");
        }
        saveState();
        renderHomeFeatured();
        renderExploreCafes();
        renderSavedTab();
        return;
      }

      const viewCafeEl = e.target.closest("[data-view-cafe]");
      if (viewCafeEl) {
        openCafeDetail(viewCafeEl.dataset.viewCafe);
        return;
      }

      const writeForBtn = e.target.closest("[data-write-for-cafe]");
      if (writeForBtn) {
        document.getElementById("cafeDetailModal").classList.add("hidden");
        populateReviewCafeSelect(writeForBtn.dataset.writeForCafe);
        document.getElementById("writeReviewModal").classList.remove("hidden");
        return;
      }

      const saveArtBtn = e.target.closest("[data-save-article]");
      if (saveArtBtn) {
        e.stopPropagation();
        const aid = saveArtBtn.dataset.saveArticle;
        const idx = state.savedArticles.indexOf(aid);
        if (idx >= 0) state.savedArticles.splice(idx, 1);
        else state.savedArticles.push(aid);
        saveState();
        renderKnowledge();
        renderSavedTab();
        showToast(idx >= 0 ? "Đã bỏ lưu bài viết." : "🔖 Đã lưu bài vào Sổ lưu!");
        return;
      }

      const readArtEl = e.target.closest("[data-read-article]");
      if (readArtEl) {
        openArticleModal(readArtEl.dataset.readArticle);
        return;
      }

      const helpBtn = e.target.closest("[data-helpful-rev]");
      if (helpBtn) {
        const rev = state.reviews.find((r) => r.id === helpBtn.dataset.helpfulRev);
        if (rev) {
          rev.helpful = (rev.helpful || 0) + 1;
          saveState();
          renderReviewsFeed();
        }
        return;
      }

      const joinBtn = e.target.closest("[data-join-event]");
      if (joinBtn) {
        const ev = state.events.find((x) => x.id === joinBtn.dataset.joinEvent);
        if (ev) {
          ev.joined = !ev.joined;
          ev.spotsLeft += ev.joined ? -1 : 1;
          saveState();
          renderBrewAndEvents();
          showToast(ev.joined ? "🎟️ Đã giữ chỗ Workshop thành công!" : "Đã hủy đăng ký.");
        }
      }
    });

    // Search from Hero -> switches to Explore page
    const triggerHeroSearch = () => {
      const val = document.getElementById("heroSearchInput").value;
      document.getElementById("globalSearchInput").value = val;
      navigateTo("explore");
      renderExploreCafes();
    };
    document.getElementById("heroSearchBtn").addEventListener("click", triggerHeroSearch);
    document.getElementById("heroSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") triggerHeroSearch();
    });

    // Quick category cards on Home -> jump to Explore with filter pre-applied
    document.querySelectorAll("[data-quick-filter]").forEach((card) => {
      card.addEventListener("click", () => {
        document.getElementById("resetFiltersBtn").click();
        const mode = card.dataset.quickFilter;
        if (mode === "study") document.getElementById("purposeFilter").value = "study";
        if (mode === "fullcup") document.getElementById("chkFullCup").checked = true;
        if (mode === "bachkhoa") document.getElementById("districtFilter").value = "Hai Bà Trưng – Bách Khoa";
        if (mode === "specialty") document.getElementById("purposeFilter").value = "specialty";
        navigateTo("explore");
        renderExploreCafes();
      });
    });

    // Explore page filters
    ["districtFilter", "purposeFilter", "priceFilter", "chkFullCup", "chkPowerWifi", "chkDelivery", "chkTopping", "sortCafesSelect"].forEach((id) => {
      document.getElementById(id).addEventListener("change", renderExploreCafes);
    });
    document.getElementById("globalSearchInput").addEventListener("input", renderExploreCafes);

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
      document.getElementById("globalSearchInput").value = "";
      document.getElementById("heroSearchInput").value = "";
      document.getElementById("districtFilter").value = "all";
      document.getElementById("purposeFilter").value = "all";
      document.getElementById("priceFilter").value = "all";
      ["chkFullCup", "chkPowerWifi", "chkDelivery", "chkTopping"].forEach((id) => {
        document.getElementById(id).checked = false;
      });
      renderExploreCafes();
    });

    // Review filters
    document.querySelectorAll("[data-rtag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentReviewTag = btn.dataset.rtag;
        document.querySelectorAll("[data-rtag]").forEach((b) => b.classList.toggle("active", b === btn));
        renderReviewsFeed();
      });
    });

    // Knowledge level filters
    document.querySelectorAll("[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLevel = btn.dataset.level;
        document.querySelectorAll("[data-level]").forEach((b) => b.classList.toggle("active", b === btn));
        renderKnowledge();
      });
    });

    // Open Modals
    const openRev = () => {
      populateReviewCafeSelect("c1");
      document.getElementById("writeReviewModal").classList.remove("hidden");
    };
    document.getElementById("openWriteReviewBtn").addEventListener("click", openRev);
    document.getElementById("bannerWriteReviewBtn").addEventListener("click", openRev);
    document.getElementById("openRulesBtn").addEventListener("click", openTransparencyRulesModal);

    // Submit Review
    document.getElementById("quickReviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.reviews.unshift({
        id: "r_" + Date.now(),
        cafeId: document.getElementById("revCafeSelect").value,
        author: document.getElementById("revAuthorInput").value.trim() || "Thành viên ẩn danh",
        role: "Check-in thực tế",
        drink: document.getElementById("revDrinkInput").value.trim(),
        rating: Number(document.getElementById("revRatingSelect").value),
        date: "Vừa xong",
        sponsored: false,
        helpful: 1,
        tags: Array.from(document.querySelectorAll("#revQuickTags input:checked")).map((x) => x.value),
        content: document.getElementById("revContentInput").value.trim()
      });
      state.myReviewCount += 1;
      saveState();
      e.target.reset();
      document.getElementById("writeReviewModal").classList.add("hidden");
      renderHomeFeatured();
      renderExploreCafes();
      renderReviewsFeed();
      updateCounters();
      navigateTo("reviews");
      showToast("✨ Đã đăng đánh giá lên bảng tin cộng đồng!");
    });

    // Q&A form
    document.getElementById("toggleAskFormBtn").addEventListener("click", () => {
      document.getElementById("askQuestionForm").classList.toggle("hidden");
    });
    document.getElementById("askQuestionForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.qa.unshift({
        id: "q_" + Date.now(),
        topic: document.getElementById("qaTopic").value,
        author: document.getElementById("qaAuthor").value.trim(),
        date: "Vừa xong",
        title: document.getElementById("qaTitle").value.trim(),
        detail: document.getElementById("qaDetail").value.trim(),
        answers: []
      });
      saveState();
      e.target.reset();
      e.target.classList.add("hidden");
      renderQA();
      showToast("💬 Đã đăng câu hỏi mới!");
    });

    document.body.addEventListener("submit", (e) => {
      if (e.target.matches("[data-reply-qid]")) {
        e.preventDefault();
        const qObj = state.qa.find((x) => x.id === e.target.dataset.replyQid);
        const inp = e.target.querySelector("input");
        if (qObj && inp.value.trim()) {
          qObj.answers.push({ author: "Bạn", text: inp.value.trim(), votes: 1 });
          saveState();
          renderQA();
          showToast("Đã gửi câu trả lời!");
        }
      }
    });

    // Brew log form
    document.getElementById("brewLogForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.brewLogs.unshift({
        id: "b_" + Date.now(),
        bean: document.getElementById("brewBean").value.trim(),
        method: document.getElementById("brewMethod").value,
        dose: Number(document.getElementById("brewDose").value),
        water: Number(document.getElementById("brewWater").value),
        temp: Number(document.getElementById("brewTemp").value),
        time: document.getElementById("brewTime").value.trim(),
        notes: document.getElementById("brewNotes").value.trim()
      });
      saveState();
      document.getElementById("brewBean").value = "";
      document.getElementById("brewNotes").value = "";
      renderBrewAndEvents();
      showToast("🧪 Đã lưu công thức pha!");
    });
  }

  // Init all views
  renderHomeFeatured();
  renderExploreCafes();
  renderReviewsFeed();
  renderKnowledge();
  renderQA();
  renderBrewAndEvents();
  updateCounters();
  bindEvents();

  const initHash = (window.location.hash || "#home").replace("#", "");
  navigateTo(initHash, true);
})();
