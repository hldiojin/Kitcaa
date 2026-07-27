import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Thiết kế — Kitca",
  description:
    "Thiết kế và hoàn thiện của Kitca — gọn gàng, tinh tế, làm ra để bạn muốn gõ mỗi ngày.",
};

// Ba lớp hoàn thiện của Kitca.
const EXPRESSIONS = [
  ["01", "Bóng", "Lớp phủ bóng, phản chiếu ánh sáng với chiều sâu như mặt gương."],
  ["02", "Nhám", "Bề mặt nhám, mờ — chạm vào thấy chắc tay và điềm tĩnh."],
  ["03", "Trong", "Lớp trong, để lộ chiều sâu ẩn bên dưới bề mặt."],
];

// Bốn điều Kitca đặt vào mỗi chiếc phím.
const MEANINGS = [
  ["Dễ", "dễ bắt đầu", "Kitca đến tay bạn đã lắp sẵn và gõ được ngay. Không cần biết hàn, không cần kiến thức chuyên sâu — mở hộp là chơi."],
  ["Đẹp", "đẹp mỗi ngày", "Thiết kế tối giản, chất liệu chọn lọc. Một chiếc phím bạn muốn đặt ở nơi dễ thấy nhất trên bàn làm việc."],
  ["Sướng", "gõ sướng tay", "Switch hot-swap, kê tay hợp lý và bộ chống rung được tinh chỉnh để mỗi phím gõ xuống đều chắc và êm."],
  ["Riêng", "của riêng bạn", "Đổi switch, đổi keycap, đổi lớp hoàn thiện — Kitca là điểm khởi đầu để bạn tạo nên chiếc phím mang dấu ấn cá nhân."],
];

export default function CraftAndDesign() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="craft-page">
        {/* hero */}
        <section className="doc-hero" data-od-id="craft-hero">
          <div className="bg"><img src="/assets/images/craft/urushi-05.webp" alt="" /></div>
          <div className="inner reveal">
            <div className="eyebrow">Thiết kế</div>
            <h1>Làm để<br />bạn muốn gõ</h1>
            <div className="tagline">Tối giản, tinh tế và dễ chơi</div>
            <p className="lede">
              Kitca không chỉ là một bàn phím — mà là điểm bắt đầu dễ chịu để bạn bước vào thế giới
              phím custom. Mỗi chiếc được hoàn thiện cẩn thận, để một người mới cũng có thể sở hữu
              chiếc phím đẹp và gõ sướng ngay từ ngày đầu.
            </p>
          </div>
        </section>

        {/* học từ sự tối giản */}
        <section className="craft-row" style={{ "--c": "var(--gold)" }} data-od-id="craft-tradition">
          <div className="reveal">
            <span className="kicker">01 — Triết lý</span>
            <h2>Học từ sự tối giản</h2>
          </div>
          <div className="body reveal">
            <p>
              Thiết kế của Kitca lấy cảm hứng từ những vật dụng thủ công quen thuộc — nơi hình khối
              được làm gọn gàng, dễ cầm nắm và không phô trương. Vẻ đẹp nằm ở chất liệu và tỉ lệ,
              chứ không ở những chi tiết thừa.
            </p>
            <p>
              Kitca đi theo tinh thần đó. Đường nét sạch sẽ, ôm theo bàn tay, những đường cong nhẹ
              làm nổi bật chất liệu và lớp hoàn thiện. Sự tiết chế này để bề mặt và cảm giác chạm tự
              lên tiếng — biến việc gõ phím hằng ngày thành một khoảnh khắc dễ chịu.
            </p>
          </div>
        </section>

        <section className="craft-row" style={{ "--c": "var(--clicky)" }} data-od-id="craft-ukiyoe">
          <figure className="craft-figure pair reveal">
            <img src="/assets/images/craft/ukiyo-e-05.png" alt="Tranh minh họa nghệ thuật" />
            <img src="/assets/images/craft/ukiyo-e-07.png" alt="Tranh minh họa nghệ thuật" />
            <img src="/assets/images/craft/ukiyo-e-03.png" alt="Tranh minh họa nghệ thuật" />
            <img src="/assets/images/craft/ukiyo-e-06.png" alt="Tranh minh họa nghệ thuật" />
          </figure>
          <div className="body reveal">
            <span className="kicker">Cảm hứng</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,42px)", marginBottom: 20 }}>
              Bắt nguồn từ vẻ đẹp của sự thủ công
            </h2>
            <p>
              Từ những nét in mộc bản đến chất liệu sơn phủ làm bằng tay, ngôn ngữ của sự tiết chế và
              chiều sâu hiện diện trên từng bề mặt của Kitca — nơi chất liệu, chứ không phải họa tiết,
              mới là điều đáng chú ý.
            </p>
          </div>
        </section>

        {/* hoàn thiện từng lớp một */}
        <section className="craft-row" style={{ "--c": "var(--linear)" }} data-od-id="craft-layers">
          <figure className="craft-figure reveal">
            <img src="/assets/images/craft/urushi-03.webp" alt="Phủ lớp hoàn thiện bằng tay" />
            <figcaption>Lớp phủ được làm và để khô, từng lớp một</figcaption>
          </figure>
          <div className="body reveal">
            <span className="kicker">02 — Quy trình</span>
            <h2 style={{ marginBottom: 24 }}>Hoàn thiện từng lớp một</h2>
            <p>
              Việc tạo ra mỗi khung Kitca bắt đầu từ đôi tay của người thợ. Từng lớp phủ được làm
              cẩn thận, để khô chậm rồi đánh bóng đến độ mịn sâu như gương. Đây là công đoạn không
              thể vội. Mỗi lớp cần thời gian, sự tỉ mỉ và bàn tay vững vàng. Những khác biệt nhỏ về
              vân và chiều sâu khiến mỗi khung là độc nhất — dấu ấn của bàn tay con người.
            </p>
            <p>
              Vì mỗi khung được hoàn thiện hoàn toàn thủ công, số lượng luôn có hạn. Mỗi chiếc Kitca
              thuộc một phiên bản được đánh số, gắn thẻ kim loại nhỏ khắc danh tính riêng.
            </p>
            <span className="tag-note">Kitca — 001 / 100</span>
          </div>
        </section>

        {/* tương phản trong sự hài hòa — ba lớp hoàn thiện */}
        <section className="mean-head" style={{ "--c": "var(--silent)" }} data-od-id="craft-expressions">
          <div className="reveal">
            <span className="kicker" style={{ display: "block", marginBottom: 18 }}>03 — Chất liệu</span>
            <h2>Tương phản trong sự hài hòa</h2>
            <p>
              Với hình khối tối giản của Kitca, chất liệu trở thành nhân vật chính — đặc biệt là lớp
              hoàn thiện. Thay vì chỉ một kiểu bề mặt, mỗi phiên bản Kitca kết hợp nhiều vẻ khác nhau.
              Sự đan xen giữa bóng và nhám, đục và trong tạo nên một sự hài hòa tinh tế, nâng chiếc
              phím thành một trải nghiệm cho giác quan.
            </p>
          </div>
        </section>
        <div className="expr-grid">
          {EXPRESSIONS.map(([glyph, name, desc]) => (
            <div className="expr reveal" key={name} data-od-id={`expr-${name.toLowerCase()}`}>
              <div className="glyph">{glyph}</div>
              <div className="romaji">{name}</div>
              <div className="desc">{desc}</div>
            </div>
          ))}
        </div>

        {/* dải chữ thương hiệu cỡ lớn */}
        <div className="brand-band" aria-hidden="true">
          {"Kitca".split("").map((c, i) => <span key={i}>{c}</span>)}
        </div>

        {/* vì sao chọn Kitca */}
        <section className="mean-head" data-od-id="craft-meaning">
          <div className="reveal">
            <h2>Vì sao chọn Kitca?</h2>
            <p>
              Kitca ra đời cho những người muốn bước vào thế giới phím custom mà chưa biết bắt đầu từ
              đâu. Bốn điều dưới đây là những gì chúng tôi đặt vào mỗi chiếc phím — và cũng là lời
              hứa của Kitca với bạn.
            </p>
          </div>
        </section>
        <div className="mean-grid">
          {MEANINGS.map(([k, en, d]) => (
            <div className="mean reveal" key={k}>
              <div className="k">{k}</div>
              <div className="en">{en}</div>
              <p className="d">{d}</p>
            </div>
          ))}
        </div>

        {/* lời kết */}
        <section className="dialogue" data-od-id="craft-dialogue">
          <div className="bg"><img src="/assets/images/craft/temple-02.webp" alt="" /></div>
          <div className="inner reveal">
            <h2>Nơi bắt đầu một sở thích</h2>
            <p className="body">
              Phím cơ custom nghe có vẻ phức tạp, nhưng không nhất thiết phải thế. Kitca được tạo ra
              để rút ngắn khoảng cách giữa “tò mò” và “chiếc phím đầu tiên”: đủ dễ để bắt đầu, đủ
              chiều sâu để bạn khám phá lâu dài. Một chiếc phím vừa là công cụ làm việc mỗi ngày, vừa
              là cánh cửa mở ra một sở thích mới.
            </p>
            <div className="quote">
              “Không chiếc nào giống chiếc nào.”
              <small>
                Mỗi chiếc phím mang dấu ấn của người làm ra nó và của chính bạn. Hơn cả một thiết bị,
                đó là điểm khởi đầu cho hành trình của riêng bạn.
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
