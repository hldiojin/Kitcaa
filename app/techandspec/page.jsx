import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import SpecAccordion from "@/components/SpecAccordion";
import TechSpecExperience from "@/components/TechSpecExperience";

export const metadata = {
  title: "Thông số — Kitca",
  description:
    "Chính xác trong từng chi tiết — kỹ thuật đằng sau Kitca, từng bộ phận một, cùng bảng thông số kỹ thuật đầy đủ.",
};

// Bảng thông số Kitca (accordion 7 mục).
const SPECS = [
  ["01", "Kích thước & Trọng lượng", "Layout 65% nhỏ gọn. Khung phay chính xác, vỏ hoàn thiện thủ công; trọng lượng được cân để phím nằm chắc, cho cảm giác cao cấp trên bàn."],
  ["02", "Chất liệu & Hoàn thiện", "Lớp sơn phủ trên khung nhôm, điểm nhấn kính, chi tiết gỗ và keycap PBT — phối hài hòa giữa vẻ bóng, nhám và trong."],
  ["03", "PCB & Layout", "PCB hot-swap, đi dây từng phím, hỗ trợ nhiều loại switch để bạn tinh chỉnh cảm giác gõ theo ý thích — tháo lắp không cần hàn."],
  ["04", "Layout hỗ trợ", "Hỗ trợ layout ANSI và ISO ở các bố cục 65% phổ biến, đổi phím (remap) mọi nút bằng phần mềm."],
  ["05", "Kết nối & Điều khiển", "Kết nối có dây và không dây, kèm núm xoay tích hợp để chỉnh âm lượng và các thao tác tùy biến."],
  ["06", "Trong hộp có gì", "Bàn phím, thẻ kim loại khắc số phiên bản, cáp, dụng cụ tháo keycap và switch, cùng vài switch dự phòng."],
  ["07", "Bảo quản & Vệ sinh", "Lau bề mặt bằng khăn khô, mềm. Tránh dung môi và ánh nắng trực tiếp lâu để giữ độ bền và độ sâu của lớp hoàn thiện."],
];

export default function TechAndSpec() {
  return (
    <>
      <SiteHeader />
      <main className="page" data-od-id="techspec-page">
        <section className="ts-hero" data-od-id="techspec-hero">
          <h1>Chính xác trong từng chi tiết</h1>
          <p>
            Kitca mang tinh thần hoàn thiện thủ công, nhưng cũng được chế tạo cho hiệu năng hiện đại.
            Từng chi tiết — từ thời lượng pin đến hỗ trợ phần mềm — đều được thiết kế để đáp ứng cả
            người mới lẫn người dùng khó tính, vừa đáng tin cậy vừa tinh tế.
          </p>
        </section>

        <TechSpecExperience />

        <section className="techspec" data-od-id="techspec-table" style={{ borderTop: "1px solid var(--line)" }}>
          <h2>THÔNG SỐ KỸ THUẬT</h2>
          <SpecAccordion items={SPECS} />
        </section>

        <SiteFooter />
      </main>
      <ScrollReveal />
    </>
  );
}
