import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import SpecAccordion from "@/components/SpecAccordion";
import TechSpecExperience from "@/components/TechSpecExperience";

export const metadata = {
  title: "Thông số — Kitca",
  description:
    "Tháo một chiếc bàn phím cơ ra thành từng lớp: keycap, switch, plate, PCB, khung. Kèm cách đọc các thông số bạn hay gặp khi đi mua.",
};

// Giải nghĩa những dòng thông số người mới hay gặp trên trang bán hàng nhưng
// không biết chúng thật sự ảnh hưởng tới cái gì.
const SPECS = [
  ["01", "Layout & kích cỡ",
    "Con số phần trăm là số phím còn lại so với bàn phím đầy đủ. 100% có cụm số; 80%/TKL bỏ cụm số; 75% xếp khít lại và giữ hàng F; 65% bỏ hàng F nhưng giữ mũi tên; 60% bỏ luôn mũi tên. Càng nhỏ càng rộng chỗ cho chuột, nhưng càng phải dùng tổ hợp Fn nhiều hơn."],
  ["02", "Kiểu gá (mounting)",
    "Cách cụm plate và PCB được giữ trong khung. Gasket mount kê hai lớp đệm nên gõ mềm và tiếng đầm — đây là kiểu được ưa nhất hiện nay. Top mount bắt vít vào nắp trên, chắc và đều tay hơn. Tray mount là kiểu cũ, rẻ, gõ cứng và không đều giữa các vùng."],
  ["03", "PCB & hot-swap",
    "Hot-swap nghĩa là switch cắm vào ổ chứ không hàn, rút ra thay được bằng tay. Xem thêm PCB có hỗ trợ đủ bố cục phím bạn cần không (Shift phải chẻ, Space chia nhiều đoạn), và có nhận phần mềm đổi phím như QMK/VIA hay không."],
  ["04", "Plate",
    "Tấm giữ switch, ảnh hưởng độ nảy và tiếng. Thép cứng nhất, tiếng cao và chắc. Nhôm ở giữa. FR4 (như vật liệu mạch) và POM mềm hơn, tiếng ấm và gõ êm tay hơn."],
  ["05", "Kết nối & pin",
    "Có dây thì độ trễ thấp nhất và không phải sạc. Không dây tiện gọn nhưng cần để ý dung lượng pin và việc có tắt được đèn nền để tiết kiệm không. Bàn phím dùng cả hai chế độ là lựa chọn an toàn."],
  ["06", "Foam & tiêu âm",
    "Miếng foam giữa PCB và đáy khung, cùng lớp foam mỏng dưới plate, để hút tiếng vọng rỗng. Không có foam thì tiếng gõ vang và “rẻ” hơn. Đây là món dễ tự thêm nhất nếu bàn phím của bạn nghe còn rỗng."],
  ["07", "Bảo quản & vệ sinh",
    "Lau khung bằng khăn mềm hơi ẩm, thổi bụi giữa các phím bằng bình khí nén. Keycap tháo ra rửa nước ấm rồi phơi khô hẳn. Tránh dung môi mạnh và đừng để nắng chiếu trực tiếp lâu ngày, nhựa sẽ ngả màu."],
];

export default function TechAndSpec() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="techspec-page">
        <section className="ts-hero" data-od-id="techspec-hero">
          <h1>Tháo ra thành từng lớp</h1>
          <p>
            Một chiếc bàn phím cơ chỉ là mấy lớp xếp lên nhau. Rê chuột vào tên từng bộ phận ở danh
            sách bên dưới để xem nó nằm ở đâu và làm gì — biết được chừng đó là bạn đã đọc hiểu
            phần lớn những gì người ta bàn trong các hội nhóm phím cơ.
          </p>
        </section>

        <TechSpecExperience />

        <section className="techspec" data-od-id="techspec-table">
          <h2>ĐỌC THÔNG SỐ THẾ NÀO</h2>
          <SpecAccordion items={SPECS} />
        </section>

        <SiteFooter />
      </main>
      <ScrollReveal />
    </>
  );
}
