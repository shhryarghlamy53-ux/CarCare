
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#101216">
<meta name="description" content="CarCare - مدیریت هوشمند خودرو">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="icon" href="./icons/icon-192.png">
<title>CarCare | مدیریت خودرو</title>

<style>
:root{
  --bg:#101216;
  --card:#1b1e25;
  --red:#e32630;
  --muted:#9ba0aa;
  --line:#30343d;
}

*{box-sizing:border-box}

body{
  margin:0;
  background:var(--bg);
  color:#f5f5f5;
  font-family:Tahoma,Arial;
  padding-bottom:90px;
}

header{
  padding:18px 20px;
  background:#171a20;
  border-bottom:1px solid var(--line);
}

.head{
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.brand{
  font-size:27px;
  font-weight:900;
  font-style:italic;
}

.brand span{color:var(--red)}

.tag{
  font-size:10px;
  color:var(--muted);
  margin-top:5px;
}

.logo{
  border:1px solid #444;
  border-radius:12px;
  padding:10px;
  color:#ff454e;
  font-size:23px;
}

main{
  max-width:680px;
  margin:auto;
  padding:16px;
}

.page{display:none}
.page.active{display:block}

.hero{
  background:linear-gradient(140deg,#292d36,#17191f);
  border:1px solid #414550;
  border-radius:20px;
  padding:18px;
  margin-bottom:16px;
}

.hero-logo{
  min-height:145px;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  text-align:center;
}

.hero-logo .brand{font-size:55px}

.hero-logo small{
  color:var(--muted);
  margin-top:10px;
}

.card,.stat{
  background:var(--card);
  border:1px solid var(--line);
  border-radius:16px;
  padding:15px;
  margin-bottom:13px;
}

.stats{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:10px;
}

.stat-head{
  font-size:11px;
  color:var(--muted);
}

.stat strong{
  display:block;
  font-size:19px;
  margin-top:12px;
}

h2{
  font-size:16px;
  margin:0 0 14px;
}

.section{margin:22px 2px 12px}

.item{
  background:#252932;
  border-right:3px solid var(--red);
  padding:13px;
  border-radius:11px;
  margin:10px 0;
}

.item strong{
  display:block;
  font-size:13px;
  margin-bottom:7px;
}

.item small{
  font-size:11px;
  color:var(--muted);
  line-height:2;
}

input,select,textarea{
  width:100%;
  padding:13px;
  margin:8px 0 15px;
  background:#11141a;
  color:white;
  border:1px solid #414651;
  border-radius:10px;
  font:13px Tahoma;
}

label{
  font-size:12px;
  color:#ccc;
}

button{
  border:0;
  border-radius:10px;
  padding:12px 15px;
  background:var(--red);
  color:white;
  font-weight:bold;
  font-family:Tahoma;
  font-size:12px;
  cursor:pointer;
}

button.secondary{background:#383d47}
button.danger{background:#81272d}
.full{width:100%}

.empty{
  text-align:center;
  color:#888;
  padding:20px;
  font-size:12px;
}

.grid2,.filters{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:10px;
}

.hint{
  font-size:11px;
  line-height:2;
  color:#aeb3bd;
  background:#222630;
  border-radius:10px;
  padding:10px;
  margin:8px 0 14px;
}

.pill{
  display:inline-block;
  background:#3a2025;
  color:#ff9298;
  padding:5px 8px;
  border-radius:8px;
  font-size:10px;
  margin:3px;
}

.product-row{
  display:flex;
  align-items:center;
  gap:12px;
  background:#252932;
  border:1px solid #383d47;
  border-radius:13px;
  padding:10px;
  margin:10px 0;
}

.product-img{
  width:76px;
  height:76px;
  flex:0 0 76px;
  object-fit:contain;
  background:#fff;
  border-radius:10px;
  padding:4px;
}

.product-info{
  min-width:0;
  flex:1;
}

.product-info strong{
  display:block;
  font-size:12px;
  margin-bottom:5px;
}

.product-info small{
  display:block;
  line-height:1.9;
  font-size:10px;
  color:var(--muted);
}

.product-actions{
  display:flex;
  gap:6px;
  flex-wrap:wrap;
  margin-top:8px;
}

.product-actions button{
  padding:8px 10px;
  font-size:10px;
}

/* نوار پایین یکدست */

nav{
  position:fixed;
  bottom:0;
  left:0;
  right:0;
  display:flex;
  align-items:stretch;
  justify-content:space-around;
  background:#191c22;
  border-top:1px solid #353943;
  padding:8px 2px calc(8px + env(safe-area-inset-bottom));
  z-index:5;
}

nav button{
  flex:1;
  min-width:0;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:5px;
  padding:8px 1px;
  border-radius:12px;
  background:transparent;
  color:#ff626a;
  font-family:Tahoma;
  font-size:10px;
  font-weight:normal;
  line-height:1.6;
}

nav button.active{
  background:#352126;
  color:#ff626a;
}

/* اندازه و ظاهر یکسان تمام آیکون‌ها */

.nav-icon{
  width:24px;
  height:24px;
  min-width:24px;
  min-height:24px;
  max-width:24px;
  max-height:24px;
  flex:0 0 24px;
  display:block;
  fill:none;
  stroke:currentColor;
  stroke-width:1.8;
  stroke-linecap:round;
  stroke-linejoin:round;
}

footer{
  text-align:center;
  color:#656b75;
  font-size:10px;
  padding:20px;
}

@media(max-width:390px){
  .product-img{
    width:65px;
    height:65px;
    flex-basis:65px;
  }

  nav button{font-size:9px}
}
</style>
</head>

<body>

<header>
  <div class="head">
    <div>
      <div class="brand">Car<span>Care</span></div>
      <div class="tag">دستیار هوشمند نگهداری و مدیریت خودرو</div>
    </div>
    <div class="logo">⚙</div>
  </div>
</header>

<main>

<section id="home" class="page active">
  <div class="hero">
    <div>
      <h2>خوش آمدید 👋</h2>
      <p>خودروی خود را هوشمندانه مدیریت کنید</p>
    </div>

    <div class="hero-logo">
      <div class="brand">Car<span>Care</span></div>
      <small>SMART VEHICLE MANAGEMENT</small>
      <small>دستیار هوشمند نگهداری و مدیریت خودرو</small>
    </div>

    <div class="pill" id="vehicleSummary">هنوز خودرویی ثبت نشده است</div>
  </div>

  <div class="card">
    <label>خودروی فعال</label>
    <select id="activeVehicleSelect" onchange="setActiveVehicle(this.value)"></select>
  </div>

  <div class="stats">
    <div class="stat">
      <div class="stat-head">◷ یادآورهای فعال</div>
      <strong id="reminderCount">۰</strong>
    </div>
    <div class="stat">
      <div class="stat-head">⚙ تعداد سرویس‌ها</div>
      <strong id="serviceCount">۰</strong>
    </div>
    <div class="stat">
      <div class="stat-head">▤ مجموع هزینه‌ها</div>
      <strong id="totalCost">۰</strong>
    </div>
    <div class="stat">
      <div class="stat-head">🚗 تعداد خودروها</div>
      <strong id="vehicleCount">۰</strong>
    </div>
  </div>

  <div class="section"><h2>دسترسی سریع</h2></div>

  <div class="grid2">
    <button onclick="go('vehicle')">🚗 مدیریت خودروها</button>
    <button onclick="go('reminders')">◷ یادآور جدید</button>
    <button onclick="go('expenses')">▤ ثبت هزینه</button>
    <button onclick="go('history')">⚙ ثبت سرویس</button>
    <button onclick="go('parts')">🔧 برنامه تعویض قطعات</button>
    <button onclick="go('products')">🛢 کاتالوگ محصولات</button>
  </div>

  <div class="section"><h2>یادآورهای نزدیک</h2></div>
  <div class="card"><div id="upcoming"></div></div>
</section>

<section id="vehicle" class="page">
  <div class="card">
    <h2>🚗 افزودن خودرو</h2>
    <label>نام خودرو</label>
    <input id="carName" placeholder="مثلاً پژو ۲۰۶">

    <div class="grid2">
      <div>
        <label>مدل سال</label>
        <input id="carYear" placeholder="مثلاً ۱۳۹۰">
      </div>
      <div>
        <label>شماره پلاک</label>
        <input id="carPlate" placeholder="اختیاری">
      </div>
    </div>

    <label>نوع موتور / حجم موتور</label>
    <input id="carEngine" placeholder="مثلاً TU5">

    <label>کارکرد فعلی (کیلومتر)</label>
    <input id="carKm" type="number" min="0">

    <button class="full" onclick="saveVehicle()">افزودن خودرو</button>
  </div>

  <div class="card">
    <h2>خودروهای ثبت‌شده</h2>
    <div id="vehicleList"></div>
  </div>
</section>

<section id="reminders" class="page">
  <div class="card">
    <h2>◷ ثبت یادآور جدید</h2>
    <label>خودرو</label>
    <select id="remVehicle"></select>

    <label>عنوان یادآور</label>
    <input id="remTitle" placeholder="مثلاً تعویض روغن">

    <label>تاریخ سررسید</label>
    <input id="remDate" type="date">

    <label>کارکرد سررسید</label>
    <input id="remKm" type="number" min="0">

    <button class="full" onclick="addReminder()">ثبت یادآور</button>
  </div>

  <div class="card">
    <h2>یادآورهای من</h2>
    <div id="reminderList"></div>
  </div>
</section>

<section id="expenses" class="page">
  <div class="card">
    <h2>▤ ثبت هزینه خودرو</h2>
    <label>خودرو</label>
    <select id="expenseVehicle"></select>

    <label>نوع هزینه</label>
    <select id="expenseTitle">
      <option>سوخت</option>
      <option>تعمیرات</option>
      <option>تعویض روغن</option>
      <option>بیمه</option>
      <option>قطعات یدکی</option>
      <option>سایر</option>
    </select>

    <label>مبلغ (تومان)</label>
    <input id="expenseAmount" type="number" min="1">

    <label>توضیحات</label>
    <input id="expenseNote">

    <button class="full" onclick="addExpense()">ثبت هزینه</button>
  </div>

  <div class="card">
    <h2>لیست هزینه‌ها</h2>
    <div id="expenseList"></div>
  </div>
</section>

<section id="history" class="page">
  <div class="card">
    <h2>⚙ ثبت سوابق سرویس</h2>
    <label>خودرو</label>
    <select id="serviceVehicle"></select>

    <label>عنوان سرویس یا تعمیر</label>
    <input id="serviceTitle" placeholder="مثلاً تعویض لنت ترمز">

    <label>کارکرد هنگام سرویس</label>
    <input id="serviceKm" type="number" min="0">

    <label>تاریخ سرویس</label>
    <input id="serviceDate" type="date">

    <label>توضیحات</label>
    <textarea id="serviceNote"></textarea>

    <button class="full" onclick="addService()">ثبت سابقه</button>
  </div>

  <div class="card">
    <h2>سوابق ثبت‌شده</h2>
    <div id="serviceList"></div>
  </div>
</section>

<section id="parts" class="page">
  <div class="card">
    <h2>🔧 برنامه تعویض قطعات</h2>
    <label>خودرو</label>
    <select id="partsVehicle" onchange="renderParts()"></select>

    <div class="hint">
      فاصله‌ها نمونه عمومی‌اند؛ دفترچه راهنما و مشخصات موتور ملاک نهایی است.
    </div>

    <div id="partsList"></div>
  </div>

  <div class="card">
    <h2>ثبت تعویض قطعه</h2>
    <label>قطعه</label>
    <select id="partType"></select>

    <div class="grid2">
      <div>
        <label>کیلومتر فعلی</label>
        <input id="partCurrentKm" type="number" min="0">
      </div>
      <div>
        <label>تاریخ تعویض</label>
        <input id="partDate" type="date">
      </div>
    </div>

    <label>فاصله بعدی (کیلومتر)</label>
    <input id="partIntervalKm" type="number" min="1">

    <label>فاصله زمانی بعدی (ماه)</label>
    <input id="partIntervalMonths" type="number" min="1">

    <button class="full" onclick="recordPart()">ثبت تعویض قطعه</button>
  </div>

  <div class="card">
    <button class="full" onclick="go('products')">مشاهده محصولات مرتبط</button>
  </div>
</section>

<section id="products" class="page">
  <div class="card">
    <h2>🛢 کاتالوگ محصولات و پیشنهادها</h2>

    <label>خودروی موردنظر</label>
    <select id="productVehicle" onchange="renderProducts()"></select>

    <div class="hint">
      محصولات نمونه‌اند. پیش از خرید، گرانروی، استاندارد، کد موتور و شماره فنی را با دفترچه خودرو تطبیق دهید.
    </div>

    <div class="filters">
      <select id="productCategory" onchange="renderProducts()">
        <option value="all">همه دسته‌ها</option>
        <option>روغن و روانکار</option>
        <option>فیلترها</option>
        <option>ترمز و ایمنی</option>
        <option>موتور و جرقه</option>
        <option>تسمه و انتقال قدرت</option>
        <option>باتری و برق</option>
        <option>مایعات و نگهداری</option>
        <option>لاستیک و مصرفی</option>
      </select>

      <select id="productSearchType" onchange="renderProducts()">
        <option value="all">همه محصولات</option>
        <option value="recommended">پیشنهادهای مرتبط با سرویس</option>
      </select>
    </div>

    <input id="productSearch" placeholder="جست‌وجوی نام یا برند..." oninput="renderProducts()">
    <div id="productList"></div>
  </div>
</section>

</main>

<!-- نوار پایین با ۶ آیکون SVG یکدست -->

<nav>

  <button class="active" onclick="showPage('home',this)">
    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5"/>
      <path d="M5 9.5V21h14V9.5"/>
      <path d="M9 21v-7h6v7"/>
    </svg>
    خانه
  </button>

  <button onclick="showPage('vehicle',this)">
    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 11 1.5-5h11l1.5 5"/>
      <path d="M3 11h18v8H3z"/>
      <path d="M6 19v2M18 19v2"/>
      <circle cx="7" cy="15.5" r="1"/>
      <circle cx="17" cy="15.5" r="1"/>
    </svg>
    خودروها
  </button>

  <button onclick="showPage('reminders',this)">
    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 2"/>
    </svg>
    یادآورها
  </button>

  <button onclick="showPage('expenses',this)">
    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3h12v18H6z"/>
      <path d="M9 8h6M9 12h6M9 16h4"/>
    </svg>
    هزینه‌ها
  </button>

  <button onclick="showPage('parts',this)">
    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m14.5 6.5 3-3a5 5 0 0 0-6.7 6.7L4 17a2.1 2.1 0 0 0 3 3l6.8-6.8a5 5 0 0 0 6.7-6.7l-3 3z"/>
    </svg>
    قطعات
  </button>

  <button onclick="showPage('products',this)">
    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2l2.5 11h11L21 8H6"/>
      <circle cx="10" cy="19" r="1.5"/>
      <circle cx="18" cy="19" r="1.5"/>
    </svg>
    محصولات
  </button>

</nav>

<footer>CarCare © 2026 | مدیریت هوشمند خودرو</footer>

<script>
const $=id=>document.getElementById(id);

function load(k,f){
  try{return JSON.parse(localStorage.getItem(k))??f}
  catch{return f}
}

function save(k,v){
  localStorage.setItem(k,JSON.stringify(v))
}

function uid(){
  return Date.now().toString(36)+Math.random().toString(36).slice(2,8)
}

function safe(v){
  return String(v??"").replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]))
}

function money(v){
  return Number(v||0).toLocaleString("fa-IR")
}

const suggestions=[
  {id:"oil",name:"روغن موتور",km:5000,months:6},
  {id:"oilfilter",name:"فیلتر روغن",km:5000,months:6},
  {id:"air",name:"فیلتر هوا",km:10000,months:12},
  {id:"cabin",name:"فیلتر کابین",km:10000,months:12},
  {id:"spark",name:"شمع موتور",km:30000,months:24},
  {id:"timing",name:"تسمه تایم",km:60000,months:48},
  {id:"brake",name:"لنت ترمز",km:30000,months:24},
  {id:"brakefluid",name:"روغن ترمز",km:40000,months:24},
  {id:"coolant",name:"مایع خنک‌کننده",km:40000,months:24},
  {id:"gear",name:"روغن گیربکس",km:40000,months:24}
];

const products=[
  {id:"ad-oil",name:"روغن موتور ADINOL",brand:"ADINOL",category:"روغن و روانکار",part:"oil",spec:"گرانروی و استاندارد مطابق دفترچه موتور",image:"./assets/products/adinol-engine-oil.jpg",tip:"گرانروی و استاندارد تأییدشده سازنده را بررسی کنید."},
  {id:"castrol-oil",name:"روغن موتور CASTROL",brand:"CASTROL",category:"روغن و روانکار",part:"oil",spec:"انتخاب بر اساس استاندارد موتور",image:"./assets/products/castrol-engine-oil.jpg",tip:"صرفاً برند کافی نیست؛ مشخصات دفترچه را ملاک قرار دهید."},
  {id:"total-oil",name:"روغن موتور TOTAL",brand:"TOTAL",category:"روغن و روانکار",part:"oil",spec:"انتخاب بر اساس استاندارد موتور",image:"./assets/products/total-engine-oil.jpg",tip:"از ترکیب روغن‌های نامشخص خودداری کنید."},
  {id:"bosch-oil-filter",name:"فیلتر روغن BOSCH",brand:"BOSCH",category:"فیلترها",part:"oilfilter",spec:"شماره فنی باید با خودرو تطبیق داده شود",image:"./assets/products/bosch-oil-filter.jpg",tip:"شماره فنی قطعه را بررسی کنید."},
  {id:"mann-air-filter",name:"فیلتر هوا MANN-FILTER",brand:"MANN-FILTER",category:"فیلترها",part:"air",spec:"متناسب با کد موتور",image:"./assets/products/mann-air-filter.jpg",tip:"زمان بازدید را طبق دفترچه تنظیم کنید."},
  {id:"cabin-filter",name:"فیلتر کابین BOSCH",brand:"BOSCH",category:"فیلترها",part:"cabin",spec:"ابعاد و شماره قطعه متناسب با خودرو",image:"./assets/products/bosch-cabin-filter.jpg",tip:"جهت نصب و شماره قطعه را تطبیق دهید."},
  {id:"ngk-spark",name:"شمع موتور NGK",brand:"NGK",category:"موتور و جرقه",part:"spark",spec:"کد حرارتی و طول رزوه دقیق",image:"./assets/products/ngk-spark-plug.jpg",tip:"کد دقیق مناسب موتور را بررسی کنید."},
  {id:"gates-belt",name:"تسمه تایم GATES",brand:"GATES",category:"تسمه و انتقال قدرت",part:"timing",spec:"کیت متناسب با کد موتور",image:"./assets/products/gates-timing-belt.jpg",tip:"زمان تعویض به نوع موتور وابسته است."},
  {id:"brake-pad",name:"لنت ترمز BOSCH",brand:"BOSCH",category:"ترمز و ایمنی",part:"brake",spec:"محور و تیپ سیستم ترمز را بررسی کنید",image:"./assets/products/bosch-brake-pads.jpg",tip:"از قطعه معتبر و دارای مشخصات تأییدشده استفاده کنید."},
  {id:"brake-fluid",name:"روغن ترمز ATE",brand:"ATE",category:"ترمز و ایمنی",part:"brakefluid",spec:"استاندارد DOT موردنیاز خودرو",image:"./assets/products/ate-brake-fluid.jpg",tip:"نوع DOT را بدون بررسی دفترچه تغییر ندهید."},
  {id:"coolant",name:"مایع خنک‌کننده Glysantin",brand:"Glysantin",category:"مایعات و نگهداری",part:"coolant",spec:"تأییدیه سازنده مهم‌تر از رنگ مایع است",image:"./assets/products/coolant.jpg",tip:"مایع‌ها را صرفاً بر اساس رنگ مخلوط نکنید."},
  {id:"gear-oil",name:"روغن گیربکس LIQUI MOLY",brand:"LIQUI MOLY",category:"روغن و روانکار",part:"gear",spec:"نوع گیربکس و تأییدیه دقیق",image:"./assets/products/liqui-moly-gear-oil.jpg",tip:"روغن گیربکس دستی و اتوماتیک یکسان نیستند."},
  {id:"battery",name:"باتری خودرو VARTA",brand:"VARTA",category:"باتری و برق",part:null,spec:"ابعاد، قطب‌بندی و ظرفیت مناسب",image:"./assets/products/varta-battery.jpg",tip:"مشخصات سازنده خودرو را بررسی کنید."},
  {id:"wiper",name:"تیغه برف‌پاک‌کن BOSCH",brand:"BOSCH",category:"لاستیک و مصرفی",part:null,spec:"طول تیغه و نوع اتصال مناسب",image:"./assets/products/bosch-wiper.jpg",tip:"طول هر دو تیغه را جداگانه بررسی کنید."},
  {id:"tire",name:"لاستیک MICHELIN",brand:"MICHELIN",category:"لاستیک و مصرفی",part:null,spec:"سایز و شاخص بار و سرعت مطابق خودرو",image:"./assets/products/michelin-tire.jpg",tip:"مشخصات درج‌شده روی لاستیک را با توصیه سازنده تطبیق دهید."}
];

let vehicles=load("cc_vehicles",[]);
let activeVehicleId=load("cc_active_vehicle","");
let reminders=load("cc_reminders",[]);
let expenses=load("cc_expenses",[]);
let services=load("cc_services",[]);
let partRecords=load("cc_part_records",[]);
let partIntervals=load("cc_part_intervals",{});

if(!vehicles.length){
  let old=load("cc_vehicle",{});
  if(old.name){
    old.id=uid();
    vehicles=[old];
    activeVehicleId=old.id;
    save("cc_vehicles",vehicles);
  }
}

if(!activeVehicleId&&vehicles.length){
  activeVehicleId=vehicles[0].id;
}

function activeVehicle(){
  return vehicles.find(v=>v.id===activeVehicleId)||null;
}

function setActiveVehicle(id){
  if(vehicles.some(v=>v.id===id)){
    activeVehicleId=id;
    save("cc_active_vehicle",id);
    render();
  }
}

function selectedVehicle(id){
  return $(id).value||activeVehicleId;
}

function populateSelect(id){
  let e=$(id);
  if(!e)return;

  let old=e.value;

  e.innerHTML=vehicles.length
    ?vehicles.map(v=>`<option value="${safe(v.id)}">${safe(v.name)}${v.year?" - "+safe(v.year):""}</option>`).join("")
    :'<option value="">ابتدا خودرو اضافه کنید</option>';

  e.value=vehicles.some(v=>v.id===old)?old:activeVehicleId;
}

function go(id){
  showPage(id,document.querySelector(`nav button[onclick*="'${id}'"]`));
}

function showPage(id,btn){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  $(id).classList.add("active");

  document.querySelectorAll("nav button").forEach(b=>b.classList.remove("active"));

  if(btn)btn.classList.add("active");

  render();
  window.scrollTo(0,0);
}

function saveVehicle(){
  let name=$("carName").value.trim();

  if(!name)return alert("نام خودرو را وارد کنید.");

  vehicles.push({
    id:uid(),
    name,
    year:$("carYear").value,
    plate:$("carPlate").value,
    engine:$("carEngine").value,
    km:$("carKm").value
  });

  activeVehicleId=vehicles.at(-1).id;

  save("cc_vehicles",vehicles);
  save("cc_active_vehicle",activeVehicleId);

  ["carName","carYear","carPlate","carEngine","carKm"].forEach(x=>$(x).value="");

  render();
}

function deleteVehicle(id){
  if(!confirm("خودرو و اطلاعات وابسته حذف شود؟"))return;

  vehicles=vehicles.filter(x=>x.id!==id);
  reminders=reminders.filter(x=>x.vehicleId!==id);
  expenses=expenses.filter(x=>x.vehicleId!==id);
  services=services.filter(x=>x.vehicleId!==id);
  partRecords=partRecords.filter(x=>x.vehicleId!==id);

  if(activeVehicleId===id){
    activeVehicleId=vehicles[0]?.id||"";
  }

  persist();
  render();
}

function persist(){
  save("cc_vehicles",vehicles);
  save("cc_active_vehicle",activeVehicleId);
  save("cc_reminders",reminders);
  save("cc_expenses",expenses);
  save("cc_services",services);
  save("cc_part_records",partRecords);
  save("cc_part_intervals",partIntervals);
}

function addReminder(){
  let vehicleId=selectedVehicle("remVehicle");
  let title=$("remTitle").value.trim();
  let date=$("remDate").value;

  if(!vehicleId||!title||!date){
    return alert("خودرو، عنوان و تاریخ را کامل کنید.");
  }

  reminders.push({
    id:uid(),
    vehicleId,
    title,
    date,
    km:$("remKm").value
  });

  save("cc_reminders",reminders);

  ["remTitle","remDate","remKm"].forEach(x=>$(x).value="");

  render();
}

function deleteReminder(id){
  reminders=reminders.filter(x=>x.id!==id);
  save("cc_reminders",reminders);
  render();
}

function addExpense(){
  let vehicleId=selectedVehicle("expenseVehicle");
  let amount=Number($("expenseAmount").value);

  if(!vehicleId||amount<=0){
    return alert("خودرو و مبلغ معتبر وارد کنید.");
  }

  expenses.push({
    id:uid(),
    vehicleId,
    title:$("expenseTitle").value,
    amount,
    note:$("expenseNote").value,
    date:new Date().toLocaleDateString("fa-IR")
  });

  save("cc_expenses",expenses);

  $("expenseAmount").value=$("expenseNote").value="";

  render();
}

function deleteExpense(id){
  expenses=expenses.filter(x=>x.id!==id);
  save("cc_expenses",expenses);
  render();
}

function addService(){
  let vehicleId=selectedVehicle("serviceVehicle");
  let title=$("serviceTitle").value.trim();

  if(!vehicleId||!title){
    return alert("خودرو و عنوان سرویس را وارد کنید.");
  }

  services.push({
    id:uid(),
    vehicleId,
    title,
    km:$("serviceKm").value,
    date:$("serviceDate").value,
    note:$("serviceNote").value
  });

  save("cc_services",services);

  ["serviceTitle","serviceKm","serviceDate","serviceNote"].forEach(x=>$(x).value="");

  render();
}

function deleteService(id){
  services=services.filter(x=>x.id!==id);
  save("cc_services",services);
  render();
}

function intervalFor(vehicleId,p){
  return partIntervals[vehicleId+"|"+p.id]||{
    km:p.km,
    months:p.months
  };
}

function editInterval(vehicleId,partId){
  let p=suggestions.find(x=>x.id===partId);
  let iv=intervalFor(vehicleId,p);

  let km=prompt("فاصله کیلومتر برای "+p.name,iv.km);
  let months=prompt("فاصله زمانی به ماه",iv.months);

  if(km===null||months===null)return;

  if(Number(km)<=0||Number(months)<=0){
    return alert("مقادیر باید بیشتر از صفر باشند.");
  }

  partIntervals[vehicleId+"|"+partId]={
    km:Number(km),
    months:Number(months)
  };

  save("cc_part_intervals",partIntervals);
  renderParts();
}

function recordPart(){
  let vehicleId=selectedVehicle("partsVehicle");
  let partId=$("partType").value;
  let p=suggestions.find(x=>x.id===partId);
  let km=Number($("partCurrentKm").value);
  let date=$("partDate").value;

  if(!vehicleId||!p||km<0||!date){
    return alert("قطعه، کیلومتر و تاریخ را کامل کنید.");
  }

  let iv=intervalFor(vehicleId,p);

  partRecords.push({
    id:uid(),
    vehicleId,
    partId,
    name:p.name,
    km,
    date,
    intervalKm:Number($("partIntervalKm").value)||iv.km,
    intervalMonths:Number($("partIntervalMonths").value)||iv.months
  });

  save("cc_part_records",partRecords);

  let v=vehicles.find(x=>x.id===vehicleId);

  if(v&&km>Number(v.km||0)){
    v.km=String(km);
    save("cc_vehicles",vehicles);
  }

  $("partCurrentKm").value=$("partDate").value="";

  render();
}

function addMonths(dateStr,months){
  let d=new Date(dateStr+"T12:00:00");

  if(Number.isNaN(d.getTime()))return null;

  d.setMonth(d.getMonth()+months);
  return d;
}

function partStatus(v,last,iv){
  if(!last)return"هنوز تعویضی ثبت نشده";

  let nextKm=Number(last.km)+Number(last.intervalKm||iv.km);
  let left=nextKm-Number(v.km||0);
  let nextDate=addMonths(last.date,Number(last.intervalMonths||iv.months));

  return `${left<=0?"سررسید گذشته":left<=1000?"نزدیک به موعد":"موعد بعدی"} | ${money(nextKm)} کیلومتر | ${nextDate?nextDate.toLocaleDateString("fa-IR"):"نامشخص"}`;
}

function renderParts(){
  let vehicleId=$("partsVehicle")?.value||activeVehicleId;
  let v=vehicles.find(x=>x.id===vehicleId);

  $("partType").innerHTML=suggestions.map(p=>
    `<option value="${p.id}">${p.name}</option>`
  ).join("");

  if(!v){
    $("partsList").innerHTML='<div class="empty">ابتدا خودرو اضافه کنید.</div>';
    return;
  }

  let latest=id=>partRecords
    .filter(r=>r.vehicleId===vehicleId&&r.partId===id)
    .sort((a,b)=>b.date.localeCompare(a.date)||b.km-a.km)[0];

  $("partsList").innerHTML=suggestions.map(p=>{
    let iv=intervalFor(vehicleId,p);
    let last=latest(p.id);

    return `<div class="item">
      <strong>${p.name}</strong>
      <small>
        فاصله نمونه: ${money(iv.km)} کیلومتر یا ${iv.months} ماه<br>
        وضعیت: ${safe(partStatus(v,last,iv))}
      </small>
      <br>
      <button class="secondary" onclick="editInterval('${safe(vehicleId)}','${p.id}')">ویرایش پیشنهاد</button>
    </div>`;
  }).join("");

  let p=suggestions.find(x=>x.id===$("partType").value)||suggestions[0];
  let iv=intervalFor(vehicleId,p);

  $("partIntervalKm").value=iv.km;
  $("partIntervalMonths").value=iv.months;

  if(!$("partCurrentKm").value){
    $("partCurrentKm").value=v.km||"";
  }
}

function renderProducts(){
  let vehicleId=$("productVehicle").value||activeVehicleId;
  let cat=$("productCategory").value;
  let query=$("productSearch").value.trim().toLowerCase();
  let mode=$("productSearchType").value;
  let v=vehicles.find(x=>x.id===vehicleId);

  let list=products.filter(p=>
    (cat==="all"||p.category===cat)&&
    (!query||(p.name+" "+p.brand+" "+p.category).toLowerCase().includes(query))
  );

  if(mode==="recommended"&&v){
    list=list.filter(p=>p.part&&suggestions.some(s=>s.id===p.part));
  }

  $("productList").innerHTML=list.length
    ?list.map(p=>`
      <div class="product-row">
        <img class="product-img"
          src="${safe(p.image)}"
          alt="${safe(p.name)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2276%22 height=%2276%22 viewBox=%220 0 76 76%22%3E%3Crect width=%2276%22 height=%2276%22 rx=%228%22 fill=%22%23e9e9e9%22/%3E%3Ctext x=%2238%22 y=%2243%22 text-anchor=%22middle%22 font-size=%2210%22 fill=%22%23555%22%3Eتصوير محصول%3C/text%3E%3C/svg%3E'">

        <div class="product-info">
          <strong>${safe(p.name)}</strong>
          <small>
            برند: ${safe(p.brand)}<br>
            دسته: ${safe(p.category)}<br>
            ${safe(p.spec)}<br>
            ${safe(p.tip)}
          </small>

          <span class="pill">${p.part?"مرتبط با سرویس خودرو":"لوازم عمومی خودرو"}</span>
          <span class="pill">نیازمند تطبیق فنی</span>

          <div class="product-actions">
            <button class="secondary" onclick="showProductDetail('${p.id}')">جزئیات</button>
            ${p.part?`<button onclick="goToPart('${p.part}')">برنامه تعویض</button>`:""}
          </div>
        </div>
      </div>
    `).join("")
    :'<div class="empty">محصولی با این فیلتر پیدا نشد.</div>';
}

function showProductDetail(id){
  let p=products.find(x=>x.id===id);

  if(p){
    alert(`${p.name}
برند: ${p.brand}
دسته: ${p.category}
مشخصات: ${p.spec}
نکته: ${p.tip}

سازگاری قطعی با خودرو تأیید نشده است.`);
  }
}

function goToPart(id){
  go("parts");

  $("partType").value=id;

  let p=suggestions.find(x=>x.id===id);
  let v=$("partsVehicle").value||activeVehicleId;

  if(p&&v){
    let iv=intervalFor(v,p);
    $("partIntervalKm").value=iv.km;
    $("partIntervalMonths").value=iv.months;
  }
}

function render(){
  let v=activeVehicle();

  $("vehicleSummary").textContent=v
    ?`${v.name} | مدل ${v.year||"نامشخص"} | ${money(v.km)} کیلومتر`
    :"هنوز خودرویی ثبت نشده است";

  $("reminderCount").textContent=money(
    reminders.filter(x=>x.vehicleId===activeVehicleId).length
  );

  $("serviceCount").textContent=money(
    services.filter(x=>x.vehicleId===activeVehicleId).length
  );

  $("totalCost").textContent=money(
    expenses
      .filter(x=>x.vehicleId===activeVehicleId)
      .reduce((s,x)=>s+Number(x.amount||0),0)
  )+" تومان";

  $("vehicleCount").textContent=money(vehicles.length);

  [
    "activeVehicleSelect",
    "remVehicle",
    "expenseVehicle",
    "serviceVehicle",
    "partsVehicle",
    "productVehicle"
  ].forEach(populateSelect);

  let ownRem=reminders.filter(x=>x.vehicleId===activeVehicleId);
  let ownExp=expenses.filter(x=>x.vehicleId===activeVehicleId);
  let ownServ=services.filter(x=>x.vehicleId===activeVehicleId);

  $("vehicleList").innerHTML=vehicles.length
    ?vehicles.map(x=>`
      <div class="item">
        <strong>
          ${safe(x.name)}
          ${x.id===activeVehicleId?'<span class="pill">خودروی فعال</span>':""}
        </strong>

        <small>
          مدل: ${safe(x.year||"نامشخص")} |
          موتور: ${safe(x.engine||"ثبت نشده")} |
          پلاک: ${safe(x.plate||"ثبت نشده")}<br>
          کارکرد: ${money(x.km)} کیلومتر
        </small>

        <br>

        <button class="secondary" onclick="setActiveVehicle('${safe(x.id)}')">انتخاب خودرو</button>
        <button class="danger" onclick="deleteVehicle('${safe(x.id)}')">حذف خودرو</button>
      </div>
    `).join("")
    :'<div class="empty">هنوز خودرویی ثبت نشده است.</div>';

  $("upcoming").innerHTML=ownRem.length
    ?ownRem.slice()
      .sort((a,b)=>a.date.localeCompare(b.date))
      .slice(0,4)
      .map(x=>`
        <div class="item">
          <strong>${safe(x.title)}</strong>
          <small>سررسید: ${safe(x.date)}</small>
        </div>
      `).join("")
    :'<div class="empty">یادآوری ثبت نشده است.</div>';

  $("reminderList").innerHTML=ownRem.length
    ?ownRem.map(x=>`
      <div class="item">
        <strong>${safe(x.title)}</strong>
        <small>تاریخ: ${safe(x.date)} | کیلومتر: ${safe(x.km||"ثبت نشده")}</small>
        <br>
        <button class="danger" onclick="deleteReminder('${safe(x.id)}')">حذف</button>
      </div>
    `).join("")
    :'<div class="empty">یادآوری ندارید.</div>';

  $("expenseList").innerHTML=ownExp.length
    ?ownExp.slice().reverse().map(x=>`
      <div class="item">
        <strong>${safe(x.title)} - ${money(x.amount)} تومان</strong>
        <small>${safe(x.date)} | ${safe(x.note)}</small>
        <br>
        <button class="danger" onclick="deleteExpense('${safe(x.id)}')">حذف</button>
      </div>
    `).join("")
    :'<div class="empty">هزینه‌ای ثبت نشده است.</div>';

  $("serviceList").innerHTML=ownServ.length
    ?ownServ.slice().reverse().map(x=>`
      <div class="item">
        <strong>${safe(x.title)}</strong>
        <small>
          تاریخ: ${safe(x.date||"ثبت نشده")} |
          کارکرد: ${money(x.km)} کیلومتر<br>
          ${safe(x.note)}
        </small>
        <br>
        <button class="danger" onclick="deleteService('${safe(x.id)}')">حذف</button>
      </div>
    `).join("")
    :'<div class="empty">سابقه‌ای ثبت نشده است.</div>';

  renderParts();
  renderProducts();
}

$("partType").addEventListener("change",()=>{
  let p=suggestions.find(x=>x.id===$("partType").value);
  let iv=intervalFor($("partsVehicle").value,p);

  $("partIntervalKm").value=iv.km;
  $("partIntervalMonths").value=iv.months;
});

render();

if("serviceWorker"in navigator){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}
</script>

</body>
</html>
