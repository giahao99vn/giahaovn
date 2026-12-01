/* ==========================================================
   DANH SÁCH SẢN PHẨM — GiaHao One
   Chiến lược Giai đoạn 1 (60 ngày đầu): Tập trung 100% dòng Nhôm CNC 6061 + In 3D kỹ thuật.
   - cat:      "edc" (phụ kiện EDC) | "desk" (bàn làm việc)
   - tech:     "alu" (Nhôm CNC + In 3D) | "combo" (Combo bán kèm) | "cnc" (Gỗ CNC) | "hybrid" (Đa vật liệu)
   - hidden:   true = tạm ẩn khỏi web, sitemap và JSON-LD (xóa dòng này rồi chạy build.js để mở lại)
   - featured: "a".."e" để hiện trong khối "Nổi bật" (a = ô lớn nhất)
   - Lưu ý: Móc khóa Hình học & Chậu cây Low-poly đã gỡ khỏi danh mục bán lẻ, giữ làm quà tặng kèm trong hộp.
   ========================================================== */
window.PRODUCTS = [
  /* ========================================================
     GIAI ĐOẠN 1 — DÒNG CHỦ LỰC NHÔM CNC 6061 + IN 3D KỸ THUẬT
     ======================================================== */
  {
    id: "op-smartkey", cat: "edc", tech: "alu", image: "assets/products/op_giap_smartkey.jpg", featured: "b",
    colors: ["#ff6a13", "#1d1d1f", "#c0c6d0"],
    price: { vi: "289.000đ", en: "289,000₫" },
    listPrice: { vi: "349.000đ", en: "349,000₫" },
    priceRange: { vi: "289.000đ (3mm) · 309.000đ (4mm Pro) · Tag lẻ 99.000đ", en: "289,000₫ (3mm) · 309,000₫ (4mm Pro) · Tag 99,000₫" },
    priceNote: { vi: "Miễn phí khắc biển số & SĐT", en: "Free plate & phone engraving" },
    variants: [
      { name: { vi: "Bản Tiêu chuẩn (Nhôm 3mm + Lõi TPU + Tag)", en: "Standard (3mm Alu + TPU + Tag)" }, price: { vi: "289.000đ", en: "289,000₫" }, list: { vi: "349.000đ", en: "349,000₫" } },
      { name: { vi: "Bản Pro Heavy-Duty (Nhôm 4mm đầm tay)", en: "Pro Heavy-Duty (4mm solid Alu)" }, price: { vi: "309.000đ", en: "309,000₫" }, list: { vi: "369.000đ", en: "369,000₫" } },
      { name: { vi: "Tag Biển Số & SĐT rời (Khắc 2 mặt)", en: "Standalone Plate & Phone Tag (2-sided)" }, price: { vi: "99.000đ", en: "99,000₫" }, list: { vi: "119.000đ", en: "119,000₫" } }
    ],
    name: { vi: "Ốp Giáp Smartkey Khắc Biển Số", en: "Smartkey CNC Armor & Tag" },
    tagline: { vi: "Giáp nhôm 6061 khung hở không cản sóng, kèm Tag biển số & SĐT.", en: "Open-frame 6061 aluminum armor with zero RF loss and a contact tag." },
    desc: {
      vi: "Kết cấu giáp 3 lớp bảo vệ tối đa chìa khóa Smartkey mà vẫn giữ nguyên tầm bắt sóng nhờ khung viền hở (Skeleton Frame). Lõi đệm TPU 95A chống sốc ôm khít không làm trầy chìa zin, đi kèm Tag nhôm 6061 khắc CNC 2 mặt biển số xe & SĐT khẩn cấp (hỗ trợ Honda, Yamaha, VinFast & ô tô).",
      en: "3-layer CNC armor with an open skeleton frame that preserves full smartkey RF range. A shock-absorbing TPU 95A liner protects the key shell from scratches, paired with a 2-sided engraved license plate & emergency contact tag (Honda, Yamaha, VinFast & cars)."
    },
    material: { vi: "Nhôm 6061-T6 (3–4mm), lõi TPU 95A & ốc inox 304 M3", en: "6061-T6 aluminum (3–4mm), TPU 95A liner & M3 304 steel screws" },
    size: { vi: "Theo mẫu chìa Honda, Yamaha, VinFast, Ô tô · Tag 52 × 22 × 3 mm", en: "Fitted to Honda, Yamaha, VinFast & car keys · Tag 52 × 22 × 3 mm" },
    inBox: { vi: "Giáp nhôm CNC, đệm TPU, 4 trụ đồng M3, Tag 2 mặt, lục giác 2mm & hộp EVA", en: "CNC armor, TPU liner, 4 brass M3 posts, 2-sided tag, 2mm hex & EVA box" }
  },
  {
    id: "vi-co-khi", cat: "edc", tech: "alu", image: "assets/products/vi_co_khi_edc.jpg", featured: "a",
    colors: ["#c8643b", "#1d1d1f", "#2f6fd6", "#9caf88"],
    price: { vi: "Từ 399.000đ", en: "From 399,000₫" },
    listPrice: { vi: "490.000đ", en: "490,000₫" },
    priceRange: { vi: "399.000đ (Bản V4) · 479.000đ (Bản V3 Pro tự phóng)", en: "399,000₫ (V4 Lever) · 479,000₫ (V3 Pro Auto-Pop)" },
    priceNote: { vi: "Miễn phí khắc tên / chữ ký", en: "Free name / signature engraving" },
    variants: [
      { name: { vi: "Bản V4 — Gạt sườn 44° chuẩn cơ khí (đáy kín chống bụi)", en: "V4 — 44° Side Lever mechanism (sealed bottom)" }, price: { vi: "399.000đ", en: "399,000₫" }, list: { vi: "490.000đ", en: "490,000₫" } },
      { name: { vi: "Bản V3 Pro — Ấn nạp & Bấm nút cò tự phóng thẻ", en: "V3 Pro — Press-to-load & Auto-Pop trigger" }, price: { vi: "479.000đ", en: "479,000₫" }, list: { vi: "590.000đ", en: "590,000₫" } }
    ],
    name: { vi: "Ví Cơ Khí Quạt Thẻ", en: "Mechanical Card Wallet" },
    tagline: { vi: "Một thao tác đẩy, 5–6 thẻ xòe quạt gọn gàng. Khắc chữ ký riêng.", en: "One crisp motion fans out 5–6 cards. Custom engraved." },
    desc: {
      vi: "Thiết kế siêu gọn cho túi quần trước với 2 mặt giáp Nhôm 6061-T6 dày 3 mm phay vát cạnh kim cương và khung lõi nhựa sợi Carbon (PA-CF). Hệ má kẹp lò xo nén Inox 304 giữ chặt từ 1 đến 6 thẻ không rơi, không dùng keo dán, bền bỉ qua nhiều năm sử dụng.",
      en: "Slim front-pocket wallet pairing 3 mm diamond-chamfered 6061-T6 aluminum plates with a carbon-fiber reinforced PA-CF core. 304 stainless spring tension rails securely hold 1 to 6 cards without adhesives."
    },
    material: { vi: "Nhôm 6061-T6 (3mm), lõi PA-CF, 3 lò xo Inox 304 & ốc M3", en: "6061-T6 aluminum (3mm), PA-CF core, 304 springs & M3 hardware" },
    size: { vi: "102 × 68 × 11,6 mm (bo góc R6) · Xòe dọc 5–6 thẻ CCCD/ATM", en: "102 × 68 × 11.6 mm (R6 corners) · Vertical 5–6 card fan" },
    inBox: { vi: "1 Ví cơ khí, hộp quà mút EVA cắt định hình & thiệp GiaHao One", en: "Mechanical wallet, custom-cut EVA gift box & spec card" }
  },
  {
    id: "khay-modun", cat: "desk", tech: "alu", image: "assets/products/khay_modun_cnc.jpg", featured: "c",
    colors: ["#1d1d1f", "#c0c6d0", "#9caf88"],
    price: { vi: "490.000đ", en: "490,000₫" },
    listPrice: { vi: "590.000đ", en: "590,000₫" },
    priceRange: { vi: "490.000đ – 650.000đ", en: "490,000₫ – 650,000₫" },
    priceNote: { vi: "Miễn phí khắc tên / logo", en: "Free name / logo engraving" },
    name: { vi: "Hệ Khay Bàn Mô-đun Nam Châm", en: "Magnetic Modular Desk Tray" },
    tagline: { vi: "Sắp gọn đồng hồ, bút, tai nghe — nắp nhôm hít nam châm khắc tên.", en: "Organize watch, pen & earbuds under a magnetic engraved aluminum lid." },
    desc: {
      vi: "Thân khay in 3D khổ lớn trên Qidi Max 4 chia ngăn khoa học cho đồng hồ, bút, AirPods và phụ kiện hằng ngày. Nắp trượt Nhôm 6061-T6 dày 3–4 mm định vị bằng nam châm Neodymium đóng mở êm tay, đáy lót đệm chống trượt cắt chính xác — nhận khắc logo quà tặng doanh nghiệp từ 10 bộ.",
      en: "Large-format 3D-printed body on Qidi Max 4 compartmentalized for your watch, pen, earbuds and daily carry, topped with a Neodymium-aligned 3–4 mm 6061 aluminum sliding lid and anti-slip base pad. Corporate logo orders from 10 sets."
    },
    material: { vi: "Thân in 3D (Qidi Max 4), nắp Nhôm 6061, nam châm Neodymium & đệm đáy", en: "3D-printed body, 6061 aluminum lid, Neodymium magnets & base pad" },
    size: { vi: "Tùy chỉnh ngăn theo đồ dùng · Khắc tên hoặc logo công ty", en: "Modular compartments · Custom name or company logo engraving" },
    inBox: { vi: "1 Khay mô-đun, nắp nhôm khắc riêng, đệm chống trượt & hộp bảo vệ", en: "Modular tray, engraved aluminum lid, anti-slip pad & gift box" }
  },
  {
    id: "bo-lot-ly-nhom", cat: "desk", tech: "alu", image: "assets/products/bo_lot_ly_nhom_tpu.jpg", featured: "d",
    colors: ["#1d1d1f", "#ff6a13", "#c0c6d0"],
    price: { vi: "450.000đ / bộ 4", en: "450,000₫ / set of 4" },
    listPrice: { vi: "550.000đ", en: "550,000₫" },
    priceRange: { vi: "450.000đ – 550.000đ / bộ 4 kèm khay", en: "450,000₫ – 550,000₫ / set of 4 with stand" },
    priceNote: { vi: "Miễn phí khắc tên / logo", en: "Free name / logo engraving" },
    name: { vi: "Bộ 4 Đế Lót Ly Nhôm + TPU & Khay", en: "Hex Aluminum + TPU Coaster Set" },
    tagline: { vi: "Vành nhôm lục giác, lõi TPU thoát nước chống dính ly đá.", en: "Hexagonal aluminum rim with anti-stick draining TPU core." },
    desc: {
      vi: "Bộ 4 đế lót ly kết hợp vành lục giác Nhôm 6061 dày 3–4 mm vát mép khắc tên/logo và lõi TPU 95A có rãnh thoát nước giúp nhấc ly đá không bị dính đáy, đi kèm khay đứng in 3D gọn gàng cho bàn làm việc hoặc phòng khách.",
      en: "Four coasters uniting chamfered 3–4 mm hexagonal 6061 aluminum rims and grooved TPU 95A cores that prevent iced glasses from sticking, complete with a matching 3D-printed vertical stand."
    },
    material: { vi: "Vành Nhôm 6061-T6 (3–4mm), lõi TPU 95A & khay đứng in 3D", en: "6061-T6 aluminum rim, TPU 95A core & 3D-printed stand" },
    size: { vi: "Bộ 4 chiếc kèm khay đứng · Nhận khắc logo từ 1 bộ", en: "Set of 4 with stand · Custom logo from 1 set" },
    inBox: { vi: "4 Đế lót ly nhôm + lõi TPU, 1 khay đứng in 3D & hộp quà", en: "4 aluminum + TPU coasters, vertical stand & gift box" }
  },
  {
    id: "keybar", cat: "edc", tech: "combo", image: "assets/products/keybar_dao_mo_hop.jpg", featured: "e",
    colors: ["#ff6a13", "#1d1d1f", "#2f6fd6"],
    price: { vi: "249.000đ", en: "249,000₫" },
    listPrice: { vi: "299.000đ", en: "299,000₫" },
    priceRange: { vi: "249.000đ (KeyBar 5-in-1) · 129.000đ (Pry-Bar 4mm lẻ)", en: "249,000₫ (5-in-1 KeyBar) · 129,000₫ (4mm Pry-Bar)" },
    priceNote: { vi: "Miễn phí khắc tên · Ưu đãi combo", en: "Free engraving · Combo discount" },
    variants: [
      { name: { vi: "KeyBar & Mở Hộp 5-in-1 (2–8 chìa, không lưỡi dao)", en: "5-in-1 KeyBar & Opener (2–8 keys, bladeless)" }, price: { vi: "249.000đ", en: "249,000₫" }, list: { vi: "299.000đ", en: "299,000₫" } },
      { name: { vi: "Thanh Mở Hộp Pocket Pry-Bar 4mm nguyên khối (Mua lẻ)", en: "Standalone 4mm Solid Aluminum Pocket Pry-Bar" }, price: { vi: "129.000đ", en: "129,000₫" }, list: { vi: "159.000đ", en: "159,000₫" } }
    ],
    name: { vi: "KeyBar & Mở Hộp 5-in-1 EDC", en: "5-in-1 CNC KeyBar & Opener" },
    tagline: { vi: "Gọn 2–8 chìa trên trục Inox M4, tích hợp mở kiện hàng & khui bia không lưỡi dao.", en: "Organizes 2–8 keys on M4 posts with a travel-safe bladeless 5-in-1 opener." },
    desc: {
      vi: "Phụ kiện ghép combo hoàn hảo cùng Ốp Giáp Smartkey. Dùng hệ ốc trụ Inox 304 M4 xuyên lọt 100% lỗ chìa khóa Việt Nam, tích hợp thanh đa năng nhôm 6061 dày 4 mm (mũi vát rọc băng keo kiện hàng, đầu nạy/vít dẹt, khui bia, lỗ vặn mũi vít 1/4\") hoàn toàn không dùng lưỡi dao sắc — an toàn và hợp lệ mang lên máy bay.",
      en: "The ideal companion to Smartkey Armor. M4 304 stainless posts fit standard keys cleanly, paired with a 4 mm solid 6061 aluminum 5-in-1 bar (V-bevel tape piercer, mini pry-bar, bottle opener, 1/4\" hex bit driver) — 100% bladeless and carry-on safe."
    },
    material: { vi: "Nhôm 6061-T6 (3–4mm), kẹp túi PA-CF, ốc Inox 304 M4 & long đền TPU", en: "6061-T6 aluminum (3–4mm), PA-CF clip, M4 stainless posts & TPU washers" },
    size: { vi: "90 × 24 mm · Chứa 2–8 chìa khóa · Kèm 2 cỡ ốc M4 (16 & 20mm)", en: "90 × 24 mm · Holds 2–8 keys · Includes 16 & 20mm M4 posts" },
    inBox: { vi: "1 KeyBar 5-in-1, 2 cặp ốc M4 (16 & 20mm), kẹp PA-CF, lục giác 3mm & hộp EVA", en: "5-in-1 KeyBar, 2 M4 screw sets (16 & 20mm), PA-CF clip, 3mm hex key & EVA box" }
  },

  /* ========================================================
     GIAI ĐOẠN 2 — TẠM ẨN (MỞ TRƯỚC 2 MẪU ƯU TIÊN BÊN DƯỚI)
     Bỏ `hidden: true` rồi chạy `osascript -l JavaScript scripts/build.js` để hiển thị.
     ======================================================== */
  {
    id: "calendar", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/calendar.jpg",
    colors: ["#f2efe9", "#e5c79e", "#d97724", "#c8643b"],
    price: { vi: "139.000đ", en: "139,000₫" },
    name: { vi: "Lịch Vạn Niên Gỗ Sóng & Mica Uốn", en: "Perpetual Block Desk Calendar" },
    tagline: { vi: "Xoay từng khối ngày, trượt vòng mica hổ phách.", en: "Turn multicolor date blocks, slide the amber acrylic cursor." },
    desc: {
      vi: "Đế gỗ tần bì phay sóng đỡ bộ khối ngày/tháng in 3D đa màu chìm không phai, đi kèm vòng trượt đánh dấu ngày bằng Mica màu hổ phách phay CNC và gia nhiệt uốn chữ U.",
      en: "A wave-milled ash base holding multicolor 3D-printed date cubes and month bars, accented by a heat-bent U-shaped amber acrylic sliding cursor."
    },
    material: { vi: "PLA đa màu (U1), đế gỗ tần bì & mica hổ phách uốn", en: "Multicolor PLA, ash base & heat-bent amber acrylic" },
    size: { vi: "Khoảng 135 × 70 mm", en: "Approx. 135 × 70 mm" }
  },
  {
    id: "earbuddock", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/earbuddock.jpg",
    colors: ["#e5c79e", "#9caf88", "#dfd9ce", "#3a3b3e"],
    price: { vi: "109.000đ", en: "109,000₫" },
    name: { vi: "Trạm Đỡ Đồng Hồ & Tai Nghe", en: "Watch & Earbuds Rest Dock" },
    tagline: { vi: "Gối vải bố êm ái cho đồng hồ, hốc nỉ cho tai nghe.", en: "A soft canvas watch pillow and felt earbud well." },
    desc: {
      vi: "Đế gỗ tần bì phay sóng có hốc lót nỉ cho hộp tai nghe, kết hợp trụ nghiêng in 3D PLA mờ và gối ôm đồng hồ bọc vải bố mộc giúp dây đeo không bị trầy xước.",
      en: "A wave-carved ash base with a felt-lined earbud recess, paired with an angled matte PLA pillar and a natural cotton canvas watch pillow."
    },
    material: { vi: "Gỗ tần bì, PLA mờ, vải bố mộc & nỉ", en: "Ash wood, matte PLA, cotton canvas & felt" },
    size: { vi: "Khoảng 140 × 85 × 110 mm", en: "Approx. 140 × 85 × 110 mm" }
  },

  /* ---------- 6 MẪU GỖ SÓNG + MICA UỐN + VẢI BỐ KHÁC (TẠM ẨN) ---------- */
  {
    id: "glassesstand", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/glassesstand.jpg",
    colors: ["#e5c79e", "#9caf88", "#dfd9ce", "#3a3b3e"],
    price: { vi: "89.000đ", en: "89,000₫" },
    name: { vi: "Đế Đỡ Mắt Kính Đệm Vải Bố", en: "Canvas & Wood Eyeglass Stand" },
    tagline: { vi: "Nâng niu tròng kính trên đệm vải bố mộc.", en: "Cradles your lenses on soft natural canvas." },
    desc: {
      vi: "Đế gỗ tần bì phay sóng lót nỉ để gập gọn càng kính, kết hợp sống đỡ cầu mũi in 3D bọc vải bố mộc giúp nâng tròng kính lơ lửng, không chạm mặt cứng gây trầy xước.",
      en: "A wave-carved ash base with a charcoal felt recess for folded temple arms and a canvas-upholstered 3D-printed nose bridge rest."
    },
    material: { vi: "Gỗ tần bì, PLA mờ, vải bố mộc & nỉ", en: "Ash wood, matte PLA, cotton canvas & felt" },
    size: { vi: "Khoảng 130 × 70 × 65 mm", en: "Approx. 130 × 70 × 65 mm" }
  },
  {
    id: "acrylicstand", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/acrylicstand.jpg",
    colors: ["#e5c79e", "#9caf88", "#f2efe9"],
    price: { vi: "99.000đ", en: "99,000₫" },
    name: { vi: "Giá Đỡ Mica Uốn Sóng & Đế Gỗ", en: "Wave Acrylic & Wood Stand" },
    tagline: { vi: "Mica phay sóng uốn cong chữ S trên đế gỗ.", en: "S-curved wave acrylic anchored in solid ash." },
    desc: {
      vi: "Tấm Mica Đài Loan dày 4mm được phay CNC rãnh sóng rồi gia nhiệt uốn cong chữ S công thái học trên khuôn 3D, cắm vào đế gỗ tần bì phay sóng kèm đệm đỡ PLA mờ.",
      en: "4mm cast acrylic CNC-milled with vertical wave flutes and heat-bent into an ergonomic S-curve, anchored in a wave-milled ash base with a matte PLA lip."
    },
    material: { vi: "Mica Đài Loan 4mm uốn nhiệt, gỗ tần bì & PLA mờ", en: "4mm heat-bent acrylic, ash wood & matte PLA" },
    size: { vi: "Khoảng 110 × 95 × 125 mm", en: "Approx. 110 × 95 × 125 mm" }
  },
  {
    id: "magnotes", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/magnotes.jpg",
    colors: ["#dfd9ce", "#e5c79e", "#d97724", "#c8643b", "#9caf88"],
    price: { vi: "109.000đ", en: "109,000₫" },
    name: { vi: "Bảng Ghi Chú Vải Bố & Mica Uốn", en: "Canvas Magnetic Memo Easel" },
    tagline: { vi: "Ghim ý tưởng lên vải bố, gài nhanh vào kẹp mica.", en: "Pin notes on taut canvas, clip cards in bent acrylic." },
    desc: {
      vi: "Đế gỗ tần bì phay sóng đỡ bảng nghiêng bọc vải bố lõi thép kèm 3 ghim nam châm in 3D đa màu; cạnh bên tích hợp cánh kẹp bằng Mica màu hổ phách uốn nhiệt chữ U.",
      en: "A wave-milled ash base supporting a steel-core board upholstered in natural canvas, with 3 multicolor PLA magnetic pins and a heat-bent amber acrylic side clip."
    },
    material: { vi: "Vải bố mộc, gỗ tần bì, mica hổ phách & PLA từ tính", en: "Cotton canvas, ash, amber acrylic & magnetic PLA" },
    size: { vi: "Khoảng 155 × 115 × 48 mm", en: "Approx. 155 × 115 × 48 mm" }
  },
  {
    id: "canvastray", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/canvastray.jpg",
    colors: ["#e5c79e", "#dfd9ce", "#c8643b", "#9caf88"],
    price: { vi: "119.000đ", en: "119,000₫" },
    name: { vi: "Khay Gỗ Viền Sóng Lót Vải Bố", en: "Wave Wood & Canvas Valet Tray" },
    tagline: { vi: "Đáy vải bố êm, vách ngăn PLA trượt linh hoạt.", en: "Soft canvas floor with a sliding PLA divider." },
    desc: {
      vi: "Khung khay gỗ tần bì phay gợn sóng bên ngoài, mặt đáy lót vải bố mộc êm ái, đi kèm vách ngăn phụ kiện in 3D PLA mờ trượt dọc rãnh gỗ để tùy chỉnh kích thước ngăn.",
      en: "A CNC-milled ash frame with wave-fluted exterior walls, a natural cotton canvas floor, and a removable matte PLA divider that slides along the wooden rails."
    },
    material: { vi: "Gỗ tần bì phay sóng, vải bố mộc & PLA mờ", en: "Wave-milled ash, cotton canvas & matte PLA" },
    size: { vi: "Khoảng 210 × 115 × 24 mm", en: "Approx. 210 × 115 × 24 mm" }
  },
  {
    id: "keytagdock", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/keytagdock.jpg",
    colors: ["#c89f6a", "#c8643b", "#9caf88", "#f2efe9"],
    price: { vi: "119.000đ / bộ", en: "119,000₫ / set" },
    name: { vi: "Thanh Gỗ Sóng Hít Chìa Khóa", en: "Magnetic Wave Wood Key Bar" },
    tagline: { vi: "Nam châm đúc ngầm trong lõi móc khóa in 3D.", en: "Embedded magnets inside 3D-printed geometric keytags." },
    desc: {
      vi: "Thanh treo tường gỗ sồi và gỗ tần bì phay sóng đi kèm 3 móc khóa hình học in 3D PLA mờ có đúc ngầm nam châm Neodymium ngay trong lõi nhựa, tự động hít gọn lên mặt gỗ.",
      en: "A wave-milled oak and ash wall bar paired with three geometric matte PLA keytags with Neodymium magnets embedded inside the print core."
    },
    material: { vi: "Gỗ sồi/tần bì, PLA mờ đúc ngầm nam châm & khoen inox", en: "Oak/ash, magnet-embedded PLA & steel rings" },
    size: { vi: "Thanh gỗ khoảng 165 × 48 × 20 mm", en: "Bar approx. 165 × 48 × 20 mm" }
  },
  {
    id: "terraplanter", cat: "desk", tech: "hybrid", hidden: true, image: "assets/products/terraplanter.jpg",
    colors: ["#f2efe9", "#c8643b", "#e5c79e", "#9caf88"],
    price: { vi: "129.000đ / bộ", en: "129,000₫ / set" },
    name: { vi: "Bộ Đôi Chậu Xoắn Khay Gỗ Lót Bần", en: "Dual Spiral Planters on Wood Tray" },
    tagline: { vi: "Hai chậu gân xoắn trên khay gỗ sóng lót bần.", en: "Twin spiral planters on a cork-lined wave wood tray." },
    desc: {
      vi: "Bộ 2 chậu mini in 3D gân sóng xoắn (1 cao, 1 thấp) có lưới thoát nước ẩn, đặt trong hai hốc tròn lót gỗ bần thấm nước trên khay gỗ tần bì phay rãnh sóng.",
      en: "Two helical-ribbed matte PLA mini planters (tall and short) with hidden drainage grids, resting in cork-lined drip wells on a wave-milled ash tray."
    },
    material: { vi: "PLA mờ, khay gỗ tần bì CNC & lót gỗ bần (cork)", en: "Matte PLA, CNC ash tray & natural cork pads" },
    size: { vi: "Tổng thể khoảng 185 × 95 × 90 mm", en: "Overall approx. 185 × 95 × 90 mm" }
  },

  /* ---------- 2 MẪU GỖ CNC PHỔ THÔNG (TẠM ẨN) ---------- */
  {
    id: "coaster", cat: "desk", tech: "cnc", hidden: true, image: "assets/products/coaster.jpg",
    colors: ["#c89f6a", "#e5c79e"],
    price: { vi: "139.000đ / bộ 4", en: "139,000₫ / set of 4" },
    name: { vi: "Bộ lót ly Gỗ", en: "Wood Coaster Set" },
    tagline: { vi: "Hoa văn khắc trên vân gỗ tự nhiên.", en: "Patterns carved into natural grain." },
    desc: {
      vi: "Bộ lót ly gỗ sồi và gỗ tần bì với rãnh đồng tâm được phay CNC chính xác, chà nhám mịn và lau dầu thủ công.",
      en: "Oak and ash coasters with concentric geometric grooves precisely CNC-milled and hand finished."
    },
    material: { vi: "Gỗ sồi, gỗ tần bì", en: "Oak, ash" },
    size: { vi: "Đường kính khoảng 95 mm", en: "Approx. 95 mm diameter" }
  },
  {
    id: "organizer", cat: "desk", tech: "cnc", hidden: true, image: "assets/products/organizer.jpg",
    colors: ["#c89f6a", "#e5c79e"],
    price: { vi: "179.000đ", en: "179,000₫" },
    name: { vi: "Khay Bàn Làm Việc Gỗ", en: "Solid Wood Desk Tray" },
    tagline: { vi: "Gọn gàng, từ một khối gỗ.", en: "Order, carved from a single block." },
    desc: {
      vi: "Khay chia ngăn phay từ gỗ nguyên khối, giữ bút, thẻ và những vật dụng nhỏ luôn ngăn nắp.",
      en: "A compartment tray milled from solid wood to keep pens, cards and small things in order."
    },
    material: { vi: "Gỗ sồi, gỗ tần bì nguyên khối", en: "Solid oak, ash" },
    size: { vi: "Khoảng 240 × 120 mm", en: "Approx. 240 × 120 mm" }
  }
];
