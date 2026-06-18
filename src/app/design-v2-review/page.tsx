import {
  ArrowUpRight,
  Check,
  CircleAlert,
  Gauge,
  ImageIcon,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brandAssets, productAssets } from "@/brand/brand-assets";

const scorecard = [
  ["Visual hierarchy", "7.0"],
  ["Brand expression", "7.0"],
  ["Typography", "6.5"],
  ["Layout & spacing", "6.5"],
  ["Imagery", "3.5"],
  ["Interaction clarity", "7.5"],
  ["Accessibility", "6.5"],
  ["Mobile suitability", "7.0"],
  ["POS suitability", "6.5"],
  ["Operator suitability", "7.5"],
] as const;

const repositories = [
  {
    name: "shadcn/ui",
    url: "https://github.com/shadcn-ui/ui",
    use: "Owned component source และ composition patterns",
    decision: "Adopt",
  },
  {
    name: "Radix Primitives",
    url: "https://github.com/radix-ui/primitives",
    use: "Focus, keyboard, dialog และ interaction behavior",
    decision: "Continue",
  },
  {
    name: "React Aria",
    url: "https://github.com/adobe/react-spectrum",
    use: "Accessible touch, keyboard และ internationalization",
    decision: "Selective",
  },
  {
    name: "Saleor Storefront",
    url: "https://github.com/saleor/storefront",
    use: "Mobile-first transaction flow และ server-truth confirmation",
    decision: "Study",
  },
  {
    name: "Tremor",
    url: "https://github.com/tremorlabs/tremor",
    use: "Operator metrics, health trends และ dashboard patterns",
    decision: "Selective",
  },
  {
    name: "Carbon Design System",
    url: "https://github.com/carbon-design-system/carbon",
    use: "Operational tables, toolbar hierarchy และ dense information",
    decision: "Reference",
  },
] as const;

const surfaces = [
  {
    label: "Mobile Home",
    score: "7.0",
    problem: "มี flow ที่ดี แต่ยังขาดภาพและลำดับชั้นที่สร้างแรงดึงดูด",
    direction: "Active session ก่อน, service hero, availability และ CTA หลักหนึ่งจุด",
    href: "/mobile",
  },
  {
    label: "POS Attract",
    score: "6.5",
    problem: "ปุ่มใหญ่เหมาะกับ kiosk แต่พื้นที่จอและเรื่องราวบริการยังใช้ไม่เต็มที่",
    direction: "Machine hero จริง, orientation สั้น, CTA ในโซนเอื้อมแตะง่าย",
    href: "/pos",
  },
  {
    label: "Operator Overview",
    score: "7.5",
    problem: "โครงสร้างปลอดภัย แต่ความหนาแน่นข้อมูลและ visualization ยังน้อย",
    direction: "Health summary, cycle progress, severity, event timeline และ audit",
    href: "/operator",
  },
] as const;

export default function DesignV2ReviewPage() {
  return (
    <main className="design-review">
      <header className="design-review__hero">
        <div className="design-review__hero-copy">
          <p className="r-eyebrow">RICHIMO DESIGN V2 REVIEW ROOM</p>
          <h1>จากระบบที่ใช้งานได้ดี สู่ประสบการณ์ที่มีเอกลักษณ์</h1>
          <p>
            Independent design review ให้คะแนนปัจจุบัน <strong>6.5/10</strong>
            โดยจุดแข็งคือความปลอดภัยและ interaction clarity ส่วนโอกาสใหญ่ที่สุดคือ
            imagery, hierarchy และการใช้พื้นที่
          </p>
          <div className="design-review__actions">
            <Link className="r-button r-button--primary r-button--mobile-lg" href="#direction">
              <span>ดูทิศทาง Design V2</span>
            </Link>
            <a
              className="r-button r-button--secondary r-button--mobile-lg"
              href="https://www.behance.net/gallery/250272869/Wash-Laundry-Simplified"
              target="_blank"
              rel="noreferrer"
            >
              <span>เปิด Behance reference</span>
              <ArrowUpRight aria-hidden />
            </a>
          </div>
        </div>
        <div className="design-review__brand-card">
          {brandAssets.logoHorizontal && (
            <Image
              src={brandAssets.logoHorizontal}
              width={400}
              height={114}
              alt="RICHIMO"
              priority
            />
          )}
          <div className="design-review__score">
            <strong>6.5</strong>
            <span>/ 10</span>
          </div>
          <p>Functional prototype → distinctive product</p>
        </div>
      </header>

      <section className="design-review__section">
        <div className="design-review__section-head">
          <div>
            <p className="r-eyebrow">INDEPENDENT CRITIQUE</p>
            <h2>คะแนนปัจจุบันตามมิติการออกแบบ</h2>
          </div>
          <div className="design-review__target">
            <Gauge aria-hidden />
            <span>เป้าหมายหลัง redesign</span>
            <strong>8.5+</strong>
          </div>
        </div>
        <div className="design-review__score-grid">
          {scorecard.map(([label, score]) => {
            const value = Number(score);
            return (
              <article className="design-review__metric" key={label}>
                <div>
                  <span>{label}</span>
                  <strong>{score}</strong>
                </div>
                <div className="design-review__meter" aria-label={`${label} ${score} จาก 10`}>
                  <span style={{ width: `${value * 10}%` }} />
                </div>
              </article>
            );
          })}
        </div>
        <aside className="design-review__finding">
          <CircleAlert aria-hidden />
          <div>
            <strong>ช่องว่างที่ชัดที่สุดคือ Imagery 3.5/10</strong>
            <p>
              UI ปัจจุบันพึ่งข้อความ การ์ด และไอคอนมากเกินไป ทั้งที่มีภาพเครื่องเชิงพาณิชย์จริง
              ซึ่งสามารถเพิ่มความน่าเชื่อถือและช่วยให้ผู้ใช้จำแนกบริการได้เร็วขึ้น
            </p>
          </div>
        </aside>
      </section>

      <section className="design-review__section" id="direction">
        <div className="design-review__section-head">
          <div>
            <p className="r-eyebrow">DESIGN POSITION</p>
            <h2>Clean Industrial Hospitality</h2>
          </div>
        </div>
        <div className="design-review__principles">
          <article>
            <Sparkles aria-hidden />
            <h3>Clean</h3>
            <p>ลำดับชั้นสงบ พื้นที่ว่างมีเป้าหมาย และสถานะอ่านได้ทันที</p>
          </article>
          <article>
            <Layers3 aria-hidden />
            <h3>Industrial</h3>
            <p>ใช้ภาพเครื่องเชิงพาณิชย์จริงและข้อมูลที่สร้าง operational confidence</p>
          </article>
          <article>
            <ShieldCheck aria-hidden />
            <h3>Hospitality</h3>
            <p>พื้นผิว Cream ภาษาไทยเป็นมิตร และคำแนะนำที่ไม่ทำให้ผู้ใช้กังวล</p>
          </article>
        </div>
        <div className="design-review__behance">
          <div>
            <span className="design-review__chip design-review__chip--yes">เรียนรู้</span>
            <h3>สิ่งที่นำมาปรับใช้</h3>
            <ul>
              <li><Check aria-hidden />จังหวะ hero, feature และ compact cards</li>
              <li><Check aria-hidden />CTA หลักหนึ่งจุดต่อการตัดสินใจ</li>
              <li><Check aria-hidden />ภาพจริงอยู่ในโครงสร้างข้อมูล ไม่ใช่แค่ตกแต่ง</li>
              <li><Check aria-hidden />Selected state และ persistent confirmation</li>
            </ul>
          </div>
          <div>
            <span className="design-review__chip design-review__chip--no">ไม่คัดลอก</span>
            <h3>สิ่งที่ไม่ใช่ RICHIMO</h3>
            <ul>
              <li><CircleAlert aria-hidden />Purple และ neon-lime palette</li>
              <li><CircleAlert aria-hidden />Pickup/delivery assumptions ที่ไม่ตรง machine control</li>
              <li><CircleAlert aria-hidden />Exact navigation, card composition หรือ photography</li>
              <li><CircleAlert aria-hidden />Decoration ระหว่าง payment และ machine start</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="design-review__section">
        <div className="design-review__section-head">
          <div>
            <p className="r-eyebrow">APPROVED INPUT ASSETS</p>
            <h2>ภาพจริงที่พร้อมใช้ใน concept</h2>
          </div>
          <p className="design-review__aside-copy">
            ใช้ภาพเป็น product portrait เท่านั้น สถานะ ราคา และความปลอดภัยต้องเป็นข้อมูลสดใน UI
          </p>
        </div>
        <div className="design-review__asset-grid">
          <article className="design-review__asset design-review__asset--wide">
            <div className="design-review__asset-image design-review__asset-image--logo">
              {brandAssets.logoHorizontal && (
                <Image src={brandAssets.logoHorizontal} width={400} height={114} alt="RICHIMO horizontal logo" />
              )}
            </div>
            <div>
              <span>Horizontal logo</span>
              <strong>Prototype light surfaces</strong>
            </div>
          </article>
          <article className="design-review__asset">
            <div className="design-review__asset-image">
              <Image
                src={productAssets.washer}
                width={800}
                height={1115}
                alt="เครื่องซักผ้าเชิงพาณิชย์"
              />
            </div>
            <div>
              <span>Washer portrait</span>
              <strong>Mobile cards / POS hero</strong>
            </div>
          </article>
          <article className="design-review__asset">
            <div className="design-review__asset-image">
              <Image
                src={productAssets.stackedDryer}
                width={449}
                height={1080}
                alt="เครื่องอบผ้าแบบซ้อน"
              />
            </div>
            <div>
              <span>Stacked dryer portrait</span>
              <strong>Service selection / machine detail</strong>
            </div>
          </article>
          <article className="design-review__asset">
            <div className="design-review__asset-image design-review__asset-image--mark">
              {brandAssets.logoMark && (
                <Image src={brandAssets.logoMark} width={1250} height={1250} alt="RICHIMO logo mark" />
              )}
            </div>
            <div>
              <span>Logo mark</span>
              <strong>Compact navigation / app identity</strong>
            </div>
          </article>
        </div>
      </section>

      <section className="design-review__section">
        <div className="design-review__section-head">
          <div>
            <p className="r-eyebrow">GLOBAL DESIGN CAPABILITIES</p>
            <h2>Repository ที่เหมาะกับแต่ละงาน</h2>
          </div>
          <p className="design-review__aside-copy">
            ไม่พบ laundry-specific repository ที่แข็งแรงพอจะใช้เป็นฐานโดยตรง จึงประกอบแนวปฏิบัติจากระบบเฉพาะทาง
          </p>
        </div>
        <div className="design-review__repo-table" role="table" aria-label="Global repository research">
          {repositories.map((repo) => (
            <a href={repo.url} target="_blank" rel="noreferrer" key={repo.name} role="row">
              <span role="cell"><strong>{repo.name}</strong></span>
              <span role="cell">{repo.use}</span>
              <span role="cell" className="design-review__repo-decision">{repo.decision}</span>
              <ArrowUpRight aria-hidden />
            </a>
          ))}
        </div>
      </section>

      <section className="design-review__section">
        <div className="design-review__section-head">
          <div>
            <p className="r-eyebrow">REPRESENTATIVE CONCEPT SET</p>
            <h2>สามหน้าที่ควรออกแบบพร้อมกัน</h2>
          </div>
        </div>
        <div className="design-review__surface-grid">
          {surfaces.map((surface, index) => (
            <article key={surface.label}>
              <span className="design-review__surface-number">0{index + 1}</span>
              <div className="design-review__surface-title">
                <h3>{surface.label}</h3>
                <strong>{surface.score}</strong>
              </div>
              <p>{surface.problem}</p>
              <div className="design-review__surface-direction">
                <ImageIcon aria-hidden />
                <span>{surface.direction}</span>
              </div>
              <Link href={surface.href}>
                ดูหน้าปัจจุบัน <ArrowUpRight aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="design-review__approval">
        <div>
          <p className="r-eyebrow">APPROVED CONCEPT SET · 8.4/10</p>
          <h2>Design V2 ผ่านการอนุมัติแล้ว</h2>
          <p>
            Mobile Home, POS Attract และ Operator Overview ใช้ภาษา Clean Industrial
            Hospitality และผ่าน independent re-review หลังปิด P1 ครบทั้งสามข้อ
          </p>
        </div>
        <div className="design-review__approval-list">
          <span><Check aria-hidden />รักษา payment/machine state separation</span>
          <span><Check aria-hidden />รักษา 48px mobile และ 72px POS targets</span>
          <span><Check aria-hidden />6 e2e flows ผ่านหลัง redesign</span>
          <span><Check aria-hidden />พร้อม rollout ไป transaction และ recovery routes</span>
        </div>
      </section>
    </main>
  );
}
