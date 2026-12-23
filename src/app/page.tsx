import type { Metadata } from "next";
import Image from "next/image";
import { DoodleUnderline } from "@/components/envelope/doodles";
import { EnvelopeIntro } from "@/components/envelope/envelope-intro";
import { CakeShower } from "@/components/envelope/cake-shower";
import { Deco, PAPER_SHADOW } from "@/components/envelope/deco";
import { Garden } from "@/components/envelope/garden";
import { PaperPage } from "@/components/envelope/paper-page";
import { SpringHeart } from "@/components/envelope/spring-heart";
import { Sprinkles } from "@/components/envelope/sprinkles";
import { STICKER_WIDTH } from "@/components/envelope/sticker-size";
import { AccountAccordion } from "@/components/invitation/account-accordion";
import { Bgm } from "@/components/invitation/bgm";
import { ContactDialog } from "@/components/invitation/contact-dialog";
import { DevEasterEggs } from "@/components/invitation/dev-easter-eggs";
import { Gallery } from "@/components/invitation/gallery";
import { Guestbook } from "@/components/invitation/guestbook";
import { KakaoMap } from "@/components/invitation/kakao-map";
import { Share } from "@/components/invitation/share";
import { TransportList, VenueInfo } from "@/components/invitation/venue-info";
import { WeddingCalendar } from "@/components/invitation/wedding-calendar";
import { Reveal } from "@/components/ui/reveal";
import { invitation } from "@/config/invitation";
import { koreanDateTime } from "@/lib/date";
import { getGalleryImages, getImages } from "@/lib/gallery";
import { handKo } from "./fonts";

export const metadata: Metadata = {
  title: "지수,영우 결혼합니다",
};

const INTRO_BEFORE = "/intro-before.jpg";
const INTRO_AFTER = "/intro-after.jpg";
const FRAME_PHOTO = "/gallery/gallery06.jpeg";
const GREETING_PHOTO = "/envelope/cake.png";
const { groom, bride, venue, accounts, contacts } = invitation;

const GREETING = [
  `서로의 하루를 나누고 함께 걷는 시간이 쌓여
평생을 함께하고 싶은 사이가 되었습니다.`,
  `기쁜 날에는 함께 웃고
힘든 날에는 서로의 손을 잡으며
다가올 계절들을 나란히 걸어가려 합니다.`,
  `따스한 봄을 맞이하는 3월,
저희의 새로운 시작에 함께하시어
자리를 빛내주시면 감사하겠습니다.`,
];

function HandTitle({ children }: { children: string }) {
  return (
    <div className="mb-header flex flex-col items-center">
      <div className="flex flex-col items-center">
        <h2 className="font-serif text-center text-2xl leading-tight font-medium tracking-[0.02em] text-[#1b1b1b] uppercase italic">
          {children}
        </h2>
        <DoodleUnderline className="mt-1 h-2.5 w-full text-[#ad2329]" />
      </div>
    </div>
  );
}

function Sheet({
  title,
  className = "",
  heading,
  children,
}: {
  title: string;
  className?: string;
  heading?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Reveal className={`relative ${className}`}>
      {heading ? (
        <div className="mb-header flex justify-center">
          <h2 className="sr-only">{title}</h2>
          {heading}
        </div>
      ) : (
        <HandTitle>{title}</HandTitle>
      )}
      {children}
    </Reveal>
  );
}

export default async function EnvelopePage() {
  const [gallery, [before, after, art, cake]] = await Promise.all([
    getGalleryImages(),
    getImages([INTRO_BEFORE, INTRO_AFTER, FRAME_PHOTO, GREETING_PHOTO]),
  ]);
  const d = new Date(invitation.date);
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" })
    .format(d)
    .replaceAll("-", " ");
  const names = `${bride.en[0].toUpperCase()}${bride.en.slice(1)} & ${groom.en[0].toUpperCase()}${groom.en.slice(1)}`;

  return (
    <PaperPage className={handKo.variable}>
      <Bgm src={invitation.bgm} />
      <EnvelopeIntro date={date} names={names} before={before} after={after} />
      <div className="flow-root overflow-x-clip *:my-section">
        <Sheet title="Invitation" className="mx-gutter text-center">
          <p className="type-body mt-stack text-ink-soft">
            {koreanDateTime(invitation.date)}
            <br />
            {venue.name} {venue.hall}
          </p>

          <div className="relative mx-auto mt-header w-[25%]">
            <CakeShower>
              <Image
                src={cake.src}
                alt=""
                width={cake.width}
                height={cake.height}
                sizes="(max-width: 600px) 80vw, 340px"
                placeholder="blur"
                blurDataURL={cake.blurDataURL}
                className="aspect-3/3.5 w-full origin-bottom rotate-[2.5deg] object-fill"
                style={{ filter: PAPER_SHADOW }}
              />
            </CakeShower>
            <Sprinkles />
          </div>

          <div className="relative mt-header space-y-stack">
            <Deco
              name="flower4"
              rotate={-14}
              className="absolute -top-10 -right-15 w-24"
            />
            <Deco
              name="flower2"
              rotate={12}
              className="absolute -bottom-24 -left-14 w-20"
            />
            {GREETING.map((paragraph) => (
              <p
                key={paragraph}
                className="type-body whitespace-pre-line text-stone"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* 레이스 액자에 인트로 사진 */}
          <div className="relative mx-auto mt-block w-[62%]">
            <div className="absolute inset-x-[8.5%] top-[8%] bottom-[7.5%] overflow-hidden">
              <Image
                src={art.src}
                alt=""
                fill
                sizes="(max-width: 600px) 50vw, 300px"
                placeholder="blur"
                blurDataURL={art.blurDataURL}
                className="object-cover"
              />
            </div>
            <Deco name="frame" className="relative w-full" wiggle={false} />
          </div>

          <dl className="mt-header inline-grid grid-cols-[auto_auto] items-baseline gap-x-4 gap-y-tight text-left">
            {[groom, bride].map((p) => (
              <div key={p.shortName} className="contents">
                <dt className="type-body text-ink-soft">
                  {p.parents.join(" · ")}
                  <span className="type-body-sm ml-1 text-ink-faint">
                    의 {p.relation}
                  </span>
                </dt>
                <dd className="type-name text-[16px]">{p.shortName}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-block flex justify-center">
            <ContactDialog groom={contacts.groom} bride={contacts.bride} />
          </div>
        </Sheet>

        {/* 3. 사진 */}
        <Sheet title="GALLERY">
          <Gallery images={gallery} />
        </Sheet>

        {/* 3-1. 달력 */}
        <Sheet title="Save The Date">
          <WeddingCalendar date={invitation.date} className="mx-gutter" />
          <Deco
            name="ribbon"
            rotate={-14}
            className="absolute top-15 right-5 w-20"
          />
          <Deco
            name="bouquet"
            rotate={-20}
            className="absolute -bottom-10 left-2 w-20"
          />
        </Sheet>

        {/* 4. 오시는 길 */}
        <Sheet title="LOCATION">
          <KakaoMap lat={venue.lat} lng={venue.lng} className="h-60" />
          <div className="mx-gutter mt-stack space-y-stack">
            <VenueInfo venue={venue} />
            <TransportList items={venue.transport} />
          </div>
        </Sheet>

        {/* 5. 마음 전하실 곳 */}
        <Sheet title="With Heart">
          <div className="mx-gutter space-y-stack">
            <div className="-mt-[calc(var(--spacing-header)-var(--spacing-tight))] pb-2 text-center ">
              <p className="type-body text-stone">마음 전하실 곳</p>
            </div>
            <AccountAccordion
              groups={[
                { title: "신랑측 계좌번호", accounts: accounts.groom },
                { title: "신부측 계좌번호", accounts: accounts.bride },
              ]}
            />
            <p className="type-meta text-center mt-1 text-[10px]">
              참석이 어려우신 분들을 위해 기재하였습니다.
            </p>
          </div>
        </Sheet>

        {/* 6. 방명록 */}
        <Sheet
          title="Leave A Note"
          heading={<Deco name="guestbook" rotate={-3} className="w-20" />}
        >
          <div className="mx-gutter">
            <Guestbook />
          </div>
        </Sheet>

        {/* 7. 마무리 */}
        <Reveal className="flex flex-col items-center gap-stack text-center">
          <div style={{ width: STICKER_WIDTH }}>
            <SpringHeart rotate={-8} />
          </div>
          <p className="font-hand-amatic italic text-2xl text-[#3a3a3a]/70">
            {names}
          </p>
          <div className="mt-2">
            <Share />
          </div>
        </Reveal>
      </div>

      <Garden crop={580} />

      <DevEasterEggs
        bride={bride.en}
        groom={groom.en}
        date={invitation.date.slice(0, 10)}
      />
    </PaperPage>
  );
}
