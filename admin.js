
/* ============================================================
   كلمة السر
   ============================================================ */
var ADMIN_PASSWORD = 'you';   /* ← كلمة السر: غيّرها من هنا وبس */
var UNLOCK_KEY = 'saeedy-admin-unlocked-v1';

function gateUnlocked(){
  try { return sessionStorage.getItem(UNLOCK_KEY) === '1'; } catch (e) { return false; }
}
function gateOpen(){
  try { sessionStorage.setItem(UNLOCK_KEY, '1'); } catch (e) {}
  var g = document.getElementById('gate');
  if (g) g.classList.add('gone');
  document.body.classList.remove('locked');
}
function gateLock(){
  try { sessionStorage.removeItem(UNLOCK_KEY); } catch (e) {}
  location.reload();
}

/* ============================================================
   الأسعار  |  بنجيبها من الريبو على GitHub وبنكتب ملف data.js
   ============================================================ */
var LIVE_URL = 'https://raw.githubusercontent.com/aymanmohamednagih-create/saeedy-menu/main/data.js';
var BASE = null;        /* بيانات الموقع زي ما نزلت (الاسم، الأرقام، الأقسام) */
var dataSource = '';    /* live = جات من الموقع  /  fallback = نسخة قديمة محفوظة */

/* نسخة من الأسعار محفوظة جوه الصفحة — بتشتغل بس لو مفيش نت أو الريبو لسه مافيهوش data.js */
var FALLBACK_DATA = {
  "name": "مطعم الصعيدي",
  "shortTagline": "الكريب المصري",
  "tagline": "الصعيدي الرسمي للكريبي المصري — فرعين في شبرا الخيمة",
  "heroEyebrow": "شبرا الخيمة",
  "heroNote": "",
  "phone": "01114352322",
  "whatsapp": "201114352322",
  "whatsappMessage": "أهلاً، عايز أطلب من مطعم الصعيدي",
  "address": "فرع أبو الهنا: شارع 25 بجوار مسجد أبو الهنا، شبرا الخيمة — فرع وادي الطب: الشارع الجديد أمام مستشفى وادي الطب، شبرا الخيمة",
  "mapUrl": "",
  "aboutTitle": "منيو الصعيدي كامل في صفحة واحدة",
  "aboutText": "السوري، الإضافات، الكريبات، الحلو، المشروبات، الصوصات، الباستا، المقبلات، السندوتشات، برجر، الوجبات وبيتزا.",
  "aboutQuote": "«الراعي الرسمي للكريبي المصري.»",
  "aboutQuoteBy": "مطعم الصعيدي",
  "stats": [
    { "number": "12", "label": "قسم في المنيو" },
    { "number": "124", "label": "صنف" },
    { "number": "2", "label": "فرعين" }
  ],
  "features": [
    { "icon": "sandwich", "title": "كريب مصري", "text": "الكريب أساس المطعم، حلو وحادق" },
    { "icon": "truck", "title": "توصيل طلبات", "text": "فرعين في شبرا الخيمة، وكل فرع ليه أرقام توصيل" },
    { "icon": "utensils", "title": "منيو كبير", "text": "12 قسم و124 صنف من السوري للبيتزا" }
  ],
  "hours": [],
  "menuTitle": "منيو مطعم الصعيدي",
  "menuSub": "الأسعار بالجنيه المصري. البيتزا بمقاسات S / M / L، وصنفين منهم ليهم مقاس XL كمان.",
  "visitTitle": "الفروع والأرقام",
  "visitSub": "",
  "bandTitle": "محتاج حاجة من المنيو؟ كلم المطعم",
  "credit": "تصميم وتطوير: AMN",
  "footerNote": "زرار الواتساب بيروح لرقم طلب الفرع اللي تختاره.",
  "footerNoteHtml": "",
  "menu": [
    {
      "category": "السوري",
      "icon": "sandwich",
      "items": [
        { "name": "بطاطس", "price": 40 },
        { "name": "بانيه", "price": 80 },
        { "name": "ستربس", "price": 100 },
        { "name": "شاورما فراخ", "price": 90 },
        { "name": "شيش طاووق", "price": 90 },
        { "name": "كرسي", "price": 110 },
        { "name": "سوبر كرانشي", "price": 110 },
        { "name": "شاورما لحمة", "price": 130 },
        { "name": "كفتة", "price": 100 }
      ]
    },
    {
      "category": "الإضافات",
      "icon": "package",
      "items": [
        { "name": "كيري", "price": 20 },
        { "name": "الافاش", "price": 15 },
        { "name": "بطاطس", "price": 15 },
        { "name": "بيف بيكون", "price": 45 },
        { "name": "بانيه", "price": 20 },
        { "name": "كرسبي", "price": 35 },
        { "name": "سوسيس", "price": 20 },
        { "name": "سجق", "price": 30 },
        { "name": "كفتة", "price": 35 },
        { "name": "ميكس جبن", "price": 55 },
        { "name": "مشروم", "price": 25 },
        { "name": "بسطرمة", "price": 35 },
        { "name": "ستربس", "price": 35 },
        { "name": "برجر", "price": 60 },
        { "name": "شيش", "price": 40 },
        { "name": "تركي", "price": 25 },
        { "name": "موتزريلا", "price": 22 },
        { "name": "كونو موزريلا", "price": 22 },
        { "name": "شاورما فراخ", "price": 30 },
        { "name": "شاورما لحم", "price": 50 }
      ]
    },
    {
      "category": "الكريبات",
      "icon": "cake-slice",
      "items": [
        { "name": "بطاطس", "price": 75 },
        { "name": "ميكس جبن", "price": 120 },
        { "name": "سجق", "price": 130 },
        { "name": "سوسيس", "price": 115 },
        { "name": "شاورما لحمة", "price": 160 },
        { "name": "الصعيدي لحوم", "desc": "برجر - كفتة - سوسيس - بسطرمة - سجق - ميكس جبن - بطاطس", "price": 185 },
        { "name": "ميكس لحوم", "desc": "سجق - سوسيس - برجر - كفتة", "price": 160 },
        { "name": "بانيه", "price": 100 },
        { "name": "زنجر", "price": 135 },
        { "name": "كرسبي فراخ", "price": 145 },
        { "name": "ستربس", "price": 135 },
        { "name": "ستربس ميكس جبن", "price": 145 },
        { "name": "شيش طاووق", "price": 135 },
        { "name": "سوبر كرانشي", "desc": "سوسيس + زنجر", "price": 135 },
        { "name": "الصعيدي فراخ", "desc": "شاورما فراخ - ستربس - بانية - ميكس جبن - بطاطس", "price": 170 },
        { "name": "ديابلو", "desc": "كرسي - تركي مدخن", "price": 165 },
        { "name": "شاورما فراخ", "price": 135 },
        { "name": "فاهيتا فراخ", "desc": "شاورما فراخ - مشروم", "price": 125 },
        { "name": "ميكس فراخ", "desc": "شاورما فراخ - بانية - ستربس", "price": 135 },
        { "name": "كريب كوردون بلو", "price": 150 },
        { "name": "كريب بانية بلدي", "price": 130 },
        { "name": "كريب ماستر", "desc": "كرسبي - شيش - تركي", "price": 165 }
      ]
    },
    {
      "category": "الحلو",
      "icon": "dessert",
      "items": [
        { "name": "وجبة ميكس نوتيلا رول", "price": 100 },
        { "name": "نوتيلا", "price": 75 },
        { "name": "كريب نوتيلا هوز", "price": 90 },
        { "name": "كلزوني نوتيلا", "price": 100 },
        { "name": "كلزوني ميكس نوتيلا", "price": 120 },
        { "name": "كلزوني لوتس", "price": 110 }
      ]
    },
    {
      "category": "المشروبات",
      "icon": "drink",
      "items": [
        { "name": "ماكسي", "price": 15 },
        { "name": "كانز بيبسي", "price": 20 },
        { "name": "كانز سيفن", "price": 20 },
        { "name": "كانز فيروز", "price": 25 },
        { "name": "لتر بيبسي", "price": 40 },
        { "name": "مياه صغيرة", "price": 10 }
      ]
    },
    {
      "category": "الصوصات",
      "icon": "coffee",
      "items": [
        { "name": "كاتشب", "price": "‎15 / 10" },
        { "name": "تومية", "price": "‎20 / 15" },
        { "name": "شيدر", "price": "‎30 / 20" },
        { "name": "باربيكيو", "price": "‎25 / 15" },
        { "name": "كولوسلو", "price": "‎25 / 15" },
        { "name": "رانش", "price": "‎25 / 15" },
        { "name": "مايونيز", "price": "‎25 / 15" },
        { "name": "تكساس", "price": "‎30 / 20" }
      ]
    },
    {
      "category": "الباستا",
      "icon": "utensils",
      "items": [
        { "name": "شاورما فراخ", "price": 170 },
        { "name": "ستربس", "price": 170 },
        { "name": "شيش طاووق", "price": 160 },
        { "name": "ميكس لحوم", "price": 175 },
        { "name": "ميكس جبن", "price": 160 },
        { "name": "جمبري", "price": 250 }
      ]
    },
    {
      "category": "المقبلات",
      "icon": "flame",
      "items": [
        { "name": "باكت بطاطس", "price": 40 },
        { "name": "باكت كريسبي شيدر", "price": 85 },
        { "name": "باكت بطاطس كريسبي شيدر", "price": 85 }
      ]
    },
    {
      "category": "السندوتشات",
      "icon": "sandwich",
      "items": [
        { "name": "فرنساوي كوردون", "desc": "كاتشب - مايونيز - شيدر", "price": 125 },
        { "name": "فرنساوي بانية بلدي", "desc": "كاتشب - مايونيز - شيدر", "price": 120 },
        { "name": "فرنساوي شيش", "desc": "تومية - باربيكيو", "price": 115 },
        { "name": "فرنساوي ستربس", "desc": "كاتشب - مايونيز - شيدر", "price": 120 },
        { "name": "فرنساوي شاورما فراخ", "desc": "تومية - خيار مخلل", "price": 115 },
        { "name": "فرنساوي شاورما لحم", "desc": "طحينة / بقدونس", "price": 140 },
        { "name": "فرنساوي كفتة", "desc": "طحينة / بقدونس", "price": 110 },
        { "name": "فرنساوي سجق", "desc": "طحينة / بقدونس", "price": 110 }
      ]
    },
    {
      "category": "برجر",
      "icon": "flame",
      "items": [
        { "name": "اوريجنال برجر", "desc": "برجر مشوي على الفحم مع صوص التكساس والكاتشب - خضار", "price": 125 },
        { "name": "ماستر برجر", "desc": "برجر مشوي على الفحم - صوص شيدر - صوص البيج تسي - خضار", "price": 130 },
        { "name": "جوسي لوسي", "desc": "برجر مشوي على الفحم - 2 موزريلا ستيكس - صوص شيدر - صوص بيج تسي - خضار", "price": 135 },
        { "name": "مشروم رانش", "desc": "برجر مشوي على الفحم - مشروم سوتيه - صوص رانش - خضار", "price": 140 },
        { "name": "سموك برجر", "desc": "برجر مشوي على الفحم - 2 موزريلا ستيكس - شرائح بيكون - صوص شيدر وبيج تسي - خضار", "price": 155 },
        { "name": "كريسبي فراخ", "desc": "بريوش - قطعة فراخ - خضار - صوص شيدر - صوص مايونيز", "price": 120 },
        { "name": "سوبر تشيكن ميجا", "desc": "بريوش - 2 قطعة فراخ - تركي مدخن - 2 موزريلا ستيكس - خضار - صوص شيدر - صوص مايونيز", "price": 200 },
        { "name": "تشيكن ميجا سنجل", "desc": "بريوش - قطعة فراخ - 2 موزريلا ستيكس - تركي مدخن - خضار - صوص شيدر - صوص مايونيز", "price": 150 }
      ]
    },
    {
      "category": "الوجبات",
      "icon": "truck",
      "items": [
        { "name": "وجبة شاورما فراخ عربي", "desc": "تومية - مخلل - بطاطس", "price": 125 },
        { "name": "وجبة شاورما لحمة عربي", "desc": "طحينة - مخلل - بطاطس", "price": 155 },
        { "name": "وجبة كريسبي", "desc": "از - كولوسلو - مخلل - شيدر - بطاطس", "price": 150 },
        { "name": "وجبة شيش", "desc": "از - تومية - مخلل - بطاطس - باربيكيو", "price": 150 },
        { "name": "وجبة كفتة", "desc": "از - طحينة - مخلل - بطاطس", "price": 150 },
        { "name": "وجبة بانية بلدي", "desc": "از - كولوسلو - مخلل - بطاطس - شيدر", "price": 160 }
      ]
    },
    {
      "category": "بيتزا",
      "icon": "pizza",
      "items": [
        { "name": "بيتزا سي رانش", "desc": "ستافد كراست ميكس جبن", "sizes": [{ "label": "S", "price": 300 }, { "label": "M", "price": 380 }, { "label": "L", "price": 500 }] },
        { "name": "ميكس جبن", "sizes": [{ "label": "S", "price": 130 }, { "label": "M", "price": 145 }, { "label": "L", "price": 180 }] },
        { "name": "تونه قطع", "sizes": [{ "label": "S", "price": null }, { "label": "M", "price": 215 }, { "label": "L", "price": 230 }] },
        { "name": "تونه ميكس جبن", "sizes": [{ "label": "S", "price": null }, { "label": "M", "price": 200 }, { "label": "L", "price": 260 }] },
        { "name": "جمبري", "sizes": [{ "label": "S", "price": 220 }, { "label": "M", "price": 280 }, { "label": "L", "price": 365 }] },
        { "name": "بيبروني", "sizes": [{ "label": "S", "price": 135 }, { "label": "M", "price": 155 }, { "label": "L", "price": 200 }] },
        { "name": "شاورما لحمة", "sizes": [{ "label": "S", "price": 160 }, { "label": "M", "price": 200 }, { "label": "L", "price": 245 }] },
        { "name": "سوبر سوبريم لحمة", "sizes": [{ "label": "S", "price": 120 }, { "label": "M", "price": 145 }, { "label": "L", "price": 185 }] },
        { "name": "بسطرمة", "sizes": [{ "label": "S", "price": 130 }, { "label": "M", "price": 155 }, { "label": "L", "price": 185 }] },
        { "name": "مارجريتا", "sizes": [{ "label": "S", "price": 100 }, { "label": "M", "price": 120 }, { "label": "L", "price": 140 }] },
        { "name": "سجق", "sizes": [{ "label": "S", "price": 145 }, { "label": "M", "price": 160 }, { "label": "L", "price": 195 }] },
        { "name": "سوسيس", "sizes": [{ "label": "S", "price": 130 }, { "label": "M", "price": 145 }, { "label": "L", "price": 165 }] },
        { "name": "ستربس", "sizes": [{ "label": "S", "price": 145 }, { "label": "M", "price": 170 }, { "label": "L", "price": 210 }] },
        { "name": "ميكس لحوم", "sizes": [{ "label": "S", "price": 150 }, { "label": "M", "price": 180 }, { "label": "L", "price": 210 }] },
        { "name": "شيش", "sizes": [{ "label": "S", "price": 140 }, { "label": "M", "price": 160 }, { "label": "L", "price": 195 }] },
        { "name": "فراخ", "sizes": [{ "label": "S", "price": 140 }, { "label": "M", "price": 160 }, { "label": "L", "price": 195 }] },
        { "name": "ميكس فراخ", "sizes": [{ "label": "S", "price": 150 }, { "label": "M", "price": 175 }, { "label": "L", "price": 215 }] },
        { "name": "فاهيتا فراخ", "sizes": [{ "label": "S", "price": 130 }, { "label": "M", "price": 155 }, { "label": "L", "price": 180 }] },
        { "name": "صعيدي فراخ", "desc": "ستافد كراست ميكس جبن", "sizes": [{ "label": "S", "price": 200 }, { "label": "M", "price": 240 }, { "label": "L", "price": 290 }, { "label": "XL", "price": 350 }] },
        { "name": "صعيدي لحوم", "desc": "ستافد كراست ميكس جبن", "sizes": [{ "label": "S", "price": 195 }, { "label": "M", "price": 230 }, { "label": "L", "price": 285 }, { "label": "XL", "price": 340 }] },
        { "name": "تيشن رانش", "sizes": [{ "label": "S", "price": 145 }, { "label": "M", "price": 170 }, { "label": "L", "price": 210 }] },
        { "name": "تيشن باربيكيو", "sizes": [{ "label": "S", "price": 145 }, { "label": "M", "price": 170 }, { "label": "L", "price": 210 }] }
      ]
    }
  ]
};

function parseDataText(text){
  var i = text.indexOf('{'), j = text.lastIndexOf('}');
  if (i < 0 || j <= i) throw new Error('صيغة الملف غلط');
  var obj = JSON.parse(text.slice(i, j + 1));
  if (!obj || !obj.menu || !obj.menu.length) throw new Error('الملف مفيهوش منيو');
  return obj;
}

/* بنحوّل بيانات الموقع لصفوف اللوحة (كل صنف بياخد id) */
function itemFromData(it, id){
  var o = { id: id, name: it.name || '', desc: it.desc || '', kind: 'single', price: null, price2: null, sizes: [] };
  if (it.sizes && it.sizes.length){
    o.kind = 'sizes';
    o.sizes = it.sizes.map(function(s){ return { label: s.label, price: (s.price == null ? null : s.price) }; });
  } else if (it.price2 != null || (typeof it.price === 'string' && it.price.indexOf('/') > -1)){
    o.kind = 'dual';
    if (typeof it.price === 'string'){
      var parts = it.price.split('/');
      o.price = toNum(parts[0]);
      o.price2 = toNum(parts[1]);
    } else {
      o.price = toNum(it.price);
      o.price2 = toNum(it.price2);
    }
  } else {
    o.price = toNum(it.price);
  }
  return o;
}
function stateFromData(data){
  var cats = [];
  (data.menu || []).forEach(function(sec, ci){
    var items = [];
    (sec.items || []).forEach(function(it, ii){
      items.push(itemFromData(it, 'i' + (ci + 1) + '_' + (ii + 1)));
    });
    cats.push({ id: 'c' + (ci + 1), name: sec.category || '', items: items });
  });
  return { categories: cats, savedAt: 0 };
}
function iconFor(name){
  var m = (BASE && BASE.menu) || [];
  for (var i = 0; i < m.length; i++) if (m[i].category === name) return m[i].icon || 'flame';
  return 'flame';
}
function toSiteMenu(){
  return state.categories.map(function(c){
    return {
      category: c.name,
      icon: iconFor(c.name),
      items: c.items.map(function(it){
        var o = { name: it.name };
        if (it.desc) o.desc = it.desc;
        if (it.kind === 'sizes') o.sizes = it.sizes.map(function(s){ return { label: s.label, price: s.price }; });
        else if (it.kind === 'dual') o.price = '\u200e' + (it.price == null ? '' : it.price) + ' / ' + (it.price2 == null ? '' : it.price2);
        else o.price = it.price;
        return o;
      })
    };
  });
}
function buildSiteData(){
  var data = JSON.parse(JSON.stringify(BASE));
  data.menu = toSiteMenu();
  var total = 0;
  data.menu.forEach(function(c){ total += (c.items || []).length; });
  (data.stats || []).forEach(function(s){
    if (s.label === 'صنف') s.number = String(total);
    if (s.label === 'قسم في المنيو') s.number = String(data.menu.length);
  });
  return data;
}

/* ============================================================
   كاتب ملف data.js  |  بيطلع الملف مقروء: كل صنف في سطر لوحده
   ============================================================ */
function serScalar(v){
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  return JSON.stringify(String(v));
}
function serObj(o){
  var parts = [], k;
  for (k in o){
    if (Object.prototype.hasOwnProperty.call(o, k)) parts.push(JSON.stringify(k) + ': ' + serScalar(o[k]));
  }
  return '{ ' + parts.join(', ') + ' }';
}
function serItem(it){
  var parts = ['"name": ' + serScalar(it.name)], i;
  if (it.desc) parts.push('"desc": ' + serScalar(it.desc));
  if (it.sizes && it.sizes.length){
    var sz = [];
    for (i = 0; i < it.sizes.length; i++){
      sz.push('{ "label": ' + serScalar(it.sizes[i].label) + ', "price": ' + serScalar(it.sizes[i].price) + ' }');
    }
    parts.push('"sizes": [' + sz.join(', ') + ']');
  } else {
    if (it.price !== undefined) parts.push('"price": ' + serScalar(it.price));
    if (it.price2 !== undefined) parts.push('"price2": ' + serScalar(it.price2));
  }
  return '{ ' + parts.join(', ') + ' }';
}
function serDataText(data){
  var L = [], k, keys = [];
  L.push('/* ============================================================');
  L.push('   بيانات منيو مطعم الصعيدي  |  data.js');
  L.push('   ------------------------------------------------------------');
  L.push('   كل صنف في سطر لوحده، والسعر جنبه. غيّر الرقم واحفظ.');
  L.push('   لوحة الأسعار بتكتب في الملف ده لوحدها.');
  L.push('   ============================================================ */');
  L.push('');
  L.push('const SAEEDY_DATA = {');
  for (k in data) if (Object.prototype.hasOwnProperty.call(data, k)) keys.push(k);
  keys = keys.filter(function(x){ return x !== 'menu'; });
  keys.push('menu');
  for (var idx = 0; idx < keys.length; idx++){
    var key = keys[idx], last = (idx === keys.length - 1), v = data[key];
    if (key === 'menu'){
      var secs = v || [];
      L.push('  "menu": [');
      for (var si = 0; si < secs.length; si++){
        var sec = secs[si], items = sec.items || [];
        L.push('    {');
        L.push('      "category": ' + serScalar(sec.category) + ',');
        L.push('      "icon": ' + serScalar(sec.icon || 'flame') + ',');
        L.push('      "items": [');
        for (var ii = 0; ii < items.length; ii++){
          L.push('        ' + serItem(items[ii]) + (ii < items.length - 1 ? ',' : ''));
        }
        L.push('      ]');
        L.push('    }' + (si < secs.length - 1 ? ',' : ''));
      }
      L.push('  ]' + (last ? '' : ','));
    } else if (Object.prototype.toString.call(v) === '[object Array]' && v.length && typeof v[0] === 'object'){
      L.push('  ' + JSON.stringify(key) + ': [');
      for (var ai = 0; ai < v.length; ai++){
        L.push('    ' + serObj(v[ai]) + (ai < v.length - 1 ? ',' : ''));
      }
      L.push('  ]' + (last ? '' : ','));
    } else if (Object.prototype.toString.call(v) === '[object Array]'){
      L.push('  ' + JSON.stringify(key) + ': [' + v.map(serScalar).join(', ') + ']' + (last ? '' : ','));
    } else {
      L.push('  ' + JSON.stringify(key) + ': ' + serScalar(v) + (last ? '' : ','));
    }
  }
  L.push('};');
  L.push('');
  return L.join('\n');
}

function buildDataText(){
  return serDataText(buildSiteData());
}
function downloadData(){
  var text = buildDataText();
  var blob = new Blob([text], { type: 'text/javascript;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'data.js';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); }, 6000);
  return text.length;
}
function showExport(bytes){
  var kb = Math.round(bytes / 1024);
  document.getElementById('exportText').innerHTML =
    'نزّلنا ملف <b>data.js</b> (' + kb + ' كيلو) — ده ملف الأسعار الجديد.<br><br>' +
    'ارفعه على GitHub بنفسك: افتح الريبو، <span dir="ltr">Add file</span>، بعدها <span dir="ltr">Upload files</span>، اختار <span dir="ltr">data.js</span>، وبعدها <span dir="ltr">Commit changes</span>.';
  document.getElementById('exportModal').classList.add('open');
}

/* ============================================================
   البيانات الأصلية (124 صنف / 12 قسم) + التخزين + الرسم
   ============================================================ */
var ORIGINAL = null;   /* المنيو زي ما نزل من الموقع أول ما فتحت اللوحة */

var KEY   = 'saeedy-admin-v1';
var DKEY  = KEY + ':draft';
var HKEY  = KEY + ':history';
var STORE_OK = true;

var state = null;      /* الشغل الحالي */
var saved = null;      /* آخر حفظ */
var draft = null;      /* تعديلات من آخر مرة */
var activeCat = 'all';
var query = '';
var editId = null, modalKind = 'single';

function clone(o){ return JSON.parse(JSON.stringify(o)); }
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ STORE_OK=false; return null; } }
function lsSet(k,v){ try{ localStorage.setItem(k,v); return true; }catch(e){ STORE_OK=false; return false; } }
function lsDel(k){ try{ localStorage.removeItem(k); }catch(e){} }

function digits(s){
  var map = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'};
  return String(s == null ? '' : s).replace(/[٠-٩۰-۹]/g, function(c){ return map[c] || c; });
}
function toNum(v){
  var d = digits(v).replace(/[^0-9]/g,'');
  return d === '' ? null : parseInt(d, 10);
}
function norm(s){
  return String(s == null ? '' : s)
    .replace(/[\u064B-\u065F\u0670\u0640]/g,'')
    .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
    .replace(/\s+/g,' ').trim().toLowerCase();
}
function catById(id){
  for (var i=0;i<state.categories.length;i++) if (state.categories[i].id === id) return state.categories[i];
  return null;
}
function savedItem(id){
  for (var i=0;i<saved.categories.length;i++){
    var its = saved.categories[i].items;
    for (var j=0;j<its.length;j++) if (its[j].id === id) return its[j];
  }
  return null;
}
function itemChanged(it){
  var old = savedItem(it.id);
  if (!old) return true;
  return JSON.stringify(old) !== JSON.stringify(it);
}
function countItems(){
  var n = 0;
  state.categories.forEach(function(c){ n += c.items.length; });
  return n;
}
function diffCount(){
  var n = 0, seen = {};
  state.categories.forEach(function(c){
    c.items.forEach(function(it){
      seen[it.id] = 1;
      if (itemChanged(it)) n++;
    });
  });
  saved.categories.forEach(function(c){
    c.items.forEach(function(it){ if (!seen[it.id]) n++; });
  });
  return n;
}
function isDirty(){ return JSON.stringify(state) !== JSON.stringify(saved); }

/* ---------- الرسم ---------- */
function priceField(it, f, val, label){
  var v = (val == null) ? '' : val;
  var tag = label ? '<span class="size-tag">' + label + '</span>' : '';
  return tag + '<span class="price-field"><input type="text" inputmode="numeric" value="' + v + '"' +
         ' data-id="' + it.id + '" data-f="' + f + '" aria-label="سعر ' + it.name + '"><span>ج.م</span></span>';
}
function priceHtml(it){
  var h = '';
  if (it.kind === 'sizes'){
    it.sizes.forEach(function(sz, idx){
      h += priceField(it, 's' + idx, sz.price, sz.label);
    });
  } else if (it.kind === 'dual'){
    h += priceField(it, 'price', it.price) + '<span class="slash">/</span>' + priceField(it, 'price2', it.price2);
  } else {
    h += priceField(it, 'price', it.price);
  }
  return h;
}
function oldHtml(it){
  var old = savedItem(it.id);
  if (!old || !itemChanged(it)) return '';
  if (it.kind === 'single' && old.kind === 'single') return '<span class="price-old">' + (old.price == null ? '' : old.price) + '</span>';
  if (it.kind === 'dual' && old.kind === 'dual') return '<span class="price-old">' + (old.price == null ? '' : old.price) + ' / ' + (old.price2 == null ? '' : old.price2) + '</span>';
  return '';
}
function rowHtml(it){
  var chg = itemChanged(it);
  var isNew = !savedItem(it.id);
  var badge = chg ? '<span class="prow-flag">' + (isNew ? 'جديد' : 'متغير') + '</span>' : '';
  var desc = it.desc ? '<span class="prow-desc">' + esc(it.desc) + '</span>' : '';
  var multi = (it.kind !== 'single') ? ' prow--multi' : '';
  return '<div class="prow' + (chg ? ' is-changed' : '') + multi + '" data-row="' + it.id + '">' +
      '<div class="prow-main"><span class="prow-name">' + esc(it.name) + desc + '</span>' + badge + '</div>' +
      '<div class="price-box">' + oldHtml(it) + priceHtml(it) + '</div>' +
      '<div class="row-actions">' +
        '<button class="row-btn edit" type="button" data-act="edit" data-id="' + it.id + '" aria-label="تعديل الصنف">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4l10-10-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg></button>' +
        '<button class="row-btn" type="button" data-act="del" data-id="' + it.id + '" aria-label="حذف الصنف">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg></button>' +
      '</div></div>';
}
function esc(s){
  return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function chipsHtml(){
  var h = '<button class="chip' + (activeCat === 'all' ? ' is-active' : '') + '" type="button" data-cat="all">كل الأقسام</button>';
  state.categories.forEach(function(c){
    h += '<button class="chip' + (activeCat === c.id ? ' is-active' : '') + '" type="button" data-cat="' + c.id + '">' + esc(c.name) + '</button>';
  });
  h += '<button class="chip add" type="button" data-act="newcat">+ قسم جديد</button>';
  return h;
}
function listHtml(){
  var q = norm(query), out = '', shown = 0;
  state.categories.forEach(function(c){
    if (activeCat !== 'all' && activeCat !== c.id) return;
    var items = c.items.filter(function(it){
      if (!q) return true;
      return norm(it.name).indexOf(q) > -1 || norm(it.desc || '').indexOf(q) > -1;
    });
    if (!items.length && q) return;
    shown += items.length;
    out += '<div class="cat-head"><div class="cat-head-right"><h3>' + esc(c.name) + '</h3><span>' + c.items.length + ' صنف</span></div>' +
      '<button class="add-btn" type="button" data-act="add" data-cat="' + c.id + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>صنف جديد</button></div>';
    out += '<div class="rows">' + items.map(rowHtml).join('') +
      '<button class="add-row" type="button" data-act="add" data-cat="' + c.id + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>إضافة صنف لـ' + esc(c.name) + '</button></div>';
  });
  if (!out) out = '<div class="empty">مفيش صنف بالاسم ده.</div>';
  return out;
}
function relTime(ts){
  if (!ts) return 'لسه محفظتش';
  var m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return 'دلوقتي';
  if (m === 1) return 'من دقيقة';
  if (m < 60) return 'من ' + m + ' دقايق';
  var h = Math.round(m / 60);
  if (h < 24) return 'من ' + h + ' ساعة';
  return 'من ' + Math.round(h / 24) + ' يوم';
}
function render(){
  if (!state) return;
  document.getElementById('chips').innerHTML = chipsHtml();
  document.getElementById('list').innerHTML = listHtml();
  document.getElementById('statItems').textContent = countItems();
  document.getElementById('statCats').textContent = state.categories.length;
  document.getElementById('statSaved').textContent = relTime(state.savedAt);
  updateSavebar();
}
function updateSavebar(){
  if (!state) return;
  var n = diffCount();
  var c = document.getElementById('saveCount'), h = document.getElementById('saveHint'),
      d = document.getElementById('saveDot'), b = document.getElementById('saveBtn');
  if (n > 0){
    c.textContent = n === 1 ? 'تعديل واحد لسه محفظش' : n + ' تعديلات لسه محفظتش';
    h.textContent = 'اضغط حفظ عشان يتثبت';
    d.className = 'dot';
    b.disabled = false;
  } else {
    c.textContent = 'كل حاجة محفوظة';
    h.textContent = 'مفيش تعديلات';
    d.className = 'dot ok';
    b.disabled = true;
  }
}
/* ---------- أدوات صغيرة ---------- */
function findItem(id){
  for (var i=0;i<state.categories.length;i++){
    var its = state.categories[i].items;
    for (var j=0;j<its.length;j++) if (its[j].id === id) return its[j];
  }
  return null;
}
function findCatOf(id){
  for (var i=0;i<state.categories.length;i++){
    var its = state.categories[i].items;
    for (var j=0;j<its.length;j++) if (its[j].id === id) return state.categories[i];
  }
  return null;
}
var toastTimer = null;
function toast(msg){
  var box = document.getElementById('toast'), t = document.getElementById('toastText');
  t.textContent = msg; box.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ box.classList.remove('show'); }, 2600);
}
function markDraft(){ if (isDirty()) lsSet(DKEY, JSON.stringify(state)); else lsDel(DKEY); }
function refreshRow(id){
  var it = findItem(id), row = document.querySelector('[data-row="' + id + '"]');
  if (!it || !row) return;
  var chg = itemChanged(it);
  row.classList.toggle('is-changed', chg);
  var main = row.querySelector('.prow-main');
  var badge = main.querySelector('.prow-flag');
  if (chg){
    if (!badge){ badge = document.createElement('span'); badge.className = 'prow-flag'; main.appendChild(badge); }
    badge.textContent = savedItem(id) ? 'متغير' : 'جديد';
  } else if (badge) badge.remove();
  var box = row.querySelector('.price-box');
  var oldEl = box.querySelector('.price-old');
  var oh = oldHtml(it);
  if (oh){ if (oldEl) oldEl.outerHTML = oh; else box.insertAdjacentHTML('afterbegin', oh); }
  else if (oldEl) oldEl.remove();
}

/* ---------- التعديل على الأسعار ---------- */
function onPriceInput(e){
  var inp = e.target.closest ? e.target.closest('input[data-id]') : null;
  if (!inp) return;
  var it = findItem(inp.getAttribute('data-id'));
  if (!it) return;
  var f = inp.getAttribute('data-f');
  var v = toNum(inp.value);
  if (f === 'price') it.price = v;
  else if (f === 'price2') it.price2 = v;
  else if (f.charAt(0) === 's'){ var idx = parseInt(f.slice(1), 10); if (it.sizes[idx]) it.sizes[idx].price = v; }
  refreshRow(it.id);
  updateSavebar();
  markDraft();
}
function onPriceBlur(e){
  var inp = e.target.closest ? e.target.closest('input[data-id]') : null;
  if (!inp) return;
  var it = findItem(inp.getAttribute('data-id'));
  if (!it) return;
  var f = inp.getAttribute('data-f'), v = null;
  if (f === 'price') v = it.price; else if (f === 'price2') v = it.price2;
  else if (f.charAt(0) === 's'){ var idx = parseInt(f.slice(1), 10); v = it.sizes[idx] ? it.sizes[idx].price : null; }
  inp.value = (v == null) ? '' : v;
}

/* ---------- نافذة الصنف ---------- */
function openItem(itemId, catId){
  editId = itemId || null;
  var it = itemId ? findItem(itemId) : null;
  modalKind = it ? it.kind : 'single';
  document.getElementById('mTitle').textContent = it ? 'تعديل الصنف' : 'صنف جديد';
  document.getElementById('mSub').textContent = it ? 'التعديل بيتطبق لما تضغط «تم».' : 'الصنف هيتضاف في القسم اللي تختاره.';
  document.getElementById('mSubmit').textContent = it ? 'تم' : 'إضافة الصنف';
  document.getElementById('mName').value = it ? it.name : '';
  document.getElementById('mErr').classList.remove('show');
  var sel = document.getElementById('mCat');
  var cid = catId || (it ? (findCatOf(it.id) || {}).id : state.categories[0].id);
  sel.value = cid;
  sel.disabled = !!it;
  Array.prototype.forEach.call(document.querySelectorAll('#mKind button'), function(b){
    b.classList.toggle('on', b.getAttribute('data-kind') === modalKind);
  });
  renderModalPrices(it);
  document.getElementById('itemModal').classList.add('open');
  setTimeout(function(){
    var n = document.getElementById('mName');
    n.focus();
    try { n.select(); } catch(e){}
  }, 60);
}
function renderModalPrices(it){
  var box = document.getElementById('mPrices');
  var h = '';
  if (modalKind === 'single'){
    h = '<div class="field"><label for="mp1">السعر</label><div class="price-input"><input id="mp1" type="text" inputmode="numeric" value="' +
        ((it && it.price != null) ? it.price : '') + '"><span>ج.م</span></div></div>';
  } else if (modalKind === 'dual'){
    h = '<div class="field"><label>السعرين</label><div class="field-row">' +
        '<div class="price-input"><input id="mp1" type="text" inputmode="numeric" value="' + ((it && it.price != null) ? it.price : '') + '"><span>ج.م</span></div>' +
        '<div class="price-input"><input id="mp2" type="text" inputmode="numeric" value="' + ((it && it.price2 != null) ? it.price2 : '') + '"><span>ج.م</span></div>' +
        '</div><p class="hint">اكتب السعرين زي ما هما في المنيو.</p></div>';
  } else {
    var labels = (it && it.sizes && it.sizes.length) ? it.sizes.map(function(s){ return s.label; }) : ['S','M','L'];
    h = '<div class="field"><label>أسعار المقاسات</label><div class="field-row">';
    labels.forEach(function(lb, i){
      var val = (it && it.sizes && it.sizes[i] && it.sizes[i].price != null) ? it.sizes[i].price : '';
      h += '<div><div class="price-input" style="flex-direction:column;gap:2px;padding:8px 6px">' +
           '<span class="size-tag">' + lb + '</span>' +
           '<input id="ms' + i + '" type="text" inputmode="numeric" value="' + val + '"></div></div>';
    });
    h += '</div><p class="hint">سيب المقاس فاضي لو مش موجود.</p></div>';
  }
  box.innerHTML = h;
}
function submitModal(){
  var err = document.getElementById('mErr');
  var name = document.getElementById('mName').value.trim();
  if (!name){ err.textContent = 'اكتب اسم الصنف الأول.'; err.classList.add('show'); return; }
  var catId = document.getElementById('mCat').value;
  var cat = catById(catId);
  if (!cat){ err.textContent = 'اختار القسم.'; err.classList.add('show'); return; }

  var obj;
  if (editId){
    obj = findItem(editId);
    obj.name = name;
    obj.kind = modalKind;
  } else {
    obj = { id: 'n' + Date.now().toString(36), name: name, desc: '', kind: modalKind };
  }
  if (modalKind === 'sizes'){
    var labels = (obj.sizes && obj.sizes.length) ? obj.sizes.map(function(s){ return s.label; }) : ['S','M','L'];
    var sizes = [];
    labels.forEach(function(lb, i){
      var inp = document.getElementById('ms' + i);
      sizes.push({ label: lb, price: inp ? toNum(inp.value) : null });
    });
    obj.sizes = sizes; obj.price = null; obj.price2 = null;
  } else if (modalKind === 'dual'){
    var p1 = toNum(document.getElementById('mp1').value);
    var p2 = toNum(document.getElementById('mp2').value);
    if (p1 == null || p2 == null){ err.textContent = 'اكتب السعرين.'; err.classList.add('show'); return; }
    obj.price = p1; obj.price2 = p2; obj.sizes = [];
  } else {
    var p = toNum(document.getElementById('mp1').value);
    if (p == null){ err.textContent = 'اكتب السعر.'; err.classList.add('show'); return; }
    obj.price = p; obj.price2 = null; obj.sizes = [];
  }

  var isNew = !editId;
  if (isNew) cat.items.push(obj);
  document.getElementById('itemModal').classList.remove('open');
  render(); markDraft();
  toast(isNew ? 'الصنف اتضاف. لسه محفظتش.' : 'الصنف اتعدل. لسه محفظتش.');
  if (isNew){
    setTimeout(function(){
      var row = document.querySelector('[data-row="' + obj.id + '"]');
      if (row) row.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 80);
  }
  editId = null;
}
/* ---------- تأكيد ---------- */
var confirmCb = null;
function askConfirm(title, text, okLabel, cb){
  document.getElementById('cTitle').textContent = title;
  document.getElementById('cText').textContent = text;
  document.getElementById('cOk').textContent = okLabel || 'أيوه';
  confirmCb = cb;
  document.getElementById('confirmModal').classList.add('open');
}
function closeConfirm(){ document.getElementById('confirmModal').classList.remove('open'); confirmCb = null; }

function deleteItem(id){
  var it = findItem(id);
  if (!it) return;
  askConfirm('حذف صنف', 'هتحذف «' + it.name + '» من المنيو. مش هيتشال خالص غير لما تحفظ.', 'احذفه', function(){
    var cat = findCatOf(id);
    if (!cat) return;
    cat.items = cat.items.filter(function(x){ return x.id !== id; });
    render(); markDraft(); toast('اتحذف. لسه محفظتش.');
  });
}

/* ---------- الحفظ والتراجع ---------- */
function doSave(){
  if (!state){ toast('الأسعار لسه بتتحمل'); return; }
  if (!diffCount()){ toast('مفيش تعديلات تحفظها'); return; }
  var h = [];
  try { h = JSON.parse(lsGet(HKEY) || '[]'); } catch(e){ h = []; }
  h.push(clone(saved));
  if (h.length > 10) h.shift();
  lsSet(HKEY, JSON.stringify(h));
  state.savedAt = Date.now();
  lsSet(SAVED_AT_KEY, String(state.savedAt));
  saved = clone(state);
  /* بنسيب نسخة من التعديلات لحد ما النشر ينجح — لو النشر فشل، بنرجّعها من الشريط */
  lsSet(DKEY, JSON.stringify(state)); draft = clone(state);
  hideDraft(); render();
  publishSite();
}
function undoLastSave(){
  if (!state){ toast('الأسعار لسه بتتحمل'); return; }
  var h = [];
  try { h = JSON.parse(lsGet(HKEY) || '[]'); } catch(e){ h = []; }
  if (!h.length){ toast('مفيش حفظ قديم ترجع له'); return; }
  askConfirm('تراجع عن آخر حفظ', 'الأسعار هترجع زي ما كانت قبل آخر مرة حفظت.', 'رجّع', function(){
    var prev = h.pop();
    lsSet(HKEY, JSON.stringify(h));
    state = clone(prev);
    /* الأسعار اللي على الموقع لسه زي آخر حفظ — فالتعديل ده لسه محتاج «حفظ ونشر» */
    lsSet(DKEY, JSON.stringify(state)); draft = clone(state);
    render(); toast('رجعت للي قبل آخر حفظ — اضغط حفظ ونشر عشان يتنشر');
  });
}
function resetAll(){
  if (!ORIGINAL){ toast('الأسعار لسه بتتحمّل'); return; }
  askConfirm('استرجاع المنيو الأصلي', 'كل الأصناف والأسعار هترجع زي المنيو الأصلي، وأي تعديل عملته هيتشال.', 'رجّع الأصلي', function(){
    state = clone(ORIGINAL);
    state.savedAt = saved.savedAt || 0;
    render(); markDraft(); toast('المنيو رجع لأصله. اضغط حفظ عشان يتثبت.');
  });
}
function cancelChanges(){
  if (!isDirty()){ toast('مفيش تعديلات'); return; }
  askConfirm('إلغاء التعديلات', 'كل اللي غيّرته من غير حفظ هيتشال.', 'الغي', function(){
    state = clone(saved); lsDel(DKEY); draft = null;
    hideDraft(); render(); toast('اتلغت التعديلات');
  });
}
function newCategory(){
  var name = window.prompt('اسم القسم الجديد؟');
  if (!name) return;
  name = name.trim();
  if (!name) return;
  var id = 'c' + Date.now().toString(36);
  state.categories.push({ id: id, name: name, items: [] });
  activeCat = id;
  render(); markDraft(); toast('القسم اتضاف. لسه محفظتش.');
}

/* ---------- بانر التعديلات المعلقة ---------- */
function showDraft(){ document.getElementById('draftBanner').classList.add('show'); }
function hideDraft(){ document.getElementById('draftBanner').classList.remove('show'); }


/* ============================================================
   النشر على GitHub (GitHub Pages)
   المفتاح بيتحفظ في المتصفح ده بس (localStorage) على جهاز صاحب
   المطعم، ومش بيتكتب في ملف الموقع اللي بيتنشر ولا بيتبعت لأي حد.
   ============================================================ */
var GH_KEY = 'saeedy-gh-v1';
var GH_DEF = { repo: 'aymanmohamednagih-create/saeedy-menu', path: 'data.js', branch: 'main' };
var GH_API = 'https://api.github.com';
var publishing = false;

function ghCfg(){
  var c = null;
  try { c = JSON.parse(lsGet(GH_KEY) || 'null'); } catch (e) { c = null; }
  c = c || {};
  return {
    token:  c.token || '',
    repo:   String(c.repo || GH_DEF.repo).trim(),
    path:   GH_DEF.path,
    branch: String(c.branch || GH_DEF.branch).trim() || 'main'
  };
}
function ghSaveCfg(c){ return lsSet(GH_KEY, JSON.stringify(c)); }

function ghPagesUrl(repo){
  var p = String(repo || '').split('/');
  if (p.length !== 2 || !p[0] || !p[1]) return '';
  if (p[1].toLowerCase() === (p[0] + '.github.io').toLowerCase()) return 'https://' + p[1] + '/';
  return 'https://' + p[0] + '.github.io/' + p[1] + '/';
}
function ghPathEnc(path){
  return String(path).split('/').map(encodeURIComponent).join('/');
}
function ghB64(str){
  var bytes = new TextEncoder().encode(str);
  var bin = '', CH = 0x8000;
  for (var i = 0; i < bytes.length; i += CH){
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
  }
  return btoa(bin);
}
function ghCall(method, url, token, body){
  var headers = { 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  var opts = { method: method, headers: headers, cache: 'no-store' };
  if (body != null){ headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
  return fetch(url, opts).then(function(res){
    return res.text().then(function(txt){
      var data = null;
      try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
      return { ok: res.ok, status: res.status, data: data };
    });
  });
}
function ghFail(msg){ var e = new Error(msg); e.gh = msg; return e; }
function ghErrText(r, cfg){
  var st = r.status, msg = (r.data && r.data.message) || '';
  if (st === 401) return 'المفتاح غلط أو انتهت صلاحيته. اعمل مفتاح جديد من GitHub والصقه هنا تاني.';
  if (st === 403){
    if (/rate limit|secondary rate/i.test(msg)) return 'GitHub واقف شوية بسبب محاولات كتير. استنى دقيقة وجرب تاني.';
    return 'المفتاح ملوش صلاحية يكتب في الريبو. من GitHub خلي صلاحية Contents = Read and write للريبو ده.';
  }
  if (st === 404) return 'مش لاقي «' + cfg.repo + '» أو الملف «' + cfg.path + '». اتأكد من اسم الريبو والفرع، وإن المفتاح متاح للريبو ده.';
  if (st === 409) return 'حد تاني عدّل الملف في نفس اللحظة. جرب تاني بعد شوية.';
  if (st === 422) return 'GitHub رفض الطلب. اتأكد إن اسم الملف والفرع صح.';
  if (st >= 500) return 'GitHub فيه مشكلة مؤقتة دلوقتي (خطأ ' + st + '). جرب تاني بعد دقيقة.';
  return 'GitHub رجّع خطأ رقم ' + st + '. جرب تاني.';
}
function ghStamp(){
  var d = new Date();
  function p(n){ return (n < 10 ? '0' : '') + n; }
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

/* ---------- شاشة الإعدادات ---------- */
function ghErr(msg){
  var e = document.getElementById('ghErr');
  e.textContent = msg || '';
  if (msg) e.classList.add('show'); else e.classList.remove('show');
}
function ghOk(msg){
  var e = document.getElementById('ghOk');
  e.textContent = msg || '';
  if (msg) e.classList.add('show'); else e.classList.remove('show');
}
function ghLinkUpdate(){
  var repo = document.getElementById('ghRepo').value.trim() || GH_DEF.repo;
  var el = document.getElementById('ghLinkPreview');
  el.textContent = ghPagesUrl(repo) || '—';
}
function openGh(errMsg){
  var cfg = ghCfg();
  var tok = document.getElementById('ghToken');
  tok.value = '';
  tok.placeholder = cfg.token ? '••••••• مفتاح محفوظ — سيبها فاضية لو مش هتغيّره' : 'github_pat_...';
  document.getElementById('ghRepo').value = cfg.repo;
  document.getElementById('ghBranch').value = cfg.branch;
  ghErr(errMsg || '');
  ghOk(cfg.token ? 'فيه مفتاح محفوظ على المتصفح ده.' : '');
  ghLinkUpdate();
  document.getElementById('ghModal').classList.add('open');
  setTimeout(function(){
    try { (cfg.token ? document.getElementById('ghRepo') : tok).focus(); } catch (e) {}
  }, 80);
}
function closeGh(){ document.getElementById('ghModal').classList.remove('open'); }

function ghSaveSettings(){
  var cur = ghCfg();
  var tok = document.getElementById('ghToken').value.trim();
  var repo = document.getElementById('ghRepo').value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '');
  var path = GH_DEF.path;
  var branch = document.getElementById('ghBranch').value.trim() || 'main';
  ghErr(''); ghOk('');
  if (repo.split('/').length !== 2 || !repo.split('/')[0] || !repo.split('/')[1]){
    ghErr('اسم الريبو بالشكل ده: صاحب-الحساب/اسم-الريبو'); return;
  }
  var token = tok || cur.token;
  if (!token){ ghErr('الصق مفتاح GitHub الأول.'); return; }
  if (!ghSaveCfg({ token: token, repo: repo, path: path, branch: branch })){
    ghErr('المتصفح مش بيسمح بالحفظ. افتح الصفحة في Chrome.'); return;
  }
  ghOk('اتحفظ على الجهاز ده. المفتاح مش موجود في الموقع اللي بيتنشر.');
  ghLinkUpdate();
  toast('إعدادات النشر اتحفظت');
  setTimeout(closeGh, 1100);
}

function ghTest(){
  var cfg = ghCfg();
  var tok = document.getElementById('ghToken').value.trim() || cfg.token;
  var repo = document.getElementById('ghRepo').value.trim() || cfg.repo;
  if (!tok){ ghErr('الصق المفتاح الأول.'); return; }
  var btn = document.getElementById('ghTestBtn');
  ghErr(''); ghOk('');
  btn.disabled = true; btn.textContent = 'بنشوف…';
  ghCall('GET', GH_API + '/repos/' + repo, tok).then(function(r){
    btn.disabled = false; btn.textContent = 'اتأكد من الاتصال';
    if (!r.ok){ ghErr(ghErrText(r, { repo: repo, path: 'index.html' })); return; }
    var perm = r.data && r.data.permissions;
    if (perm && perm.push === false){
      ghErr('المفتاح شايف الريبو بس مش قادر يكتب فيه. خلي Contents = Read and write.'); return;
    }
    ghOk('تمام، المفتاح شغال على «' + (r.data.full_name || repo) + '».');
  }).catch(function(){
    btn.disabled = false; btn.textContent = 'اتأكد من الاتصال';
    ghErr('مفيش اتصال بـ GitHub. اتأكد إن النت شغال وجرب تاني.');
  });
}

/* ---------- النشر ---------- */
function setPublishing(on){
  publishing = !!on;
  var b = document.getElementById('saveBtn');
  if (!b) return;
  if (on){
    b.dataset.html = b.innerHTML;
    b.classList.add('is-busy');
    b.textContent = 'بنشر على GitHub…';
  } else {
    b.classList.remove('is-busy');
    if (b.dataset.html) b.innerHTML = b.dataset.html;
  }
}
function pubRow(label, val){
  return '<div><span>' + esc(label) + '</span><b dir="auto">' + esc(val) + '</b></div>';
}
function pubOpen(ok, title, text, rows, mainLabel, mainFn, altLabel, altFn){
  document.getElementById('pTitle').textContent = title;
  document.getElementById('pText').innerHTML = text;
  document.getElementById('pMeta').innerHTML = (rows || []).join('');
  var main = document.getElementById('pMain'), alt = document.getElementById('pAlt');
  main.textContent = mainLabel || 'تمام';
  alt.textContent = altLabel || 'تمام';
  main.onclick = function(){ document.getElementById('publishModal').classList.remove('open'); if (mainFn) mainFn(); };
  alt.onclick = function(){ document.getElementById('publishModal').classList.remove('open'); if (altFn) altFn(); };
  document.getElementById('publishModal').classList.add('open');
}
function showPublishOk(cfg, res, bytes){
  lsDel(DKEY); draft = null; hideDraft();
  var sha = (res && res.commit && res.commit.sha) ? res.commit.sha.slice(0, 7) : '';
  var url = ghPagesUrl(cfg.repo);
  pubOpen(true,
    'تم النشر ✓',
    'ملف <b dir="ltr">data.js</b> اترفع على GitHub. الموقع بيتحدّث في خلال دقيقة تقريبًا.<br>لو لسه شايف الأسعار القديمة، اعمل تحديث للصفحة بـ <span dir="ltr" style="white-space:nowrap">Ctrl + F5</span>.',
    [pubRow('الملف', cfg.path), pubRow('الريبو', cfg.repo), pubRow('رقم التحديث', sha), pubRow('حجم الملف', Math.round(bytes / 1024) + ' كيلو')],
    url ? 'افتح الموقع' : 'تمام',
    url ? function(){ window.open(url, '_blank', 'noopener'); } : null,
    'تمام', null);
}
function showPublishFail(cfg, err){
  var msg = (err && (err.gh || err.message)) || 'حصل خطأ مش معروف.';
  if (err && (err.name === 'TypeError' || /Failed to fetch|NetworkError|Load failed/i.test(msg))){
    msg = 'مفيش اتصال بـ GitHub. اتأكد إن النت شغال على الجهاز وجرب تاني.';
  }
  pubOpen(false,
    'الموقع ماتنشرش',
    esc(msg) + '<br><br>تعديلاتك محفوظة على الجهاز ده. تقدر تنزّل الملف وترفعه بنفسك على GitHub: <span dir="ltr">Upload files</span> وبعدها <span dir="ltr">Commit changes</span>.',
    [pubRow('الريبو', cfg.repo), pubRow('الملف', cfg.path)],
    'جرب تاني', function(){ publishSite(); },
    'نزّل نسخة', function(){ try { showExport(downloadData()); } catch (e) { toast('مش عارف أعمل الملف'); } });
}

function publishSite(force){
  if (publishing) return;
  var cfg = ghCfg();
  if (!force && dataSource === 'fallback'){
    askConfirm('الأسعار دي مش من الموقع',
      'الأسعار اللي شايفها دي نسخة قديمة محفوظة جوه الصفحة، مش اللي على الموقع. لو كمّلت، الموقع هياخد الأسعار دي. جرّب «جرب تاني» في الشريط الأحمر الأول لو النت رجع.',
      'كمّل وانشر', function(){ publishSite(true); });
    return;
  }
  if (!cfg.token){
    openGh('لسه مفيش مفتاح GitHub محفوظ. الصق المفتاح هنا مرة واحدة، وبعدها الحفظ هيبقى بينشر لوحده.');
    return;
  }
  var text;
  try { text = buildDataText(); } catch (e){ toast('مش عارف أجهز ملف الأسعار: ' + e.message); return; }
  closeGh();
  setPublishing(true);
  ghCall('GET', GH_API + '/repos/' + cfg.repo, cfg.token)
    .then(function(r){
      if (!r.ok) throw ghFail(ghErrText(r, cfg));
      return ghCall('GET', GH_API + '/repos/' + cfg.repo + '/contents/' + ghPathEnc(cfg.path) + '?ref=' + encodeURIComponent(cfg.branch), cfg.token);
    })
    .then(function(r){
      var sha = null;
      if (r.ok && r.data && r.data.sha) sha = r.data.sha;
      else if (r.status !== 404) throw ghFail(ghErrText(r, cfg));
      return ghPut(cfg, text, sha, 0);
    })
    .then(function(res){
      setPublishing(false);
      showPublishOk(cfg, res, new TextEncoder().encode(text).length);
    })
    .catch(function(err){
      setPublishing(false);
      showPublishFail(cfg, err);
    });
}
function ghPut(cfg, text, sha, attempt){
  var body = { message: 'تحديث أسعار المنيو — ' + ghStamp(), content: ghB64(text), branch: cfg.branch };
  if (sha) body.sha = sha;
  return ghCall('PUT', GH_API + '/repos/' + cfg.repo + '/contents/' + ghPathEnc(cfg.path), cfg.token, body)
    .then(function(r){
      if (r.ok && r.data && r.data.commit) return r.data;
      if (r.status === 409 && attempt < 1){
        return ghCall('GET', GH_API + '/repos/' + cfg.repo + '/contents/' + ghPathEnc(cfg.path) + '?ref=' + encodeURIComponent(cfg.branch), cfg.token)
          .then(function(g){
            return ghPut(cfg, text, (g.ok && g.data && g.data.sha) ? g.data.sha : null, attempt + 1);
          });
      }
      throw ghFail(ghErrText(r, cfg));
    });
}

(function ghWire(){
  document.getElementById('ghSettingsBtn').addEventListener('click', function(){
    document.getElementById('toolsMenu').classList.remove('open');
    openGh('');
  });
  document.getElementById('ghCancel').addEventListener('click', closeGh);
  document.getElementById('ghSaveBtn').addEventListener('click', ghSaveSettings);
  document.getElementById('ghTestBtn').addEventListener('click', ghTest);
  document.getElementById('ghForgetBtn').addEventListener('click', function(){
    var cfg = ghCfg();
    if (!cfg.token){ ghErr('مفيش مفتاح محفوظ أصلاً.'); return; }
    askConfirm('مسح المفتاح', 'المفتاح هيتشال من المتصفح ده. الأسعار هتفضل زي ما هي، بس النشر التلقائي هيقف لحد ما تحط مفتاح تاني.', 'امسح', function(){
      ghSaveCfg({ token: '', repo: cfg.repo, path: cfg.path, branch: cfg.branch });
      document.getElementById('ghToken').value = '';
      document.getElementById('ghToken').placeholder = 'github_pat_...';
      ghOk(''); ghErr('');
      toast('المفتاح اتمسح من المتصفح ده');
    });
  });
  document.getElementById('ghRepo').addEventListener('input', ghLinkUpdate);
  document.getElementById('ghToken').addEventListener('keydown', function(e){
    if (e.key === 'Enter'){ e.preventDefault(); ghSaveSettings(); }
  });
})();

/* ---------- التشغيل ---------- */
function wire(){
  if (!STORE_OK) toast('المتصفح ده مش بيسمح بالحفظ. افتح الملف في Chrome.');

  /* البحث */
  document.getElementById('searchInput').addEventListener('input', function(e){
    if (!state) return;
    query = e.target.value;
    document.getElementById('list').innerHTML = listHtml();
  });

  /* الأقسام */
  document.getElementById('chips').addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b) return;
    if (b.getAttribute('data-act') === 'newcat'){ newCategory(); return; }
    activeCat = b.getAttribute('data-cat');
    render();
  });

  /* الصفوف */
  var list = document.getElementById('list');
  list.addEventListener('input', onPriceInput);
  list.addEventListener('focus', function(e){
    if (e.target && e.target.matches && e.target.matches('input[data-id]')) e.target.select();
  }, true);
  list.addEventListener('blur', onPriceBlur, true);
  list.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button[data-act]') : null;
    if (!b) return;
    var act = b.getAttribute('data-act');
    if (act === 'add') openItem(null, b.getAttribute('data-cat'));
    else if (act === 'del') deleteItem(b.getAttribute('data-id'));
    else if (act === 'edit') openItem(b.getAttribute('data-id'));
  });

  /* شريط الحفظ */
  document.getElementById('saveBtn').addEventListener('click', doSave);
  document.getElementById('cancelBtn').addEventListener('click', cancelChanges);

  /* قائمة الأدوات */
  var menu = document.getElementById('toolsMenu');
  document.getElementById('toolsBtn').addEventListener('click', function(e){
    e.stopPropagation();
    menu.classList.toggle('open');
  });
  document.addEventListener('click', function(e){
    if (!menu.contains(e.target)) menu.classList.remove('open');
  });
  document.getElementById('undoSaveBtn').addEventListener('click', function(){ menu.classList.remove('open'); undoLastSave(); });
  document.getElementById('resetBtn').addEventListener('click', function(){ menu.classList.remove('open'); resetAll(); });

  /* نافذة الصنف */
  document.getElementById('mCancel').addEventListener('click', function(){
    document.getElementById('itemModal').classList.remove('open'); editId = null;
  });
  document.getElementById('mSubmit').addEventListener('click', submitModal);
  document.getElementById('mName').addEventListener('keydown', function(e){
    if (e.key === 'Enter'){ e.preventDefault(); submitModal(); }
  });
  document.getElementById('mKind').addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button') : null;
    if (!b) return;
    modalKind = b.getAttribute('data-kind');
    Array.prototype.forEach.call(this.querySelectorAll('button'), function(x){
      x.classList.toggle('on', x === b);
    });
    renderModalPrices(editId ? findItem(editId) : null);
  });

  /* تأكيد */
  document.getElementById('cOk').addEventListener('click', function(){
    var cb = confirmCb; closeConfirm();
    if (cb) cb();
  });
  document.getElementById('cCancel').addEventListener('click', closeConfirm);

  /* قفل النوافذ بالنقر بره أو Escape */
  Array.prototype.forEach.call(document.querySelectorAll('.modal-back'), function(back){
    back.addEventListener('click', function(e){
      if (e.target === back){ back.classList.remove('open'); if (back.id === 'itemModal') editId = null; }
    });
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){
      document.getElementById('itemModal').classList.remove('open');
      closeConfirm(); menu.classList.remove('open');
      editId = null;
    }
  });

  /* بانر التعديلات المعلقة */
  document.getElementById('draftRestore').addEventListener('click', function(){
    if (!draft) return;
    state = clone(draft); draft = null; hideDraft();
    render(); markDraft(); toast('رجعت التعديلات اللي كانت لسه محفظتش');
  });
  document.getElementById('draftDrop').addEventListener('click', function(){
    draft = null; lsDel(DKEY); hideDraft(); toast('اتمسحت التعديلات المعلقة');
  });

  /* تحذير قبل القفل وفيه تعديلات */
  window.addEventListener('beforeunload', function(e){
    if (isDirty()){ e.preventDefault(); e.returnValue = ''; }
  });
}

/* ---------- جلب الأسعار من الموقع ---------- */
var SAVED_AT_KEY = KEY + ':last';

function setSrc(kind, msg, retry){
  var bar = document.getElementById('srcBar');
  bar.className = 'banner ' + kind + (msg ? ' show' : '');
  document.getElementById('srcText').textContent = msg;
  document.getElementById('srcRetry').style.display = retry ? '' : 'none';
}
function fillCatSelect(){
  var sel = document.getElementById('mCat');
  sel.innerHTML = (state ? state.categories : []).map(function(c){
    return '<option value="' + c.id + '">' + esc(c.name) + '</option>';
  }).join('');
}
function applyBase(data, src){
  BASE = data;
  dataSource = src;
  ORIGINAL = stateFromData(data);
  saved = clone(ORIGINAL);
  state = clone(ORIGINAL);
  var at = lsGet(SAVED_AT_KEY);
  state.savedAt = at ? (parseInt(at, 10) || 0) : 0;
  draft = null;
  var d = lsGet(DKEY);
  if (d){
    try {
      var dd = JSON.parse(d);
      if (JSON.stringify(dd) !== JSON.stringify(saved)) draft = dd;
    } catch(e){}
  }
  fillCatSelect();
  render();
  if (draft) showDraft(); else hideDraft();
}
function loadData(){
  setSrc('loading', 'بنجيب الأسعار من الموقع…', false);
  var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = setTimeout(function(){ if (ctrl) ctrl.abort(); }, 15000);
  fetch(LIVE_URL + '?v=' + Date.now(), { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
    .then(function(r){
      if (!r.ok) throw new Error('خطأ ' + r.status);
      return r.text();
    })
    .then(function(txt){
      clearTimeout(timer);
      applyBase(parseDataText(txt), 'live');
      setSrc('ok', '', false);
    })
    .catch(function(err){
      clearTimeout(timer);
      applyBase(clone(FALLBACK_DATA), 'fallback');
      setSrc('warn', 'مش عارفين نجيب الأسعار من الموقع دلوقتي' + (err && err.message ? ' (' + err.message + ')' : '') +
        '. اللي شايفه ده نسخة قديمة محفوظة جوه الصفحة — جرّب «جرب تاني» الأول، ومتحفظش غير لما تجيبها.', true);
    });
}
function retryLoad(){
  if (state && isDirty()){
    askConfirm('جرب تجيب الأسعار تاني', 'التعديلات اللي عملتها ومحفظتهاش هتتشال، واللوحة هتاخد الأسعار من الموقع من الأول.', 'جرب تاني', loadData);
    return;
  }
  loadData();
}

/* ---------- التشغيل ---------- */
function init(){
  document.getElementById('srcRetry').addEventListener('click', retryLoad);
  document.getElementById('list').innerHTML = '<div class="empty">بنجيب الأسعار من الموقع…</div>';
  wire();
  loadData();
}

/* ---------- كلمة السر: التشغيل ---------- */
(function(){
  var gate = document.getElementById('gate');
  var form = document.getElementById('gateForm');
  var input = document.getElementById('gatePass');
  var err = document.getElementById('gateErr');
  var card = document.getElementById('gateCard');

  var logo = document.querySelector('.brand-logo');
  var glogo = document.getElementById('gateLogo');
  if (logo && glogo && logo.getAttribute('src')) glogo.src = logo.getAttribute('src');

  if (gateUnlocked()){
    gate.classList.add('gone');
    document.body.classList.remove('locked');
  } else {
    document.body.classList.add('locked');
    setTimeout(function(){ try { input.focus(); } catch(e){} }, 120);
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var v = (input.value || '').trim();
    if (v === ADMIN_PASSWORD){
      err.textContent = '';
      input.value = '';
      gateOpen();
      render();
      toast('أهلاً بيك');
    } else {
      err.textContent = 'كلمة السر غلط، جرّب تاني.';
      input.value = '';
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
      input.focus();
    }
  });

  document.getElementById('lockBtn').addEventListener('click', gateLock);
  var dlBtn = document.getElementById('downloadBtn');
  if (dlBtn) dlBtn.addEventListener('click', function(){
    document.getElementById('toolsMenu').classList.remove('open');
    try { showExport(downloadData()); } catch(e){ toast('مش عارف أعمل الملف'); }
  });
  document.getElementById('eOk').addEventListener('click', function(){
    document.getElementById('exportModal').classList.remove('open');
  });
  document.getElementById('eAgain').addEventListener('click', function(){
    try { downloadData(); toast('نزل الملف تاني'); } catch(e){ toast('مش عارف أعمل الملف'); }
  });
})();
showPublishOk=function(){try{lsDel(DKEY);draft=null;hideDraft()}catch(e){}toast('  تم التغيير بنجاح')};
var LIVE_URL = 'https://aymanmohamednagih-create.github.io/saeedy-menu/data.js';

init();
