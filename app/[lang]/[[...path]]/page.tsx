import Image from "next/image";
import { notFound } from "next/navigation";
import {
  brand,
  location,
  features,
  routes,
  navigation,
  translate,
  price,
  categories,
  preferences,
  catalog,
  featured,
  validate,
  quizEnabled,
  type Lang,
} from "../../data";
import { Cards, Art } from "../../ui";
import { Menu, Quiz } from "../../interactive";
import hero from "../../../assets/hero.png";
import space from "../../../assets/space.png";
import bar from "../../../assets/bar.png";

type Params = { lang: Lang; path?: string[] };
export function generateStaticParams() {
  return (["id", "en"] as const).flatMap((lang) => {
    const items = catalog(lang);
    validate(items);
    return [
      ...routes,
      ...(quizEnabled ? ["quiz"] : []),
      ...items.map((p) => "menu/" + p.id),
    ].map((r) => ({ lang, path: r ? r.split("/") : [] }));
  });
}
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang, path = [] } = await params;
  const title =
    catalog(lang).find((p) => p.id === path[1])?.name ??
    navigation(lang)[routes.indexOf(path[0] || "")] ??
    translate(lang)("Kuis Minuman", "Drink Quiz");
  return {
    title: title + " | " + brand + " · " + location,
    description:
      translate(lang)(
        "Jelajahi menu dan ruang " + brand + " di ",
        "Discover the menu and space at " + brand + " in ",
      ) +
      location +
      ".",
  };
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const { lang: l, path = [] } = await params;
  const route = path.join("/");
  const t = translate(l);
  const nav = navigation(l);
  const items = catalog(l);
  const picks = featured.map((id) => items.find((p) => p.id === id)!);
  const link = (to: string, label: string, secondary = false) => (
    <a className={secondary ? "btn outline" : "btn"} href={`/${l}/${to}`}>
      {label}
    </a>
  );
  const logo = (
    <a className="logo" href={"/" + l}>
      {brand}
    </a>
  );
  const links = routes.map((r, i) => (
    <a
      key={r}
      aria-current={(path[0] || "") === r ? "page" : undefined}
      href={"/" + l + (r ? "/" + r : "")}
    >
      {nav[i]}
    </a>
  ));
  const languages = (
    <div className="langs">
      {["id", "en"].map((code) => (
        <a
          key={code}
          href={"/" + [code, ...path].join("/")}
          hrefLang={code}
          aria-current={code === l ? "true" : undefined}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );
  const banner = quizEnabled && (
    <aside>
      <div>
        <small>{t("Kuis Minuman", "Drink Quiz")}</small>
        <h2>{t("Mau minum apa?", "What’s your drink?")}</h2>
        {link("quiz", t("Mulai Kuis", "Start Quiz"))}
      </div>
      <div className="trio">
        {items.slice(1, 4).map((p) => (
          <Art p={p} key={p.id} />
        ))}
      </div>
    </aside>
  );
  const room = (
    <Image
      className="photo"
      src={space}
      sizes="(max-width:740px) 100vw, 50vw"
      alt={t(
        "Ruang duduk dengan dinding bata dan meja kayu",
        "Brick walls and wooden tables in the seating area",
      )}
    />
  );
  const pour = (
    <Image
      className="photo"
      src={bar}
      sizes="(max-width:740px) 100vw, 50vw"
      alt={t("Barista menuangkan susu", "Barista pouring milk")}
    />
  );
  const heading = (tag: string, title: string) => (
    <>
      <small>{tag}</small>
      <h1>{title}</h1>
    </>
  );
  const visit = link("visit", nav[4]);
  const explore = link("space", t("Jelajahi Ruang", "Explore the Space"));
  const viewMenu = link("menu", t("Lihat Menu", "View Menu"));
  const product = items.find((p) => "menu/" + p.id === route);
  function content() {
    if (!route)
      return (
        <>
          <div className="hero">
            <div>
              <small>
                {brand}　/　{location}
              </small>
              <h1>
                Built on Good <em>Coffee.</em>
              </h1>
              <p>
                {t(
                  "Dari espresso yang tegas sampai lembutnya gula aren. Temukan kopi favoritmu di ",
                  "From bold espresso to smooth palm sugar lattes. Find your favourite coffee at ",
                )}
                {brand}.
              </p>
              <div className="actions">
                {viewMenu}
                {link("visit", nav[4], true)}
              </div>
            </div>
            <Image
              className="splash"
              src={hero}
              preload
              sizes="(max-width:740px) 100vw, 50vw"
              alt={picks.map((p) => p.name).join(", ")}
            />
          </div>
          <section className="highlights">
            <small>
              01　/　{t("Pilihan ", "Picks by ")}
              {brand}
            </small>
            <h2>{t("Tiga rasa andalan", "Three signature drinks")}</h2>
            <Cards items={picks} l={l} />
            <a className="all" href={"/" + l + "/menu"}>
              {t("Lihat semua menu", "View full menu")}
            </a>
          </section>
          <section>
            <small>02　/　{nav[2]}</small>
            <h2>
              {t("Kenapa ", "Why ")}
              {brand}?
            </h2>
            <div className="features">
              <Art p={picks[2]} />
              {features(l).map(([a, b], i) => (
                <div key={i}>
                  <small>0{i + 1}</small>
                  <h3>{a}</h3>
                  <p>
                    {i === 1 && !quizEnabled
                      ? t("Pilih dari menu.", "Browse our menu.")
                      : b}
                  </p>
                </div>
              ))}
            </div>
            {link("about", t("Kenali ", "About ") + brand, true)}
          </section>
          {banner}
          <div className="split">
            {room}
            <div>
              <small>03　/　{t("Ruang " + brand, brand + " Space")}</small>
              <h2>{t("Singgah sebentar.", "Stay a little longer.")}</h2>
              <p>
                {t(
                  "Di antara bata merah dan hangatnya kopi, ada ruang untuk obrolan yang lebih lama.",
                  "Surrounded by red brick and the aroma of coffee, settle in for a longer conversation.",
                )}
              </p>
              {explore}
            </div>
          </div>
          <section className="row">
            <div>
              <small>04　/　{nav[4]}</small>
              <h2>{location}</h2>
            </div>
            {link("visit", t("Lihat Lokasi", "View Location"))}
          </section>
        </>
      );
    if (route === "menu")
      return (
        <>
          {heading(brand + "　/　Menu", t("Menu " + brand, brand + " Menu"))}
          <Menu l={l} />
          {banner}
        </>
      );
    if (product)
      return (
        <>
          <a className="link" href={"/" + l + "/menu"}>
            ←　{t("Kembali ke Menu", "Back to Menu")}
          </a>
          <div className="split product">
            <Art p={product} />
            <div>
              {heading(
                categories(l)[product.category] +
                  (product.profile
                    ? "　/　" + preferences(l)[0][product.profile[0]]
                    : ""),
                product.name,
              )}
              <h3>{price(product, l)}</h3>
              <p>{product.detail}</p>
              {visit}
            </div>
          </div>
        </>
      );
    if (route === "quiz" && quizEnabled) return <Quiz l={l} />;
    if (route === "about")
      return (
        <>
          {heading(nav[2], t("Cerita " + brand, "Our Story"))}
          <div className="split">
            {pour}
            <div>
              <h2>Built on Good Coffee.</h2>
              <p>
                {t(
                  "Di " +
                    brand +
                    ", kopi adalah alasan untuk singgah. Ada yang datang untuk espresso, ada yang tinggal lebih lama karena obrolannya.",
                  "At " +
                    brand +
                    ", coffee gives us a reason to pause. Some come for the espresso, others stay for the conversation.",
                )}
              </p>
              {explore}
            </div>
          </div>
        </>
      );
    if (route === "space")
      return (
        <>
          {heading(nav[3], t("Ruang " + brand, "Inside " + brand))}
          <div className="split">
            {room}
            <div>
              <h2>{location}</h2>
              <p>
                {t(
                  "Bata ekspos, meja kayu, dan cahaya hangat. Pilih sudut untuk duduk sambil menikmati kopi.",
                  "Exposed brick, wooden tables and warm light. Pick a corner and settle in with your coffee.",
                )}
              </p>
              <small>{t("Area & Fasilitas", "Seating & Facilities")}</small>
              <p>
                {t(
                  "Area duduk dalam ruang　·　Meja bar",
                  "Indoor seating　·　Bar seating",
                )}
              </p>
            </div>
          </div>
          <div className="split">
            {pour}
            <div>{visit}</div>
          </div>
        </>
      );
    if (route === "visit")
      return (
        <>
          {heading(brand + t("　/　Lokasi", "　/　Location"), nav[4])}
          <div className="split">
            {room}
            <div>
              <small>
                {brand}　/　{location}
              </small>
              <h2>{t("Ruang untuk jeda", "Room for a pause")}</h2>
              <p>
                {t(
                  "Lihat suasana tempat sebelum berkunjung. Kenali tiap sudut dan pilih tempat favoritmu.",
                  "Take a look around before your visit and find your favourite spot.",
                )}
              </p>
              {link("space", nav[3])}
            </div>
          </div>
          <section id="faq">
            <h2>{t("Tanya jawab", "FAQ")}</h2>
            <details open>
              <summary>
                {t("Di mana " + brand + " berada?", "Where is " + brand + "?")}
              </summary>
              <p>{brand + t(" berada di ", " is in ") + location}.</p>
            </details>
            {quizEnabled && (
              <details>
                <summary>
                  {t("Bagaimana cara ikut kuis?", "How do I take the quiz?")}
                </summary>
                <p>
                  <a className="link" href={"/" + l + "/quiz"}>
                    {t("Buka kuis", "Open the quiz")}
                  </a>
                  {t(
                    " dan pilih rasa favoritmu.",
                    " and choose your favourite flavours.",
                  )}
                </p>
              </details>
            )}
            <details>
              <summary>
                {t("Ada pilihan nonkopi?", "Any non-coffee drinks?")}
              </summary>
              <p>
                {items
                  .filter((p) => p.category === 2)
                  .map((p) => p.name)
                  .join(" · ")}
              </p>
            </details>
          </section>
        </>
      );
    notFound();
  }
  return (
    <>
      <header>
        {logo}
        <nav>{links}</nav>
        {languages}
        <details className="mobile">
          <summary aria-label={t("Navigasi", "Navigation")}>☰</summary>
          <nav>{links}</nav>
        </details>
      </header>
      <main className={route ? "inner" : ""}>{content()}</main>
      <footer>
        <div>
          {logo}
          <p>Built on Good Coffee.</p>
        </div>
        <nav>
          {links}
          <a href={"/" + l + "/visit#faq"}>FAQ</a>
        </nav>
        <div>
          <strong>{location}</strong>
          {languages}
        </div>
      </footer>
    </>
  );
}
