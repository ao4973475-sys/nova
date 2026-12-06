/* ============ NOVA — Cinematic Men's Store ============ */
/* ---- Config: غيّر رقم الواتساب هنا (بصيغة دولية بدون +) ---- */
const WHATSAPP = "201000000000";
const CURRENCY = { ar: "ج.م", en: "EGP" };
/* ---- إعدادات الدفع والشحن (عدّلها ببياناتك) ---- */
const CFG = {
  WHATSAPP,
  INSTAPAY: "nova@instapay",        // عنوان إنستا باي (IPA) بتاعك
  VCASH: "01000000000",             // رقم فودافون كاش
  CARD_LINK: "",                    // رابط صفحة دفع الكارت من بوابة دفع (Paymob / Kashier / Fawry ...). لو فاضي، خيار الكارت بيظهر "قريباً"
  FREE_SHIP: 2000,                  // الشحن مجاني فوق المبلغ ده
  PROMOS: { NOVA10: { pct: 10 } },  // أكواد الخصم
};

/* ---- Images (Unsplash) — لو عايز تغيّر أي صورة عدّل الـ ID هنا ---- */
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IMG = {
  tee:      "1521572163474-6864f9cf17ab",
  hoodie:   "1556821840-3a63f95609a7",
  jacket:   "1551028719-00167b16eac5",
  jeans:    "1542272604-787c3835535d",
  shirt:    "1602810318383-e386cc2a3ccf",
  sweater:  "1620799140408-edc6dcb6d633",
  blazer:   "1507679799987-c73779587ccf",
  sneakers: "1556906781-9a412961c28c",
  coat:     "1488161628813-04466f872be2",
  street:   "1552374196-1ab2a1c593e8",
  rack:     "1490481651871-ab68de25d43d",
  store:    "1441984904996-e0b6ba687e04",
  portrait: "1480455624313-e29b44bbfde1",
  bomber:   "1591047139829-d91aecb6caea",
};

/* ---- Data ---- */
const PRODUCTS = [
  { id:1,  img:"tee",      cat:"tops",   price:450,  old:550,  badge:"new",  colors:["#f4f1ea","#111","#5b6b4f"], sizes:["S","M","L","XL"],
    ar:{n:"تيشيرت أوفر سايز",d:"قطن 240 جرام بقَصّة واسعة وإحساس ناعم طول اليوم."}, en:{n:"Oversized Tee",d:"240gsm cotton with a relaxed boxy fit, soft all day."} },
  { id:2,  img:"hoodie",   cat:"tops",   price:1250, old:1500, badge:"sale", colors:["#2a2a2e","#8a7a5c","#1d2a44"], sizes:["S","M","L","XL","XXL"],
    ar:{n:"هودي ستريت",d:"فرو داخلي دافي وجيب كنغر وخامة تقيلة للشتا."}, en:{n:"Street Hoodie",d:"Brushed fleece interior, kangaroo pocket, heavyweight feel."} },
  { id:3,  img:"jacket",   cat:"outer",  price:3200, old:null, badge:"new",  colors:["#111","#4a2f1f"], sizes:["M","L","XL"],
    ar:{n:"جاكيت جلد كلاسيك",d:"جلد طبيعي بتفاصيل معدن دهبي وبطانة ناعمة."}, en:{n:"Classic Leather Jacket",d:"Genuine leather with gold-tone hardware and soft lining."} },
  { id:4,  img:"jeans",    cat:"bottom", price:1100, old:null, badge:null,   colors:["#2b3a55","#111"], sizes:["30","32","34","36"],
    ar:{n:"جينز سليم فيت",d:"دنيم مرن بقَصّة سليم مريحة وثبات لون ممتاز."}, en:{n:"Slim Fit Jeans",d:"Stretch denim in a clean slim cut with lasting colour."} },
  { id:5,  img:"shirt",    cat:"tops",   price:890,  old:null, badge:null,   colors:["#f4f1ea","#8fa3b8","#111"], sizes:["S","M","L","XL"],
    ar:{n:"قميص كتان",d:"كتان خفيف بيتنفس، مناسب للخروج والشغل."}, en:{n:"Linen Shirt",d:"Breathable lightweight linen for work and weekends."} },
  { id:6,  img:"sweater",  cat:"tops",   price:980,  old:1200, badge:"sale", colors:["#d9c8a6","#3a3a3f"], sizes:["S","M","L","XL"],
    ar:{n:"سويتر تريكو",d:"تريكو ناعم بياقة مدورة ودفا من غير تقل."}, en:{n:"Knit Sweater",d:"Soft knit crew neck — warm without the bulk."} },
  { id:7,  img:"blazer",   cat:"outer",  price:2800, old:null, badge:"new",  colors:["#16161a","#2c3340"], sizes:["M","L","XL"],
    ar:{n:"بليزر سمارت",d:"تفصيل أنيق يخليك مختلف في أي مناسبة."}, en:{n:"Smart Blazer",d:"Sharp tailoring that elevates any occasion."} },
  { id:8,  img:"sneakers", cat:"shoes",  price:1900, old:2300, badge:"sale", colors:["#f4f1ea","#111"], sizes:["41","42","43","44","45"],
    ar:{n:"سنيكرز أربان",d:"نعل مريح بتصميم عصري يمشي مع كل لبس."}, en:{n:"Urban Sneakers",d:"Cushioned sole, modern profile, goes with everything."} },
  { id:9,  img:"coat",     cat:"outer",  price:2100, old:null, badge:null,   colors:["#6b5a45","#222"], sizes:["M","L","XL"],
    ar:{n:"معطف طويل",d:"معطف صوف بقَصّة طويلة لإطلالة سينمائية."}, en:{n:"Long Coat",d:"Wool-blend long cut for a cinematic silhouette."} },
  { id:10, img:"bomber",   cat:"outer",  price:1750, old:null, badge:"new",  colors:["#2f3a2c","#111"], sizes:["S","M","L","XL"],
    ar:{n:"جاكيت بومبر",d:"بومبر خفيف مقاوم للهواء بتفاصيل ريب.",},  en:{n:"Bomber Jacket",d:"Lightweight wind-resistant bomber with rib trims."} },
  { id:11, img:"street",   cat:"tops",   price:1350, old:null, badge:null,   colors:["#aab0b6","#111"], sizes:["S","M","L","XL"],
    ar:{n:"سويت شيرت كلاسيك",d:"قطن فرنساوي بقَصّة مريحة للاستخدام اليومي."}, en:{n:"Classic Sweatshirt",d:"French terry cotton in an easy everyday fit."} },
  { id:12, img:"rack",     cat:"bottom", price:950,  old:1100, badge:"sale", colors:["#4d5242","#111","#b8a98a"], sizes:["30","32","34","36"],
    ar:{n:"بنطلون كارجو",d:"جيوب عملية وخامة قوية بستايل ستريت.",},  en:{n:"Cargo Pants",d:"Practical pockets, tough fabric, street attitude."} },
];

const CATS = [
  { key:"all",    ar:"الكل",      en:"All" },
  { key:"tops",   ar:"توب",       en:"Tops" },
  { key:"bottom", ar:"بناطيل",    en:"Bottoms" },
  { key:"outer",  ar:"جاكيتات",   en:"Outerwear" },
  { key:"shoes",  ar:"أحذية",     en:"Shoes" },
];
const COLLECTIONS = [
  { key:"tops",   img:"hoodie",  ar:"توب وهوديز",  en:"Tops & Hoodies", n:5 },
  { key:"outer",  img:"jacket",  ar:"جاكيتات",     en:"Outerwear",      n:4 },
  { key:"bottom", img:"jeans",   ar:"بناطيل",      en:"Bottoms",        n:2 },
  { key:"shoes",  img:"sneakers",ar:"أحذية",       en:"Shoes",          n:1 },
];
const LOOKS = ["street","coat","blazer","hoodie","jacket","portrait"];

const I18N = {
  ar:{ nav_home:"الرئيسية",nav_collections:"المجموعات",nav_shop:"المتجر",nav_story:"قصتنا",nav_look:"لوك بوك",nav_contact:"تواصل",
    h1_k:"كوليكشن شتاء 2026",h1_t:"ستايلك. قصتك.",h1_p:"ملابس رجالي شبابي بتصميم جريء وخامات تعيش. اسحب لتبدأ الرحلة.",
    cta_shop:"تسوق الآن",cta_col:"اكتشف المجموعات",scroll:"اسكرول",
    h2_k:"الخامة",h2_t:"قطن فاخر. إحساس مختلف.",h2_p:"كل قطعة بتتفصل من أجود الخامات عشان تفضل معاك سنين.",
    h3_k:"القَصّة",h3_t:"قَصّات بتقولك أنت مين.",h3_p:"من الأوفر سايز للسليم فيت — اختار اللي يشبهك.",
    col_k:"المجموعات",col_t:"اختار عالمك",shop_k:"المتجر",shop_t:"وصل حديثاً",
    s1_t:"تصميم يبدأ من الشارع",s1_p:"بنراقب الستايل الحقيقي ونحوّله لقطع تلبسها كل يوم بثقة.",
    s2_t:"خامات تعيش",s2_p:"قطن مصري وأقمشة مختارة بعناية، مش بتتغير مع الغسيل.",
    s3_t:"توصيل لحد بابك",s3_p:"شحن سريع لكل المحافظات واستبدال سهل خلال 14 يوم.",
    st1:"عميل سعيد",st2:"قطعة مميزة",st3:"محافظة نوصلها",st4:"تقييم العملاء",
    look_k:"لوك بوك",look_t:"ستايل الموسم",news_t:"خصم 10% على أول طلب",news_p:"اشترك في النشرة واوصلك أحدث الكوليكشنز والعروض الحصرية.",news_btn:"اشترك",
    foot_p:"ستايل رجالي شبابي بروح سينمائية.",rights:"جميع الحقوق محفوظة",
    cart_t:"سلة التسوق",subtotal:"الإجمالي",checkout:"إتمام الطلب عبر واتساب",
    empty:"السلة فاضية 🛒",added:"اتضافت للسلة ✓",quick:"عرض سريع",add:"أضف للسلة",size:"المقاس",pickSize:"اختار المقاس الأول",
    new:"جديد",sale:"خصم",items:"قطعة",subscribed:"تم الاشتراك — شكراً! 🎉",wish:"اتضاف للمفضلة",piece:"قطعة"},
  en:{ nav_home:"Home",nav_collections:"Collections",nav_shop:"Shop",nav_story:"Story",nav_look:"Lookbook",nav_contact:"Contact",
    h1_k:"Winter Collection 2026",h1_t:"Your Style. Your Story.",h1_p:"Young men's fashion with bold design and fabrics that last. Scroll to begin.",
    cta_shop:"Shop Now",cta_col:"Explore Collections",scroll:"SCROLL",
    h2_k:"The Fabric",h2_t:"Premium Cotton. Real Feel.",h2_p:"Every piece is cut from top-grade materials built to stay with you for years.",
    h3_k:"The Fit",h3_t:"Cuts That Say Who You Are.",h3_p:"From oversized to slim — pick the fit that's you.",
    col_k:"Collections",col_t:"Choose Your World",shop_k:"The Shop",shop_t:"New Arrivals",
    s1_t:"Design Born on the Street",s1_p:"We watch real street style and turn it into pieces you wear with confidence.",
    s2_t:"Fabrics That Last",s2_p:"Egyptian cotton and carefully picked fabrics that hold up wash after wash.",
    s3_t:"Delivered to Your Door",s3_p:"Fast shipping nationwide and easy 14-day exchanges.",
    st1:"Happy Customers",st2:"Signature Pieces",st3:"Governorates Served",st4:"Customer Rating",
    look_k:"Lookbook",look_t:"Season Style",news_t:"10% Off Your First Order",news_p:"Join the list for new drops and exclusive offers.",news_btn:"Subscribe",
    foot_p:"Young men's style with a cinematic soul.",rights:"All rights reserved",
    cart_t:"Shopping Cart",subtotal:"Total",checkout:"Checkout via WhatsApp",
    empty:"Your cart is empty 🛒",added:"Added to cart ✓",quick:"Quick View",add:"Add to Cart",size:"Size",pickSize:"Please pick a size first",
    new:"NEW",sale:"SALE",items:"items",subscribed:"Subscribed — thank you! 🎉",wish:"Saved to wishlist",piece:"pcs"},
};

Object.assign(I18N.ar, {
  ann:"🚚 شحن مجاني للطلبات فوق 2,000 ج.م — استخدم كود NOVA10 لخصم 10%",
  tr1_t:"شحن لكل المحافظات",tr1_s:"توصيل لحد باب البيت",tr2_t:"استبدال خلال 14 يوم",tr2_s:"من غير تعقيد",
  tr3_t:"دفع مرن وآمن",tr3_s:"كاش، إنستا باي، فودافون كاش، فيزا",tr4_t:"دعم على واتساب",tr4_s:"بنرد عليك في أسرع وقت",
  faq_k:"أسئلة شائعة",faq_t:"محتاج تعرف إيه؟",
  q1:"إزاي أدفع؟",a1:"تقدر تدفع كاش عند الاستلام، أو تحويل إنستا باي، أو فودافون كاش، أو بالفيزا/ماستر كارد من خلال صفحة دفع آمنة.",
  q2:"التوصيل بياخد قد إيه؟",a2:"من 2 لـ 4 أيام عمل داخل القاهرة والجيزة والإسكندرية، ومن 3 لـ 6 أيام باقي المحافظات.",
  q3:"ينفع أستبدل أو أرجّع؟",a3:"أكيد، الاستبدال متاح خلال 14 يوم من الاستلام بشرط إن القطعة بحالتها ومعاها التيكت.",
  q4:"إزاي أعرف مقاسي؟",a4:"اختار المقاس من صفحة المنتج، ولو محتار ابعتلنا طولك ووزنك على واتساب ونرشحلك المقاس المناسب.",
  search_ph:"ابحث عن منتج...",sort_def:"الترتيب الافتراضي",sort_lo:"السعر: الأقل أولاً",sort_hi:"السعر: الأعلى أولاً",noRes:"مفيش منتجات مطابقة 🔍",
  ship_left:"فاضل {n} وتاخد شحن مجاني 🚚",ship_free:"🎉 الشحن عليك مجاني!",checkout:"إتمام الطلب",
  co_title:"إتمام الطلب",s_info:"البيانات",s_pay:"الدفع",s_review:"المراجعة",
  f_name:"الاسم بالكامل",f_phone:"رقم الموبايل",f_gov:"المحافظة",f_addr:"العنوان بالتفصيل",f_notes:"ملاحظات (اختياري)",
  next:"التالي",back:"رجوع",confirm:"تأكيد الطلب",
  err_name:"اكتب اسمك بالكامل",err_phone:"رقم الموبايل مش صحيح (مثال: 01012345678)",err_addr:"اكتب العنوان بالتفصيل",
  co_sum:"ملخص الطلب",promo_ph:"كود الخصم",promo_apply:"تطبيق",promo_ok:"تم تطبيق الخصم ✓",promo_bad:"الكود غير صحيح",
  co_sub:"المجموع الفرعي",co_disc:"الخصم",co_ship:"الشحن",co_free:"مجاني",co_total:"الإجمالي",
  p_cod:"الدفع عند الاستلام",p_cod_s:"ادفع كاش للمندوب",p_ipa:"إنستا باي",p_ipa_s:"تحويل فوري على عنوان الدفع",
  p_vc:"فودافون كاش",p_vc_s:"حوّل على محفظتنا",p_card:"فيزا / ماستر كارد",p_card_s:"دفع آمن أونلاين",soon:"قريباً",
  d_cod:"هتدفع قيمة الطلب كاش للمندوب وقت الاستلام. تقدر تفتح الشحنة وتعاينها.",
  d_ipa:"حوّل مبلغ {a} على عنوان إنستا باي التالي:",d_vc:"حوّل مبلغ {a} على رقم فودافون كاش التالي:",
  d_proof:"بعد تأكيد الطلب هنفتحلك واتساب، ابعت لنا صورة التحويل لتأكيد الطلب.",ref:"رقم العملية (اختياري)",copy:"نسخ",copied:"تم النسخ ✓",
  d_card:"بعد تأكيد الطلب هتتحول لصفحة دفع آمنة لإتمام الدفع بالفيزا أو الماستر كارد.",
  r_cust:"العميل",r_phone:"الموبايل",r_addr:"التوصيل إلى",r_pay:"طريقة الدفع",
  ok_t:"تم استلام طلبك! 🎉",ok_p:"هنتواصل معاك على واتساب لتأكيد الطلب. لو واتساب ماتفتحش، اضغط الزرار تحت.",
  ok_no:"رقم الطلب",ok_wa:"فتح واتساب",ok_card:"ادفع بالكارت الآن",ok_back:"متابعة التسوق"
});
Object.assign(I18N.en, {
  ann:"🚚 Free shipping over EGP 2,000 — use code NOVA10 for 10% off",
  tr1_t:"Nationwide Shipping",tr1_s:"Delivered to your door",tr2_t:"14-Day Exchange",tr2_s:"Hassle free",
  tr3_t:"Flexible, Secure Payment",tr3_s:"Cash, InstaPay, Vodafone Cash, Visa",tr4_t:"WhatsApp Support",tr4_s:"We reply fast",
  faq_k:"FAQ",faq_t:"Good to Know",
  q1:"How can I pay?",a1:"Pay cash on delivery, via InstaPay, Vodafone Cash, or by Visa/Mastercard through a secure payment page.",
  q2:"How long is delivery?",a2:"2–4 business days in Cairo, Giza and Alexandria, and 3–6 days for other governorates.",
  q3:"Can I exchange or return?",a3:"Sure — exchanges are available within 14 days of delivery if the item is unused with tags attached.",
  q4:"How do I find my size?",a4:"Pick your size on the product page. Unsure? Send us your height and weight on WhatsApp and we'll recommend one.",
  search_ph:"Search products...",sort_def:"Default order",sort_lo:"Price: Low to High",sort_hi:"Price: High to Low",noRes:"No matching products 🔍",
  ship_left:"Add {n} more for free shipping 🚚",ship_free:"🎉 You've got free shipping!",checkout:"Checkout",
  co_title:"Checkout",s_info:"Details",s_pay:"Payment",s_review:"Review",
  f_name:"Full name",f_phone:"Mobile number",f_gov:"Governorate",f_addr:"Full address",f_notes:"Notes (optional)",
  next:"Next",back:"Back",confirm:"Confirm Order",
  err_name:"Please enter your full name",err_phone:"Invalid mobile number (e.g. 01012345678)",err_addr:"Please enter your full address",
  co_sum:"Order Summary",promo_ph:"Promo code",promo_apply:"Apply",promo_ok:"Discount applied ✓",promo_bad:"Invalid code",
  co_sub:"Subtotal",co_disc:"Discount",co_ship:"Shipping",co_free:"Free",co_total:"Total",
  p_cod:"Cash on Delivery",p_cod_s:"Pay cash to the courier",p_ipa:"InstaPay",p_ipa_s:"Instant transfer to our address",
  p_vc:"Vodafone Cash",p_vc_s:"Transfer to our wallet",p_card:"Visa / Mastercard",p_card_s:"Secure online payment",soon:"Soon",
  d_cod:"You'll pay the order amount in cash to the courier on delivery. You can inspect the parcel first.",
  d_ipa:"Transfer {a} to this InstaPay address:",d_vc:"Transfer {a} to this Vodafone Cash number:",
  d_proof:"After confirming, WhatsApp opens — send us the transfer screenshot to confirm your order.",ref:"Transaction ref (optional)",copy:"Copy",copied:"Copied ✓",
  d_card:"After confirming, you'll be taken to a secure payment page to pay by Visa or Mastercard.",
  r_cust:"Customer",r_phone:"Mobile",r_addr:"Deliver to",r_pay:"Payment",
  ok_t:"Order received! 🎉",ok_p:"We'll contact you on WhatsApp to confirm. If it didn't open, tap the button below.",
  ok_no:"Order number",ok_wa:"Open WhatsApp",ok_card:"Pay by card now",ok_back:"Continue shopping"
});

/* ---- State ---- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let lang = store.get("nova_lang", "ar");
let theme = store.get("nova_theme", matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
let cart = store.get("nova_cart", []);
let wishlist = store.get("nova_wish", []);
let filter = "all", query = "", sortBy = "def";
const t = k => I18N[lang][k] ?? k;
const fmt = n => lang === "ar" ? `${n.toLocaleString("ar-EG")} ${CURRENCY.ar}` : `${CURRENCY.en} ${n.toLocaleString("en-US")}`;
const prod = id => PRODUCTS.find(p => p.id === id);

/* ---- Image fallback ---- */
document.addEventListener("error", e => {
  const el = e.target;
  if (el.tagName === "IMG" && !el.dataset.fb) {
    el.dataset.fb = 1;
    el.src = "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2a2418'/><stop offset='1' stop-color='#0b0b0d'/></linearGradient></defs><rect width='400' height='500' fill='url(#g)'/><text x='200' y='260' fill='#d8ae5a' font-size='42' text-anchor='middle' font-family='sans-serif' letter-spacing='8'>NOVA</text></svg>`);
  }
}, true);

/* ---- i18n / theme ---- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  renderFilters(); renderProducts(); renderCollections(); renderCart();
  if ($("#modal").classList.contains("open")) closeModal();
  if ($("#checkout").classList.contains("open") && co) renderCo();
}
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  initDust();
}
$("#langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; store.set("nova_lang", lang); applyLang(); };
$("#themeBtn").onclick = () => { theme = theme === "dark" ? "light" : "dark"; store.set("nova_theme", theme); applyTheme(); };

/* ---- Render ---- */
function ring3d() {
  const ring = $("#ring");
  const items = ["tee","hoodie","jacket","jeans","blazer","sneakers","coat","bomber"];
  ring.innerHTML = items.map((k, i) => {
    const p = PRODUCTS.find(x => x.img === k);
    return `<div class="card3d" data-i="${i}"><img src="${U(IMG[k], 500)}" alt="" loading="eager"><span>${p ? p.en.n : ""}</span></div>`;
  }).join("");
}
function renderFilters() {
  $("#filters").innerHTML = CATS.map(c => `<button class="chip ${c.key === filter ? "on" : ""}" data-c="${c.key}">${c[lang]}</button>`).join("");
  $$(".chip").forEach(b => b.onclick = () => { filter = b.dataset.c; renderFilters(); renderProducts(); });
}
function renderCollections() {
  $("#collectionsGrid").innerHTML = COLLECTIONS.map((c, i) => `
    <div class="col-card tilt reveal zoom" data-c="${c.key}" style="transition-delay:${i * .12}s">
      <img src="${U(IMG[c.img], 700)}" alt="${c[lang]}" loading="lazy">
      <div class="col-info"><small>${c.n} ${t("piece")}</small><h3>${c[lang]}</h3></div>
    </div>`).join("");
  $$(".col-card").forEach(c => c.onclick = () => {
    filter = c.dataset.c; renderFilters(); renderProducts();
    $("#shop").scrollIntoView({ behavior: "smooth" });
  });
  bindTilt(); observeReveal();
}
function renderProducts() {
  const qq = query.trim().toLowerCase();
  let list = PRODUCTS.filter(p => (filter === "all" || p.cat === filter) &&
    (!qq || p.ar.n.toLowerCase().includes(qq) || p.en.n.toLowerCase().includes(qq)));
  if (sortBy === "lo") list = [...list].sort((a, b) => a.price - b.price);
  if (sortBy === "hi") list = [...list].sort((a, b) => b.price - a.price);
  $("#products").innerHTML = !list.length ? `<div class="no-res">${t("noRes")}</div>` : list.map((p, i) => `
    <article class="product tilt" style="animation-delay:${i * .06}s" data-id="${p.id}">
      <div class="p-img" data-open="${p.id}">
        ${p.badge ? `<span class="tag ${p.badge}">${t(p.badge)}</span>` : ""}
        <button class="wish ${wishlist.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="wishlist">${wishlist.includes(p.id) ? "♥" : "♡"}</button>
        <img src="${U(IMG[p.img], 700)}" alt="${p[lang].n}" loading="lazy">
        <div class="quick">${t("quick")}</div>
      </div>
      <div class="p-info">
        <div class="p-cat">${CATS.find(c => c.key === p.cat)[lang]}</div>
        <div class="p-name">${p[lang].n}</div>
        <div class="p-row">
          <div><span class="price">${fmt(p.price)}${p.old ? `<s>${fmt(p.old)}</s>` : ""}</span>
            <div class="swatches" style="margin-top:8px">${p.colors.map(c => `<i style="background:${c}"></i>`).join("")}</div></div>
          <button class="add" data-add="${p.id}" aria-label="add">+</button>
        </div>
      </div>
    </article>`).join("");
  $$("[data-open]").forEach(el => el.onclick = e => { if (!e.target.closest(".wish")) openModal(+el.dataset.open); });
  $$("[data-add]").forEach(b => b.onclick = () => openModal(+b.dataset.add));
  $$("[data-wish]").forEach(b => b.onclick = e => {
    e.stopPropagation(); const id = +b.dataset.wish;
    wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
    store.set("nova_wish", wishlist); b.classList.toggle("on"); b.textContent = wishlist.includes(id) ? "♥" : "♡";
    if (wishlist.includes(id)) toast(t("wish"));
  });
  bindTilt();
}
function renderLook() {
  $("#lookTrack").innerHTML = LOOKS.map((k, i) => `<div class="look-item"><img src="${U(IMG[k], MOBILE ? 520 : 800)}" alt="" decoding="async" loading="${i < 3 ? "eager" : "lazy"}"><b>LOOK 0${i + 1}</b></div>`).join("");
}
function setStoryImages() {
  const ks = ["street", "tee", "store"];
  $$(".story-img").forEach((el, i) => el.style.backgroundImage = `url(${U(IMG[ks[i]], 900)})`);
}

/* ---- Modal ---- */
let selSize = null;
function openModal(id) {
  const p = prod(id); selSize = null;
  $("#modalCard").innerHTML = `
    <div class="m-img"><img src="${U(IMG[p.img], 900)}" alt=""></div>
    <div class="m-info">
      <button class="icon-btn m-close" id="mClose">✕</button>
      <span class="p-cat">${CATS.find(c => c.key === p.cat)[lang]}</span>
      <h3>${p[lang].n}</h3>
      <div class="price" style="font-size:1.5rem">${fmt(p.price)}${p.old ? `<s>${fmt(p.old)}</s>` : ""}</div>
      <p>${p[lang].d}</p>
      <div class="lbl">${t("size")}</div>
      <div class="sizes">${p.sizes.map(s => `<button class="size" data-s="${s}">${s}</button>`).join("")}</div>
      <div class="swatches">${p.colors.map(c => `<i style="background:${c};width:22px;height:22px"></i>`).join("")}</div>
      <button class="btn full" id="mAdd" style="margin-top:auto">${t("add")}</button>
    </div>`;
  $("#modal").classList.add("open");
  $("#mClose").onclick = closeModal;
  $$(".size").forEach(b => b.onclick = () => { $$(".size").forEach(x => x.classList.remove("on")); b.classList.add("on"); selSize = b.dataset.s; });
  $("#mAdd").onclick = () => { if (!selSize) return toast(t("pickSize")); addToCart(id, selSize); closeModal(); openCart(); };
}
function closeModal() { $("#modal").classList.remove("open"); }
$("#modal").onclick = e => { if (e.target.id === "modal") closeModal(); };

/* ---- Cart ---- */
function addToCart(id, size) {
  const ex = cart.find(i => i.id === id && i.size === size);
  ex ? ex.q++ : cart.push({ id, size, q: 1 });
  saveCart(); toast(t("added"));
  const b = $("#cartCount"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
}
function saveCart() { store.set("nova_cart", cart); renderCart(); }
function renderCart() {
  const box = $("#cartItems");
  box.innerHTML = cart.length ? cart.map((it, i) => {
    const p = prod(it.id);
    return `<div class="c-item"><img src="${U(IMG[p.img], 300)}" alt="">
      <div><h4>${p[lang].n}</h4><small>${t("size")}: ${it.size}</small><br>
        <div class="qty"><button data-q="${i}" data-d="-1">−</button><span>${it.q}</span><button data-q="${i}" data-d="1">+</button></div></div>
      <div style="text-align:end"><button class="c-del" data-del="${i}">✕</button><div class="price" style="margin-top:30px">${fmt(p.price * it.q)}</div></div></div>`;
  }).join("") : `<div class="empty">${t("empty")}</div>`;
  $$("[data-q]").forEach(b => b.onclick = () => { const it = cart[+b.dataset.q]; it.q += +b.dataset.d; if (it.q < 1) cart.splice(+b.dataset.q, 1); saveCart(); });
  $$("[data-del]").forEach(b => b.onclick = () => { cart.splice(+b.dataset.del, 1); saveCart(); });
  $("#cartCount").textContent = cart.reduce((a, i) => a + i.q, 0);
  const sub = cart.reduce((a, i) => a + prod(i.id).price * i.q, 0);
  $("#cartTotal").textContent = fmt(sub);
  const left = CFG.FREE_SHIP - sub;
  $("#shipMsg").textContent = !cart.length ? "" : left > 0 ? t("ship_left").replace("{n}", fmt(left)) : t("ship_free");
  $("#shipFill").style.width = (cart.length ? clamp(sub / CFG.FREE_SHIP) * 100 : 0) + "%";
}
function openCart() { $("#drawer").classList.add("open"); $("#overlay").classList.add("show"); }
function closeCart() { $("#drawer").classList.remove("open"); $("#overlay").classList.remove("show"); }
$("#cartBtn").onclick = openCart; $("#closeCart").onclick = closeCart; $("#overlay").onclick = closeCart;
/* ============ Checkout ============ */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const GOVS = [
  { k: "cairo", ar: "القاهرة", en: "Cairo", fee: 50 },
  { k: "giza", ar: "الجيزة", en: "Giza", fee: 50 },
  { k: "alex", ar: "الإسكندرية", en: "Alexandria", fee: 60 },
  { k: "qal", ar: "القليوبية", en: "Qalyubia", fee: 60 },
  { k: "delta", ar: "الدلتا (غربية/دقهلية/شرقية/منوفية/بحيرة...)", en: "Delta governorates", fee: 70 },
  { k: "canal", ar: "القناة (بورسعيد/الإسماعيلية/السويس)", en: "Canal cities", fee: 75 },
  { k: "upper", ar: "الصعيد", en: "Upper Egypt", fee: 90 },
  { k: "other", ar: "باقي المحافظات", en: "Other governorates", fee: 110 },
];
const PAYS = [
  { k: "cod",      n: "p_cod",  s: "p_cod_s",  b: ["cod"] },
  { k: "instapay", n: "p_ipa",  s: "p_ipa_s",  b: ["ipa"] },
  { k: "vcash",    n: "p_vc",   s: "p_vc_s",   b: ["vc"] },
  { k: "card",     n: "p_card", s: "p_card_s", b: ["visa", "mc"] },
];
const badge = k => ({ visa: `<span class="pb visa">VISA</span>`, mc: `<span class="pb mc"><i></i><i></i></span>`, ipa: `<span class="pb ipa">InstaPay</span>`, vc: `<span class="pb vc">Vodafone Cash</span>`, cod: `<span class="pb cod">COD</span>` }[k]);
let co = null;
const resetCo = () => co = { step: 1, pay: "cod", promo: null, ref: "", done: null, f: { name: "", phone: "", gov: "cairo", addr: "", notes: "" } };
const normPhone = s => s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s-]/g, "");

function calc() {
  const sub = cart.reduce((a, i) => a + prod(i.id).price * i.q, 0);
  const disc = co.promo ? Math.round(sub * co.promo.pct / 100) : 0;
  const gov = GOVS.find(g => g.k === co.f.gov);
  const ship = sub - disc >= CFG.FREE_SHIP ? 0 : gov.fee;
  return { sub, disc, ship, total: sub - disc + ship, gov };
}
function openCheckout() {
  if (!cart.length) return toast(t("empty"));
  closeCart(); resetCo(); renderCo(); $("#checkout").classList.add("open");
}
function closeCheckout() { $("#checkout").classList.remove("open"); }
$("#checkoutBtn").onclick = openCheckout;
$("#checkout").onclick = e => { if (e.target.id === "checkout") closeCheckout(); };

function copyText(txt) {
  const ok = () => toast(t("copied"));
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, ok); else ok();
}
function validInfo() {
  const f = co.f;
  if (f.name.trim().length < 3) return ["fName", t("err_name")];
  if (!/^01[0125]\d{8}$/.test(normPhone(f.phone))) return ["fPhone", t("err_phone")];
  if (f.addr.trim().length < 8) return ["fAddr", t("err_addr")];
  return null;
}
function sumHtml(c) {
  return `<aside class="co-sum"><h4>${t("co_sum")}</h4>
    <div class="co-items">${cart.map(it => { const p = prod(it.id); return `<div class="co-it"><img src="${U(IMG[p.img], 200)}" alt=""><div><b>${p[lang].n}</b><small>${t("size")}: ${it.size} × ${it.q}</small></div><span>${fmt(p.price * it.q)}</span></div>`; }).join("")}</div>
    <div class="promo"><input id="promoIn" placeholder="${t("promo_ph")}" value="${co.promo ? esc(co.promo.code) : ""}"><button class="chip" id="promoBtn">${t("promo_apply")}</button></div>
    <div class="row"><span>${t("co_sub")}</span><b>${fmt(c.sub)}</b></div>
    ${c.disc ? `<div class="row disc"><span>${t("co_disc")}</span><b>−${fmt(c.disc)}</b></div>` : ""}
    <div class="row"><span>${t("co_ship")}</span><b>${c.ship ? fmt(c.ship) : t("co_free")}</b></div>
    <div class="row tot"><span>${t("co_total")}</span><b>${fmt(c.total)}</b></div></aside>`;
}
function payDetail(c) {
  const amt = fmt(c.total);
  if (co.pay === "cod") return `<div class="pay-detail"><p>${t("d_cod")}</p></div>`;
  if (co.pay === "card") return `<div class="pay-detail"><p>${t("d_card")}</p><div class="pbs">${badge("visa")}${badge("mc")}</div></div>`;
  const isI = co.pay === "instapay", val = isI ? CFG.INSTAPAY : CFG.VCASH;
  return `<div class="pay-detail"><p>${t(isI ? "d_ipa" : "d_vc").replace("{a}", `<b>${amt}</b>`)}</p>
    <div class="copy"><code dir="ltr">${esc(val)}</code><button class="chip" data-copy="${esc(val)}">${t("copy")}</button></div>
    <div class="fld"><label>${t("ref")}</label><input id="refIn" dir="ltr" value="${esc(co.ref)}"></div><small>${t("d_proof")}</small></div>`;
}
function renderCo() {
  const el = $("#coCard"), c = calc(), f = co.f, steps = ["s_info", "s_pay", "s_review"];
  let body = "";
  if (co.done) {
    const d = co.done, card = d.pay === "card" && CFG.CARD_LINK;
    body = `<div class="success">
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="41"/><path d="M32 52l13 13 24-28"/></svg>
      <h3>${t("ok_t")}</h3><p>${t("ok_p")}</p>
      <div><small style="color:var(--muted)">${t("ok_no")}</small><div class="ord-no">${d.no}</div></div>
      <div class="nav-row">${card ? `<a class="btn" href="${esc(CFG.CARD_LINK)}" target="_blank" rel="noopener">${t("ok_card")}</a>` : ""}
        <a class="btn ${card ? "ghost" : ""}" href="${esc(d.wa)}" target="_blank" rel="noopener">${t("ok_wa")}</a>
        <button class="btn ghost" id="okBack">${t("ok_back")}</button></div></div>`;
  } else {
    let main = "";
    if (co.step === 1) {
      main = `<div class="fld"><label>${t("f_name")}</label><input id="fName" autocomplete="name" value="${esc(f.name)}"></div>
        <div class="fld"><label>${t("f_phone")}</label><input id="fPhone" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="01XXXXXXXXX" value="${esc(f.phone)}"></div>
        <div class="fld"><label>${t("f_gov")}</label><select id="fGov">${GOVS.map(g => `<option value="${g.k}" ${g.k === f.gov ? "selected" : ""}>${g[lang]} — ${fmt(g.fee)}</option>`).join("")}</select></div>
        <div class="fld"><label>${t("f_addr")}</label><textarea id="fAddr" rows="2" autocomplete="street-address">${esc(f.addr)}</textarea></div>
        <div class="fld"><label>${t("f_notes")}</label><input id="fNotes" value="${esc(f.notes)}"></div>
        <div class="nav-row"><button class="btn" id="coNext">${t("next")}</button></div>`;
    } else if (co.step === 2) {
      main = `<div class="pay-list">${PAYS.map(p => {
        const off = p.k === "card" && !CFG.CARD_LINK;
        return `<button class="pay-opt ${co.pay === p.k ? "on" : ""}" data-p="${p.k}" ${off ? "disabled" : ""}><span class="radio"></span>
          <div><b>${t(p.n)}${off ? ` <small>(${t("soon")})</small>` : ""}</b><small>${t(p.s)}</small></div><span class="pbs">${p.b.map(badge).join("")}</span></button>`;
      }).join("")}</div>${payDetail(c)}
        <div class="nav-row"><button class="btn ghost" id="coBack">${t("back")}</button><button class="btn" id="coNext">${t("next")}</button></div>`;
    } else {
      const pay = PAYS.find(p => p.k === co.pay);
      main = `<div class="rev">
        <div><span>${t("r_cust")}</span><b>${esc(f.name)}</b></div>
        <div><span>${t("r_phone")}</span><b dir="ltr">${esc(normPhone(f.phone))}</b></div>
        <div><span>${t("r_addr")}</span><b>${esc(f.addr)} — ${c.gov[lang]}</b></div>
        <div><span>${t("r_pay")}</span><b>${t(pay.n)}</b></div></div>
        <div class="nav-row"><button class="btn ghost" id="coBack">${t("back")}</button><button class="btn" id="coConfirm">${t("confirm")} · ${fmt(c.total)}</button></div>`;
    }
    body = `<div class="co-main">${main}</div>${sumHtml(c)}`;
  }
  el.innerHTML = `<div class="co-head"><h3>${t("co_title")}</h3><button class="icon-btn" id="coClose" aria-label="Close">✕</button></div>
    ${co.done ? "" : `<div class="steps">${steps.map((s, i) => `<div class="st ${co.step === i + 1 ? "on" : ""} ${co.step > i + 1 ? "done" : ""}"><b>${co.step > i + 1 ? "✓" : i + 1}</b><span>${t(s)}</span></div>`).join("")}</div>`}
    <div class="co-body">${body}</div>`;
  bindCo();
}
function bindCo() {
  const on = (s, ev, fn) => { const n = $(s, $("#coCard")); if (n) n[ev] = fn; };
  on("#coClose", "onclick", closeCheckout);
  on("#okBack", "onclick", () => { closeCheckout(); $("#shop").scrollIntoView({ behavior: "smooth" }); });
  [["#fName", "name"], ["#fPhone", "phone"], ["#fAddr", "addr"], ["#fNotes", "notes"]].forEach(([s, k]) => on(s, "oninput", e => { co.f[k] = e.target.value; e.target.classList.remove("err"); }));
  on("#fGov", "onchange", e => { co.f.gov = e.target.value; renderCo(); });
  on("#refIn", "oninput", e => co.ref = e.target.value);
  on("#coBack", "onclick", () => { co.step--; renderCo(); });
  on("#coNext", "onclick", () => {
    if (co.step === 1) { const err = validInfo(); if (err) { const n = $("#" + err[0]); n.classList.add("err"); n.focus(); return toast(err[1]); } }
    co.step++; renderCo();
  });
  $$(".pay-opt", $("#coCard")).forEach(b => b.onclick = () => { co.pay = b.dataset.p; renderCo(); });
  $$("[data-copy]", $("#coCard")).forEach(b => b.onclick = () => copyText(b.dataset.copy));
  on("#promoBtn", "onclick", () => {
    const code = $("#promoIn").value.trim().toUpperCase(), p = CFG.PROMOS[code];
    if (p) { co.promo = { code, pct: p.pct }; toast(t("promo_ok")); } else { co.promo = null; toast(t("promo_bad")); }
    renderCo();
  });
  on("#coConfirm", "onclick", placeOrder);
}
function placeOrder() {
  const c = calc(), f = co.f, pay = PAYS.find(p => p.k === co.pay);
  const no = "NV-" + Date.now().toString(36).toUpperCase().slice(-6);
  const payAr = { cod: "الدفع عند الاستلام", instapay: "إنستا باي", vcash: "فودافون كاش", card: "فيزا / ماستر كارد" }[co.pay];
  const lines = cart.map(i => { const p = prod(i.id); return `• ${p.ar.n} (${i.size}) × ${i.q} = ${p.price * i.q} ج.م`; }).join("\n");
  const msg = [`🛍️ طلب جديد #${no}`, `👤 ${f.name.trim()}`, `📞 ${normPhone(f.phone)}`, `📍 ${c.gov.ar} — ${f.addr.trim()}`,
    f.notes.trim() ? `📝 ${f.notes.trim()}` : "", "", lines, "",
    `المجموع: ${c.sub} ج.م`, c.disc ? `الخصم (${co.promo.code}): -${c.disc} ج.م` : "", `الشحن: ${c.ship ? c.ship + " ج.م" : "مجاني"}`,
    `*الإجمالي: ${c.total} ج.م*`, `💳 الدفع: ${payAr}`, co.ref.trim() ? `🔖 رقم العملية: ${co.ref.trim()}` : ""].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
  const wa = `https://wa.me/${CFG.WHATSAPP}?text=${encodeURIComponent(msg)}`;
  store.set("nova_orders", [...store.get("nova_orders", []), { no, date: new Date().toISOString(), items: cart, total: c.total, pay: co.pay }]);
  co.done = { no, wa, pay: co.pay };
  cart = []; saveCart(); renderCo();
  if (co.pay !== "card") window.open(wa, "_blank");
}
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); closeModal(); closeCheckout(); } });
$("#search").oninput = e => { query = e.target.value; renderProducts(); };
$("#sort").onchange = e => { sortBy = e.target.value; renderProducts(); };

/* ---- Toast ---- */
let toastT;
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2200); }

/* ---- Newsletter ---- */
$("#newsForm").onsubmit = e => { e.preventDefault(); toast(t("subscribed")); e.target.reset(); };

/* ---- Burger ---- */
$("#burger").onclick = () => $("#nav").classList.toggle("open");
$$("#nav a").forEach(a => a.onclick = () => $("#nav").classList.remove("open"));

/* ---- 3D tilt ---- */
function bindTilt() {
  $$(".tilt").forEach(el => {
    if (el._tilt) return; el._tilt = true;
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
}

/* ---- Reveal on scroll ---- */
let io;
function observeReveal() {
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$(".reveal:not(.in)").forEach(el => io.observe(el));
}

/* ---- Counters ---- */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, dec = +(el.dataset.dec || 0), t0 = performance.now();
  (function tick(n) {
    const p = Math.min((n - t0) / 1800, 1), v = to * (1 - Math.pow(1 - p, 4));
    el.textContent = v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (p === 1 && to > 100 ? "+" : "");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}), { threshold: .6 });
$$("[data-count]").forEach(el => cio.observe(el));

/* ---- Device flags (performance) ---- */
const MOBILE = matchMedia("(max-width:980px)").matches || matchMedia("(pointer:coarse)").matches;
const REDUCED = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---- Scroll-driven cinematic scenes ---- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const heroEl = $("#hero"), storyEl = $("#story"), lookEl = $("#lookbook");
const elProg = $("#scrollProgress"), elHeader = $("#header"), elAnn = $("#announce"), elHint = $(".scroll-hint");
const elRing = $("#ring"), elBgText = $("#heroBgText"), elStoryFrame = $("#storyFrame"), elLook = $("#lookTrack");
let cards3d = [], chapters = [], dots = [], stepEls = [], storyImgs = [];
const cacheEls = () => {
  cards3d = [...$$(".card3d")]; chapters = [...$$(".chapter")]; dots = [...$$("#heroDots i")];
  stepEls = [...$$(".story-step")]; storyImgs = [...$$(".story-img")];
};
let vh = innerHeight, docH = 1, R = 430, lastCh = -1, lastSi = -1, lastRing = -1;
const measure = () => {
  vh = innerHeight;
  docH = Math.max(1, document.documentElement.scrollHeight - vh);
  R = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ring-r")) || 430;
  // place ring cards once (they only change when the radius changes)
  const step = 360 / (cards3d.length || 1);
  cards3d.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${R}px)`; });
  lastRing = -1;
};
/* visibility flags: only the section on screen gets animated */
const vis = { hero: true, story: false, look: false };
const secIO = new IntersectionObserver(es => es.forEach(e => {
  vis[e.target === heroEl ? "hero" : e.target === storyEl ? "story" : "look"] = e.isIntersecting;
  onScroll(); // draw immediately when a section enters the screen
}), { rootMargin: "100px 0px" });
[heroEl, storyEl, lookEl].forEach(el => secIO.observe(el));

const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - vh)); };
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { ticking = false; frame(); });
}
function frame() {
  const y = scrollY;
  elProg.style.transform = `scaleX(${clamp(y / docH)})`;
  const sc = y > 40;
  if (sc !== frame._sc) { frame._sc = sc; elHeader.classList.toggle("scrolled", sc); elAnn.classList.toggle("hide", sc); }
  const hint = y > 100 ? 0 : 1;
  if (hint !== frame._hint) { frame._hint = hint; elHint.style.opacity = hint; }

  /* HERO ring */
  if (vis.hero) {
    const hp = prog(heroEl);
    const rot = hp * 360 * (lang === "ar" ? -1 : 1);
    const zoom = -R * .25 + Math.sin(hp * Math.PI) * R * .55;
    const tilt = -6 + Math.sin(hp * Math.PI * 2) * 8;
    elRing.style.transform = `translateZ(${zoom}px) rotateX(${tilt}deg) rotateY(${rot}deg)`;
    // brightness shading is expensive (repaints 8 layers every frame) → desktop only
    if (!MOBILE) {
      const step = 360 / cards3d.length;
      cards3d.forEach((c, i) => {
        const face = Math.cos((i * step + rot) * Math.PI / 180);
        c.style.filter = `brightness(${(.35 + .65 * (face + 1) / 2).toFixed(2)})`;
      });
    }
    if (!MOBILE) elBgText.style.transform = `translateX(${(hp - .5) * -260}px) scale(${1 + hp * .25})`;
    const ch = hp < .34 ? 0 : hp < .68 ? 1 : 2;
    if (ch !== lastCh) {
      lastCh = ch;
      chapters.forEach((c, i) => c.classList.toggle("active", i === ch));
      dots.forEach((d, i) => d.classList.toggle("on", i === ch));
    }
  }

  /* STORY */
  if (vis.story) {
    const sp = prog(storyEl), si = sp < .33 ? 0 : sp < .66 ? 1 : 2;
    if (si !== lastSi) {
      lastSi = si;
      stepEls.forEach((s, i) => s.classList.toggle("on", i === si));
      storyImgs.forEach((s, i) => s.classList.toggle("on", i === si));
    }
    elStoryFrame.style.transform = `rotateY(${-22 + sp * 44}deg) rotateX(${8 - sp * 16}deg)`;
  }

  /* LOOKBOOK horizontal — desktop only. On phones it is a native swipe row (see CSS) */
  if (!MOBILE && vis.look) {
    const lp = prog(lookEl);
    const max = Math.max(0, elLook.scrollWidth - innerWidth + 40);
    elLook.style.transform = `translate3d(${-lp * max}px,0,0)`;
  }
}
addEventListener("scroll", onScroll, { passive: true });
let rzT;
addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(() => { measure(); onScroll(); }, 150); });

/* ---- Cursor glow (mouse devices only) ---- */
if (!MOBILE) {
  const g = $("#cursorGlow");
  addEventListener("mousemove", e => { g.style.transform = `translate(${e.clientX - 190}px,${e.clientY - 190}px)`; }, { passive: true });
} else { $("#cursorGlow").remove(); }

/* ---- Gold dust particles (light on phones, paused when off-screen/hidden) ---- */
let dustRAF, dustOn = false, dustW = 0;
function initDust() {
  const cv = $("#dust");
  if (REDUCED) { cv.style.display = "none"; return; }
  const ctx = cv.getContext("2d");
  cancelAnimationFrame(dustRAF);
  const W = innerWidth, H = innerHeight;
  cv.width = W; cv.height = H; dustW = W;
  const col = theme === "dark" ? "216,174,90" : "168,120,42";
  const N = MOBILE ? 18 : 60;
  const ps = Array.from({ length: N }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4, v: Math.random() * .4 + .1, a: Math.random() * .6 + .2 }));
  let last = 0;
  (function draw(now) {
    dustRAF = requestAnimationFrame(draw);
    if (document.hidden) return;
    if (MOBILE && now - last < 33) return;   // ~30fps on phones
    last = now;
    ctx.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.y -= p.v; p.x += Math.sin(p.y / 60) * .25;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = `rgba(${col},${p.a})`; ctx.fill();
    });
  })(0);
}
/* resize only when the WIDTH changes (phone address-bar show/hide changes height on every scroll) */
addEventListener("resize", () => { if (innerWidth !== dustW) initDust(); });

/* ---- Init ---- */
ring3d(); renderLook(); setStoryImages(); cacheEls(); measure();
document.documentElement.dataset.theme = theme;
applyLang(); initDust(); frame(); observeReveal();
addEventListener("load", () => setTimeout(() => $("#loader").classList.add("done"), 700));
setTimeout(() => $("#loader").classList.add("done"), 3500); // safety
