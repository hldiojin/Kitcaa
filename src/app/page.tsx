import { ExplodeChapter } from "@/components/sections/ExplodeChapter";
import { PartsIndex } from "@/components/sections/PartsIndex";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <main>
      <ExplodeChapter />
      <PartsIndex />
      <SiteFooter />
    </main>
  );
}
