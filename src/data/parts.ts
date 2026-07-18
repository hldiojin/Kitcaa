import type { PartSlug } from "@/lib/phases";

export interface PartMaterial {
  name: string;
  note: string;
}

export interface PartType {
  name: string;
  note: string;
}

export interface Part {
  slug: PartSlug;
  /** Explode/layer order, 0 = topmost. */
  order: number;
  nameVi: string;
  nameEn: string;
  /** One line for 3D labels and index cards. */
  tagline: string;
  /** "Vai trò" — what the part does, 2–3 câu. */
  role: string;
  materials: PartMaterial[];
  commonTypes: PartType[];
  /** "Người mới cần biết". */
  newbieNotes: string[];
  /** "Mẹo mua đồ". */
  buyingTips: string[];
  /** Card/article accent, echoes the part's 3D material. */
  accentHex: string;
}

export const parts: Part[] = [
  {
    slug: "keycap",
    order: 0,
    nameVi: "Keycap — Nút phím",
    nameEn: "Keycaps",
    tagline: "Lớp bạn chạm vào mỗi ngày, quyết định phần lớn cảm giác nhìn và gõ.",
    role: "Keycap là những nút nhựa gắn lên trên switch — thứ ngón tay bạn tiếp xúc trực tiếp. Ngoài việc hiển thị ký tự, dáng (profile) và chất nhựa của keycap ảnh hưởng lớn tới tư thế tay, độ 'chắc' của tiếng gõ và cả thẩm mỹ tổng thể của bàn phím. Đây thường là món người mới thay đầu tiên vì hiệu quả 'lên đời' nhìn thấy ngay.",
    materials: [
      { name: "PBT", note: "Nhựa cứng, bề mặt nhám mịn, lâu bóng dầu, tiếng gõ 'thock' trầm hơn. Được ưa chuộng cho custom." },
      { name: "ABS", note: "Mềm hơn, dễ lên màu rực rỡ, tiếng cao và trong hơn; dùng lâu dễ bị bóng (shine)." },
      { name: "Kiểu in legend", note: "Doubleshot (hai lớp nhựa, ký tự không bao giờ phai) và dye-sub (nhuộm nhiệt lên PBT) là hai kiểu bền nhất." },
    ],
    commonTypes: [
      { name: "Cherry profile", note: "Thấp, dáng nghiêng quen thuộc, gõ êm — lựa chọn an toàn cho người mới." },
      { name: "OEM profile", note: "Cao hơn Cherry một chút, là dáng keycap zin trên đa số bàn phím sẵn." },
      { name: "SA / MT3", note: "Cao, lòng phím cong sâu, tiếng vang và nhìn cổ điển — cá tính nhưng cần làm quen." },
      { name: "XDA / DSA", note: "Phẳng đều mọi hàng, đơn giản, hợp phong cách tối giản." },
    ],
    newbieNotes: [
      "Chuẩn ANSI (Enter ngang) phổ biến và dễ mua keycap nhất; kiểm tra bố cục phím trước khi mua.",
      "Chú ý bộ keycap có đủ phím cho layout của bạn (60%, TKL, full…) — nhất là các phím modifier cỡ lạ.",
      "Chân keycap gần như luôn là ngàm chữ thập (Cherry MX), tương thích hầu hết switch phổ biến.",
    ],
    buyingTips: [
      "Ưu tiên PBT doubleshot hoặc dye-sub nếu muốn bền màu và lâu bóng.",
      "Người mới nên bắt đầu với Cherry hoặc OEM profile trước khi thử profile cao như SA.",
      "Xem kỹ ảnh thật của bộ keycap dưới ánh sáng trắng — màu quảng cáo thường tươi hơn thực tế.",
    ],
    accentHex: "#e8e4dc",
  },
  {
    slug: "switch",
    order: 1,
    nameVi: "Switch — Công tắc phím",
    nameEn: "Switches",
    tagline: "Trái tim cơ học: quyết định lực nhấn, tiếng và cảm giác gõ.",
    role: "Switch nằm dưới mỗi keycap, là bộ phận ghi nhận cú nhấn và trả về lực đẩy. Cảm giác gõ 'sướng' hay không phần lớn nằm ở đây: nặng hay nhẹ, có khấc (tactile) hay trơn (linear), êm hay clicky. Chọn switch là quyết định cá nhân nhất trong cả bộ bàn phím.",
    materials: [
      { name: "Housing (vỏ)", note: "Thường bằng nhựa PC, PA (nylon) hoặc POM — ảnh hưởng độ trong, độ vang và độ mượt." },
      { name: "Stem (thân trượt)", note: "Bộ phận chuyển động, thường bằng POM; quyết định độ trơn và cảm giác khấc." },
      { name: "Lò xo", note: "Quyết định lực nhấn (tính bằng gram); lò xo dài/nhiều tầng cho cảm giác nảy khác nhau." },
    ],
    commonTypes: [
      { name: "Linear (trơn)", note: "Nhấn xuống mượt một mạch, không khấc — êm, hợp gõ nhanh và chơi game. Ví dụ: Red, Black." },
      { name: "Tactile (khấc)", note: "Có một 'gờ' phản hồi giữa hành trình, biết phím đã ăn mà không cần nhấn đáy. Ví dụ: Brown." },
      { name: "Clicky (kêu)", note: "Vừa có khấc vừa phát tiếng 'click' rõ — vui tai nhưng ồn. Ví dụ: Blue." },
      { name: "Silent", note: "Có đệm giảm âm, gõ rất khẽ — hợp văn phòng, phòng chung." },
    ],
    newbieNotes: [
      "Ba nhóm cần nhớ: linear (trơn), tactile (có khấc), clicky (kêu to). Thử được thực tế thì tốt nhất.",
      "Lực nhấn ~45–55g là vùng an toàn cho đa số người mới.",
      "Hotswap cho phép cắm/rút switch không cần hàn — cực kỳ tiện để thử nhiều loại.",
      "'Lube' (bôi trơn) switch giúp mượt và êm hơn, nhưng không bắt buộc với người mới.",
    ],
    buyingTips: [
      "Mua một switch tester (bảng nhiều switch mẫu) để cảm nhận trước khi mua cả bộ.",
      "Nếu bàn phím hỗ trợ hotswap, cứ mạnh dạn thử vài loại rồi mới chốt.",
      "Đọc lực nhấn (actuation/bottom-out) trên thông số thay vì chỉ tin vào tên màu.",
    ],
    accentHex: "#ff6363",
  },
  {
    slug: "stabilizer",
    order: 2,
    nameVi: "Stabilizer — Cân bằng phím dài",
    nameEn: "Stabilizers",
    tagline: "Giữ các phím dài như Space, Enter, Shift nhấn êm và không lạch cạch.",
    role: "Những phím rộng (Space, Enter, Backspace, Shift) nếu chỉ có một switch ở giữa sẽ bị vênh khi nhấn lệch. Stabilizer dùng một thanh kim loại (wire) và hai chân nhựa để phím đi xuống đều hai đầu. Đây là bộ phận âm thầm nhưng quyết định phím dài của bạn 'mượt' hay 'rẻ tiền'.",
    materials: [
      { name: "Wire (thép)", note: "Thanh thép uốn nối hai đầu phím; wire tốt sẽ thẳng, đều và ít rung." },
      { name: "Housing + stem nhựa", note: "Phần giữ wire; nhựa POM cho độ mượt tốt." },
      { name: "Lube (mỡ)", note: "Bôi trơn stabilizer là bước 'nâng cấp' hiệu quả nhất chống tiếng lạch cạch (rattle)." },
    ],
    commonTypes: [
      { name: "Plate-mount", note: "Kẹp vào plate, dễ tháo lắp — thường thấy trên bàn phím sẵn giá phổ thông." },
      { name: "Screw-in (PCB)", note: "Bắt vít trực tiếp vào PCB, chắc và êm nhất — chuẩn của giới custom." },
      { name: "Clip-in (PCB)", note: "Bấm vào PCB không cần vít; chắc hơn plate-mount, tiện hơn screw-in." },
    ],
    newbieNotes: [
      "Tiếng 'lạch cạch' khó chịu ở phím Space thường là do stabilizer chưa được lube hoặc lắp lỏng.",
      "Stabilizer screw-in nhìn chung êm và đáng tin hơn plate-mount.",
      "Kích thước wire phải khớp độ rộng phím (2u cho Shift/Enter/Backspace, 6.25u cho Space chuẩn).",
    ],
    buyingTips: [
      "Nếu ngân sách cho phép, chọn stabilizer screw-in ngay từ đầu để đỡ nâng cấp sau.",
      "Một lọ mỡ (dielectric grease) rẻ tiền có thể 'cứu' cảm giác gõ hơn cả đổi switch.",
      "Các hãng như Durock, TX, C³ được cộng đồng đánh giá tốt trong tầm giá.",
    ],
    accentHex: "#c9cbcf",
  },
  {
    slug: "plate",
    order: 3,
    nameVi: "Plate — Tấm định vị",
    nameEn: "Plate",
    tagline: "Khung giữ switch cố định, và là yếu tố lớn định hình tiếng gõ.",
    role: "Plate là tấm có đục lỗ để switch cắm xuyên qua và bám chắc. Ngoài chức năng cơ học, độ cứng và chất liệu của plate ảnh hưởng mạnh đến độ nảy và âm sắc: plate cứng cho tiếng đanh, gọn; plate mềm cho cảm giác lún và tiếng trầm hơn.",
    materials: [
      { name: "Nhôm (aluminium)", note: "Phổ biến nhất, cân bằng giữa độ cứng và tiếng gõ — an toàn cho đa số." },
      { name: "FR4", note: "Vật liệu mạch in, mềm vừa phải, tiếng ấm và cảm giác 'poppy'." },
      { name: "POM / PC", note: "Nhựa mềm, cho cảm giác lún nhẹ nhàng và tiếng trầm, êm." },
      { name: "Đồng thau (brass)", note: "Nặng, cứng, tiếng cao và vang; nhìn sang, giá cao hơn." },
    ],
    commonTypes: [
      { name: "Plate cứng (brass, thép)", note: "Cảm giác chắc tay, tiếng đanh và rõ — hợp người thích phản hồi dứt khoát." },
      { name: "Plate mềm (POM, FR4)", note: "Cảm giác linh hoạt, êm, tiếng trầm hơn — hợp người thích 'marshmallow'." },
      { name: "Không plate (plateless)", note: "Switch gắn thẳng vào PCB, tiếng rất đặc trưng; kén người và khó lắp hơn." },
    ],
    newbieNotes: [
      "Với người mới, plate nhôm là điểm khởi đầu an toàn và dễ tìm nhất.",
      "Chất liệu plate là một trong những yếu tố thay đổi 'âm thanh' nhiều nhất, ngang ngửa switch và keycap.",
      "Plate phải khớp với layout và kiểu mount của bộ case bạn dùng.",
    ],
    buyingTips: [
      "Đừng chạy theo brass chỉ vì nhìn đẹp — hãy nghe thử tiếng gõ của vật liệu trước.",
      "Nếu bàn phím bán kèm nhiều plate, cứ thử lần lượt để tìm âm bạn thích.",
      "Kiểm tra plate có hỗ trợ 'flex cut' không nếu bạn thích cảm giác nảy mềm.",
    ],
    accentHex: "#d4af5a",
  },
  {
    slug: "gasket",
    order: 4,
    nameVi: "Gasket — Đệm cao su",
    nameEn: "Gasket",
    tagline: "Miếng đệm kẹp plate giữa hai nửa case, tạo cảm giác gõ mềm và êm.",
    role: "Trong kiểu 'gasket mount', plate không bắt vít cứng vào case mà được kẹp bằng các miếng đệm (thường là poron hoặc silicon). Nhờ đó khi gõ, cả cụm plate lún xuống rất nhẹ, giảm chấn động và cho cảm giác 'mềm mại' cùng tiếng trầm ấm được nhiều người mê.",
    materials: [
      { name: "Poron", note: "Xốp đàn hồi, giảm chấn tốt — loại đệm gasket phổ biến nhất." },
      { name: "Silicon", note: "Đàn hồi hơn, cảm giác nảy nhẹ khác biệt so với poron." },
      { name: "PE / EVA foam", note: "Các biến thể đệm khác nhau cho độ mềm và âm sắc riêng." },
    ],
    commonTypes: [
      { name: "Gasket mount", note: "Plate kẹp bằng đệm, cảm giác lún êm — kiểu mount 'hot' nhất hiện nay." },
      { name: "Tray mount", note: "Plate/PCB bắt vít vào các trụ trong case; chắc, tiếng thường cao hơn." },
      { name: "Top mount", note: "Plate bắt vào nửa trên case; cân bằng giữa chắc và êm." },
    ],
    newbieNotes: [
      "'Gasket mount' là điểm cộng marketing lớn, nhưng cảm giác còn phụ thuộc plate, foam và switch.",
      "Không phải cứ gasket là êm nhất — kiểu mount chỉ là một phần của tổng thể.",
      "Đệm gasket có thể mòn hoặc xẹp theo thời gian và thay được.",
    ],
    buyingTips: [
      "Nếu thích cảm giác gõ 'mềm, nảy', hãy tìm bàn phím ghi rõ gasket mount.",
      "Đọc review cảm giác gõ thực tế thay vì chỉ nhìn chữ 'gasket' trên hộp.",
      "Một số bộ cho thay đệm dày/mỏng để tinh chỉnh độ cứng — tiện để nghịch.",
    ],
    accentHex: "#c98a80",
  },
  {
    slug: "pcb",
    order: 5,
    nameVi: "PCB — Bo mạch",
    nameEn: "PCB",
    tagline: "Bộ não điện tử: đọc từng cú nhấn và gửi tín hiệu tới máy tính.",
    role: "PCB (printed circuit board) là tấm mạch nơi switch được cắm hoặc hàn vào. Nó quét ma trận phím, xử lý mỗi lần nhấn và truyền tín hiệu qua cáp hoặc không dây. PCB cũng quyết định các tính năng: hotswap, đèn RGB, layout hỗ trợ và khả năng đổi phím bằng phần mềm (remap).",
    materials: [
      { name: "Nền FR4", note: "Vật liệu mạch tiêu chuẩn, phủ solder-mask (thường màu xanh/đen)." },
      { name: "Socket hotswap", note: "Ổ cắm cho phép thay switch không cần hàn — rất tiện cho người mới." },
      { name: "Firmware", note: "QMK/VIA là phần mềm phổ biến để đổi chức năng phím theo ý bạn." },
    ],
    commonTypes: [
      { name: "Hotswap", note: "Cắm/rút switch bằng tay — không cần mỏ hàn, dễ thử nghiệm." },
      { name: "Solder (hàn)", note: "Switch hàn cố định — chắc chắn, linh hoạt layout, nhưng cần biết hàn." },
      { name: "Có/không flex cut", note: "Các khe cắt trên PCB làm bo mềm hơn, tăng cảm giác nảy." },
      { name: "Wired / Wireless", note: "Kết nối dây (ổn định, độ trễ thấp) hoặc không dây Bluetooth/2.4G (gọn gàng)." },
    ],
    newbieNotes: [
      "Người mới nên chọn PCB hotswap để thử switch thoải mái mà không cần hàn.",
      "PCB hỗ trợ VIA/QMK cho phép đổi chức năng phím dễ dàng bằng giao diện.",
      "Kiểm tra PCB tương thích với layout keycap và stabilizer bạn định dùng.",
    ],
    buyingTips: [
      "Ưu tiên PCB ghi rõ hỗ trợ VIA để remap phím không cần kiến thức lập trình.",
      "Nếu định dùng không dây, kiểm tra thời lượng pin và độ trễ thực tế qua review.",
      "Đảm bảo PCB, plate và case cùng một 'kit' hoặc tương thích trước khi mua lẻ.",
    ],
    accentHex: "#5fb98b",
  },
  {
    slug: "foam",
    order: 6,
    nameVi: "Foam — Mút tiêu âm",
    nameEn: "Foam",
    tagline: "Các lớp mút lấp khoảng trống, khử vọng và tinh chỉnh âm thanh.",
    role: "Foam là các lớp mút đặt bên trong: giữa PCB và case, dưới switch, hoặc lấp khoang rỗng. Chúng hấp thụ tiếng vọng và rung, làm tiếng gõ đặc và gọn hơn thay vì rỗng, vang. Đây là công cụ tinh chỉnh âm thanh rẻ và hiệu quả.",
    materials: [
      { name: "Case foam", note: "Lớp mút dưới PCB lấp khoang rỗng, giảm tiếng vọng lớn." },
      { name: "Plate foam", note: "Mút mỏng giữa plate và PCB, làm tiếng gõ 'đặc' hơn." },
      { name: "PE foam", note: "Lớp phim mỏng dưới switch tạo hiệu ứng âm 'poppy' đặc trưng." },
    ],
    commonTypes: [
      { name: "Có foam", note: "Tiếng trầm, gọn, ít vọng — an toàn và dễ nghe với đa số." },
      { name: "Không foam", note: "Tiếng vang và 'mở' hơn; một số người thích âm tự nhiên này." },
      { name: "Tuỳ biến từng lớp", note: "Thêm/bớt từng lớp để tinh chỉnh âm theo ý — thú vui của dân custom." },
    ],
    newbieNotes: [
      "Foam là cách rẻ nhất để đổi 'chất tiếng' mà không cần thay switch hay keycap.",
      "Nhiều bàn phím sẵn đã có foam; bạn có thể thử bỏ bớt để nghe khác biệt.",
      "Đừng nhồi quá nhiều foam đến mức bóp nghẹt tiếng — cân bằng là chìa khoá.",
    ],
    buyingTips: [
      "Nếu bàn phím nghe rỗng/vọng, thử thêm case foam trước khi nghĩ đến nâng cấp lớn.",
      "Foam cắt sẵn theo model sẽ vừa vặn và tiện hơn tự cắt.",
      "Thử nghiệm từng lớp một để biết lớp nào tạo ra khác biệt bạn thích.",
    ],
    accentHex: "#9aa0a8",
  },
  {
    slug: "case",
    order: 7,
    nameVi: "Case — Vỏ bàn phím",
    nameEn: "Case",
    tagline: "Bộ khung chứa tất cả, định hình trọng lượng, dáng gõ và âm sắc nền.",
    role: "Case là vỏ ngoài ôm toàn bộ linh kiện. Nó quyết định độ nặng, độ vững, góc gõ và cả 'âm nền' của bàn phím. Một case nhôm CNC nặng cho cảm giác cao cấp và tiếng trầm; case nhựa nhẹ, rẻ và tiếng cao hơn. Case cũng định nghĩa kiểu mount (gasket, tray, top…) mà cả bộ sẽ dùng.",
    materials: [
      { name: "Nhôm CNC", note: "Nặng, chắc, tiếng trầm sang; giá cao — chuẩn của custom cao cấp." },
      { name: "Nhựa (ABS/PC)", note: "Nhẹ, rẻ, nhiều màu; tiếng thường cao hơn nhôm." },
      { name: "Acrylic / gỗ / polycarbonate", note: "Các lựa chọn thẩm mỹ với âm sắc và độ trong riêng." },
    ],
    commonTypes: [
      { name: "Theo layout", note: "60%, 65%, TKL, full-size… — chọn theo nhu cầu phím và không gian bàn." },
      { name: "Theo góc gõ (typing angle)", note: "Góc nghiêng ảnh hưởng thoải mái cổ tay; thử để biết bạn hợp góc nào." },
      { name: "Theo kiểu mount", note: "Case định kiểu mount (gasket/tray/top), ảnh hưởng cảm giác gõ tổng thể." },
    ],
    newbieNotes: [
      "Layout (60%, TKL, full…) là quyết định lớn đầu tiên — cân giữa gọn và số phím bạn cần.",
      "Case nặng cho cảm giác 'đầm' và ổn định, nhưng khó mang đi hơn.",
      "Case định nghĩa hầu hết ràng buộc tương thích: plate, PCB, stabilizer đều phải khớp.",
    ],
    buyingTips: [
      "Người mới nên bắt đầu với một 'kit' hoàn chỉnh (case + plate + PCB hợp nhau) cho đỡ đau đầu.",
      "Chọn layout dựa trên cách bạn dùng thật (cần cụm phím số? phím mũi tên?).",
      "Nhôm CNC đẹp và sang nhưng nặng và đắt — cân nhắc ngân sách và nhu cầu di chuyển.",
    ],
    accentHex: "#9aa3ad",
  },
];

export const partBySlug: Record<PartSlug, Part> = Object.fromEntries(
  parts.map((p) => [p.slug, p]),
) as Record<PartSlug, Part>;

export const partSlugs = parts.map((p) => p.slug);
