import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import { SwitchAnatomy, ForceCurve, KeycapProfile, KeyUnits } from "@/components/GuideArt";
import { SWITCHES } from "@/lib/switches";

export const metadata = {
  title: "Thiết kế — Kitca",
  description:
    "Hướng dẫn về switch và keycap cho người mới: bên trong con switch có gì, khác nhau ở đâu, và chọn keycap theo biên dạng, chất nhựa, kiểu in chữ như thế nào.",
};

// Ba kiểu hành trình, kèm đồ thị lực. Silent không có mặt ở đây vì nó là một
// biến thể có đệm giảm chấn của linear/tactile, chứ không phải kiểu thứ tư.
const CURVES = [
  ["linear", "Linear", "var(--linear)",
    "Lực tăng đều một mạch từ lúc chạm tới lúc tới đáy. Không có gì cản tay giữa chừng — đó là lý do nó được gọi là “trơn”."],
  ["tactile", "Tactile", "var(--tactile)",
    "Lực vọt lên rồi tụt xuống ngay trước điểm phím ăn. Cái “khấc” bạn cảm thấy chính là chỗ tụt đó, không phải một tiếng động."],
  ["clicky", "Clicky", "var(--clicky)",
    "Cùng dạng khấc như tactile, nhưng thêm một lá click bật ra thành tiếng ngay tại đỉnh. Cảm giác và âm thanh đi cùng nhau."],
];

// Biên dạng keycap: chiều cao và độ nghiêng từng hàng, từ hàng dưới lên trên.
const PROFILES = [
  {
    id: "cherry", name: "Cherry", c: "var(--linear)", tag: "Thấp · Sculpted",
    rows: [[26, 5], [22, 2], [21, -1], [25, -4]], spherical: false,
    note: "Thấp nhất trong nhóm phổ biến, từng hàng nghiêng theo ngón tay. Gõ nhanh, dễ quen, và là loại dễ mua nhất.",
  },
  {
    id: "oem", name: "OEM", c: "var(--tactile)", tag: "Cao vừa · Sculpted",
    rows: [[31, 5], [27, 2], [26, -1], [30, -4]], spherical: false,
    note: "Cao hơn Cherry một chút, thành keycap dựng đứng hơn. Đây là loại đi kèm phần lớn bàn phím bán sẵn nên ai cũng đã quen tay.",
  },
  {
    id: "sa", name: "SA", c: "var(--clicky)", tag: "Cao · Lòng chảo",
    rows: [[41, 7], [35, 3], [33, -2], [39, -6]], spherical: true,
    note: "Cao và tròn như bàn phím máy đánh chữ ngày xưa. Nhìn rất đẹp và tiếng gõ vang, nhưng cần vài ngày để tay quen độ cao.",
  },
  {
    id: "dsa", name: "DSA / XDA", c: "var(--silent)", tag: "Đều · Lòng chảo",
    rows: [[26, 0], [26, 0], [26, 0], [26, 0]], spherical: true,
    note: "Mọi hàng cao bằng nhau nên lắp kiểu gì cũng được, rất tiện khi bàn phím có bố cục lạ. Bù lại, ngón tay không có mốc để định vị hàng.",
  },
];

const PLASTICS = [
  ["PBT", "var(--clicky)", "Bề mặt hơi nhám, sờ ráp tay và rất lâu bị bóng. Cứng hơn nên tiếng gõ khô và cao hơn. Đắt hơn ABS một chút, và là lựa chọn mặc định nếu bạn muốn dùng lâu."],
  ["ABS", "var(--linear)", "Mịn và bóng nhẹ ngay từ đầu, màu in được rực rỡ hơn. Nhược điểm là sau vài tháng những phím hay chạm sẽ lên nước bóng loáng. Tiếng gõ trầm và dày hơn PBT."],
];

const LEGENDS = [
  ["Doubleshot", "Ghép hai lớp nhựa: chữ là một khối nhựa riêng xuyên suốt thân keycap. Không bao giờ mờ, kể cả gõ mười năm. Đây là kiểu bền nhất."],
  ["Dye-sub", "Nhuộm phẩm màu thấm vào trong nhựa bằng nhiệt. Bề mặt vẫn phẳng lì, chữ không mòn. Chỉ in được màu đậm lên nền sáng."],
  ["Pad print / UV", "In chữ lên trên bề mặt rồi phủ bóng. Rẻ nhất, in được mọi màu, nhưng chữ sẽ mờ dần theo ngón tay. Hay gặp trên bàn phím giá thấp."],
];

const UNITS = [
  [1, "Phím chữ, phím số"],
  [1.25, "Ctrl, Alt, Win"],
  [1.5, "Tab, Backslash"],
  [1.75, "Caps Lock (một số layout)"],
  [2.25, "Enter, Shift trái"],
  [6.25, "Space tiêu chuẩn"],
];

export default function CraftAndDesign() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="craft-page">
        {/* hero */}
        <section className="guide-hero" data-od-id="craft-hero">
          <div className="inner reveal">
            <div className="eyebrow">Thiết kế</div>
            <h1>Switch và<br />keycap</h1>
            <div className="tagline">Hai thứ quyết định gần như mọi thứ</div>
            <p className="lede">
              Khung phím và mạch điện thì chiếc nào cũng na ná nhau. Cái làm nên sự khác biệt giữa
              hai bàn phím cơ — cảm giác dưới ngón tay, tiếng gõ, và cả diện mạo trên bàn — nằm ở
              hai bộ phận bạn có thể tự thay: con switch bên dưới và cái keycap bên trên.
            </p>
          </div>
          <div className="art-wrap reveal" style={{ "--c": "var(--linear)" }}>
            <SwitchAnatomy />
          </div>
        </section>

        {/* 01 — bên trong con switch */}
        <section className="guide-row" style={{ "--c": "var(--gold)" }} data-od-id="craft-anatomy">
          <div className="reveal">
            <span className="kicker">01 — Switch</span>
            <h2>Bên trong có gì</h2>
          </div>
          <div className="body reveal">
            <p>
              Một con switch chỉ là cái công tắc lò xo nhỏ xíu. Bạn ấn keycap xuống, cái{" "}
              <strong>cần</strong> đẩy xuống theo, tới một độ sâu nhất định thì hai{" "}
              <strong>lá đồng</strong> bên trong chạm nhau và bàn phím báo cho máy tính biết bạn
              vừa gõ. Buông tay, <strong>lò xo</strong> đẩy mọi thứ trở về.
            </p>
            <p>
              Toàn bộ khác biệt giữa các dòng switch nằm gọn trong cái cần đó: hình dáng của nó
              quyết định tay bạn có vướng “khấc” hay không, và có chỗ cho một lá click kêu thành
              tiếng hay không. Màu của cần cũng chính là cách người ta gọi tên dòng switch — đỏ,
              nâu, xanh.
            </p>
            <p>
              Hai <strong>chân cắm</strong> ở đáy là thứ cắm xuống mạch PCB. Trên bàn phím
              hot-swap, chúng chỉ cắm vào lỗ chứ không hàn — nên rút ra thay được bằng tay.
            </p>
          </div>
        </section>

        {/* 02 — ba kiểu hành trình */}
        <section className="mean-head" style={{ "--c": "var(--linear)" }} data-od-id="craft-curves">
          <div className="reveal">
            <span className="kicker" style={{ display: "block", marginBottom: 18 }}>02 — Hành trình</span>
            <h2>Ba kiểu cảm giác, nhìn thành đồ thị</h2>
            <p>
              Cách gọn nhất để hiểu “khấc” là gì: vẽ lực bạn phải ấn theo độ sâu phím đi xuống.
              Đường thẳng nghĩa là trơn đều; chỗ nhô lên rồi tụt xuống chính là cái khấc mà ngón
              tay cảm nhận được.
            </p>
          </div>
        </section>
        <div className="curve-grid">
          {CURVES.map(([kind, name, c, note]) => (
            <div className="curve-card reveal" key={kind} style={{ "--c": c }} data-od-id={`curve-${kind}`}>
              <ForceCurve kind={kind} label={name} />
              <div className="cc-name">{name}</div>
              <p className="cc-note">{note}</p>
            </div>
          ))}
        </div>

        {/* nhắc lại bốn dòng, nối sang trang nghe thử */}
        <section className="guide-row narrow" style={{ "--c": "var(--silent)" }} data-od-id="craft-silent">
          <div className="reveal">
            <span className="kicker">Còn Silent thì sao?</span>
            <h2>Dòng thứ tư là một biến thể</h2>
          </div>
          <div className="body reveal">
            <p>
              Silent không phải kiểu hành trình thứ tư. Nó là một con linear hoặc tactile được gắn
              thêm đệm cao su ở hai đầu hành trình, để nuốt tiếng va chạm lúc phím chạm đáy và lúc
              bật lên. Đồ thị lực gần như y hệt bản gốc — chỉ có tiếng là biến mất.
            </p>
            <p>
              Đổi lại, cái đệm đó làm cảm giác ở đáy hơi mềm và “bèo”, và hành trình ngắn hơn một
              chút. Có người thấy dễ chịu, có người thấy hụt tay. Nghe và gõ thử là cách duy nhất
              để biết mình thuộc nhóm nào.
            </p>
            <div className="sw-inline">
              {SWITCHES.map((s) => (
                <span className="sw-pill" key={s.id} style={{ "--c": s.hex }}>
                  <i />{s.name}
                </span>
              ))}
            </div>
            <a className="guide-link" href="/feelandplay">Nghe thử cả bốn dòng →</a>
          </div>
        </section>

        {/* 03 — keycap: biên dạng */}
        <section className="mean-head" style={{ "--c": "var(--clicky)" }} data-od-id="craft-profiles">
          <div className="reveal">
            <span className="kicker" style={{ display: "block", marginBottom: 18 }}>03 — Keycap</span>
            <h2>Biên dạng: cao thấp và độ nghiêng</h2>
            <p>
              “Profile” là dáng của bộ keycap nhìn ngang. Loại sculpted có mỗi hàng một độ cao và
              độ nghiêng riêng để ôm theo ngón tay; loại đều thì hàng nào cũng như nhau. Đây là
              thứ ảnh hưởng tới tư thế tay nhiều hơn bạn nghĩ.
            </p>
          </div>
        </section>
        <div className="profile-grid">
          {PROFILES.map((p) => (
            <div className="profile-card reveal" key={p.id} style={{ "--c": p.c }} data-od-id={`profile-${p.id}`}>
              <KeycapProfile rows={p.rows} spherical={p.spherical} />
              <div className="pc-head">
                <span className="pc-name">{p.name}</span>
                <span className="pc-tag">{p.tag}</span>
              </div>
              <p className="pc-note">{p.note}</p>
            </div>
          ))}
        </div>

        {/* 04 — chất nhựa + kiểu in chữ */}
        <section className="guide-row" style={{ "--c": "var(--tactile)" }} data-od-id="craft-plastic">
          <div className="reveal">
            <span className="kicker">04 — Chất liệu</span>
            <h2>PBT hay ABS?</h2>
          </div>
          <div className="body reveal">
            {PLASTICS.map(([name, c, note]) => (
              <div className="mat" key={name} style={{ "--c": c }}>
                <div className="mat-name">{name}</div>
                <p>{note}</p>
              </div>
            ))}
            <p className="muted-note">
              Nếu phải chọn nhanh: PBT cho bộ dùng hằng ngày, ABS khi bạn mê một bộ màu mà chỉ có
              ABS mới in ra được.
            </p>
          </div>
        </section>

        <section className="guide-row" style={{ "--c": "var(--gold)" }} data-od-id="craft-legend">
          <div className="reveal">
            <span className="kicker">05 — In chữ</span>
            <h2>Chữ trên phím bền tới đâu</h2>
          </div>
          <div className="body reveal">
            {LEGENDS.map(([name, note]) => (
              <div className="mat" key={name}>
                <div className="mat-name">{name}</div>
                <p>{note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — kích thước phím */}
        <section className="guide-row" style={{ "--c": "var(--silent)" }} data-od-id="craft-units">
          <div className="reveal">
            <span className="kicker">06 — Kích thước</span>
            <h2>Phím đo bằng “u”</h2>
            <p className="body" style={{ marginTop: 20 }}>
              Một phím chữ thường là 1u. Mọi phím còn lại được tính theo bội số của nó. Biết mấy
              con số này để khi mua một bộ keycap, bạn kiểm tra được là nó có đủ phím cho bố cục
              bàn phím của mình hay không — thiếu một cái Shift đúng cỡ là coi như hụt.
            </p>
          </div>
          <div className="art-wrap reveal">
            <KeyUnits units={UNITS} />
          </div>
        </section>

        {/* lời kết */}
        <section className="dialogue plain" data-od-id="craft-dialogue">
          <div className="inner reveal">
            <h2>Cứ thử, rồi sẽ biết mình thích gì</h2>
            <p className="body">
              Không ai đọc xong một trang web mà biết ngay mình hợp switch nào, keycap nào. Bộ đầu
              tiên gần như chắc chắn sẽ không phải bộ bạn dùng lâu dài — và điều đó hoàn toàn bình
              thường. Cái hay của bàn phím cơ nằm đúng ở chỗ đó: mọi thứ đều tháo ra thay được, nên
              mỗi lần đổi là một lần bạn biết thêm về gu của chính mình.
            </p>
            <div className="quote">
              “Chiếc phím tốt nhất là chiếc bạn gõ thấy sướng tay.”
              <small>
                Không có bảng xếp hạng nào đúng cho tất cả mọi người. Bắt đầu từ một bộ dễ tính,
                gõ vài tuần, rồi đổi thứ mình thấy chưa ưng.
              </small>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
      <ScrollReveal />
    </>
  );
}
