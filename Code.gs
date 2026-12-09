/* © 2026 何万祥. All Rights Reserved. | រក្សាសិទ្ធិគ្រប់យ៉ាង
 * ការចម្លង ឬយកប្រព័ន្ធនេះទៅប្រើប្រាស់ ដោយគ្មានការអនុញ្ញាតជាលាយលក្ខណ៍អក្សរពី 何万祥 ត្រូវបានហាមឃាត់។ */
/* =====================================================================
 * ⚙️ ការកំណត់ (CONFIG) — កែតែត្រង់នេះ
 * ===================================================================== */
// បញ្ជីអ៊ីមែល Google ដែលអនុញ្ញាតឲ្យប្រើប្រព័ន្ធនេះ (ឧ. ['teacher@gmail.com', 'admin@school.edu.kh'])
// បើទុកទទេ [] = អនុញ្ញាតតែ "ម្ចាស់" និង "អ្នកកែ (Editor)" របស់ Google Sheet នេះប៉ុណ្ណោះ
var ADMIN_EMAILS = [];
// true = អនុញ្ញាតឲ្យបង្កប់ (iframe) ក្នុងគេហទំព័រផ្សេង (ឧ. Google Sites) — ទុក false ដើម្បីសុវត្ថិភាព
var ALLOW_EMBED = false;
// ការបម្រុងទុក 已排课表 មុនបង្កើត/ស្ដារ: រក្សាចំនួនកំណែចុងក្រោយ
var TIMETABLE_BACKUP_PREFIX = "已排课表_备份_";
var TIMETABLE_BACKUP_KEEP = 5;
var _lastBackupName = null;
// ការបង្កើតកាលវិភាគស្វ័យប្រវត្តិ៖ ព្យាយាមច្រើនដង ហើយជ្រើសលទ្ធផលដែលមាន conflict តិចបំផុត
var SCHED_MAX_TRIES = 30;            // ចំនួនដងអតិបរមា
// 👩‍🏫 ច្បាប់បន្ទុកគ្រូ (កែលេខទាំងនេះតាមសាលា)
var TEACHER_OVERLAP_IGNORES_SESSION = false;   // false = គ្រូជាន់ម៉ោង លុះត្រាតែ ថ្ងៃ+វេន+ម៉ោងទី ដូចគ្នា (ព្រឹក/រសៀល ដាច់ពីគ្នា → គ្រូអាចមានលើស ២៤ ម៉ោង/សប្តាហ៍) | true = ក្បួនចាស់ (ថ្ងៃ+ម៉ោងទី មិនគិតវេន ≤ ២៤)
var TEACHER_MAX_PER_DAY_HARD = false;   // false = ១០០% ឲ្យម៉ោងគ្រប់ជាមុន (លើស ៦ម៉ោង/ថ្ងៃ បានតែពេលចាំបាច់ — គ្រាន់តែព្រមាន) | true = ហាមដាច់ខាត (អាចខ្វះម៉ោង)
var TEACHER_MAX_PER_DAY = 6;        // ម៉ោងអតិបរមាក្នុង ១ ថ្ងៃ (ព្រឹក+រសៀលរួម)  — 0 = មិនកំណត់
var TEACHER_MAX_CONSECUTIVE = 4;    // ម៉ោងជាប់គ្នាអតិបរមាក្នុង ១ វេន (១ វេន = ៤ ម៉ោង ដូច្នេះ ៤ = មិនកំណត់; ដាក់ ៣ ដើម្បីបង្ខំឲ្យមានម៉ោងសម្រាក)
var TEACHER_GAP_WEIGHT = 10;        // ទម្ងន់ទណ្ឌកម្មសម្រាប់ "ម៉ោងទំនេរកណ្តាលថ្ងៃ" របស់គ្រូ (ធំ = ព្យាយាមបង្រួមខ្លាំង) — 0 = មិនគិត
// 📐 ម៉ោងទំនេររបស់ថ្នាក់៖ ព្យាយាមរុញមេរៀនមកបំពេញក្រឡាទំនេរកណ្តាលថ្ងៃ ដើម្បីឲ្យក្រឡាទំនេរនៅម៉ោងចុងថ្ងៃ (ម៉ោងទី ៤)
var COMPACT_CLASS_GAPS = true;                 // false = បិទមុខងារនេះ
var COMPACT_MAX_PERIOD_COST_INCREASE = 40;     // អនុញ្ញាតឲ្យទណ្ឌកម្មអាទិភាពម៉ោងទី (CORE/LIGHT) កើនឡើងបានអតិបរមាប៉ុន្មានពេលរុញមេរៀន (0 = មិនឲ្យកើន)
var SCHED_QUALITY_TRIES = 6;        // បន្ទាប់ពីរកឃើញលទ្ធផលគ្មាន conflict សាកល្បងបន្ថែមរហូតដល់ចំនួនដងនេះ ដើម្បីរើសលទ្ធផលដែលមានម៉ោងទំនេរតិចជាង
// 🔧 REPAIR (ដូរទីតាំងមេរៀនជាខ្សែ / ejection chain) — ដោះស្រាយម៉ោងដែល greedy ដាក់មិនបាន ដោយរើមេរៀនដែលរារាំងទៅក្រឡាផ្សេង
var REPAIR_ENABLED = true;           // false = បិទ
var REPAIR_DEPTH = 2;                // ជម្រៅខ្សែ៖ 1 = រើ ១ មេរៀន · 2 = រើមេរៀន ដែលរើមេរៀនមួយទៀត (ល្អជាង តែយឺតជាងបន្តិច)
var REPAIR_ATTEMPTS = 3;             // ចំនួនដងសាកល្បងក្នុង ១ ម៉ោង conflict (ចៃដន្យខុសគ្នា)
var REPAIR_NODE_BUDGET = 6000;       // ចំនួនការពិនិត្យក្រឡាអតិបរមាក្នុង ១ ដងសាកល្បង (ការពារកុំឲ្យយឺត)
var SHIFT_CAPACITY_WARN = true;      // ⚠️ ព្រមានគ្រូដែលម៉ោងក្នុងវេនតែមួយ > ៦ថ្ងៃ × ៤ម៉ោង = ២៤ (មិនអាចដាក់បានទេ)
var RULE_SESSION_PENALTY = 50;      // ទណ្ឌកម្មទន់ ពេលមុខវិជ្ជាត្រូវដាក់ក្រៅវេនដែលចូលចិត្ត (ក្នុង Sheet 科目规则)
var SCHED_RULES_SHEET = "科目规则";
var COMPUTER_ROOM_COUNT = 2;   // ចំនួនបន្ទប់កុំព្យូទ័រលំនាំដើម (電脑) — អាចកែតាមមុខវិជ្ជាណាមួយក្នុង Sheet 科目规则 ជួរ 室数 / 房间组
var COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY = 3;  // 🖥️ គ្រូម្នាក់បង្រៀន 电脑 បានអតិបរមា ៣ ថ្នាក់/ថ្ងៃ (៣ block × ២ម៉ោង = ៦ម៉ោង/ថ្ងៃ ស្មើ TEACHER_MAX_PER_DAY ទុកពេលសម្រាក) ទោះជា 主教 ឬ 协助។ បន្ទប់ 电脑 ២ កំណត់តែចំនួនថ្នាក់បង្រៀនព្រមគ្នា (COMPUTER_ROOM_COUNT) មិនមែនកំណត់ម៉ោងរបស់គ្រូម្នាក់ទេ។ (0 = មិនកំណត់)
var COMPUTER_MAX_CONSECUTIVE = 4;            // 🖥️ ម៉ោងជាប់គ្នាអតិបរមារបស់គ្រូ 电脑 ក្នុង ១ វេន (លើកលែងពី TEACHER_MAX_CONSECUTIVE)
// 📚 ចំនួនប្រអប់មុខវិជ្ជាអតិបរមាក្នុងគ្រូម្នាក់ (ត្រូវដូចគ្នានឹង SLOT_COUNT ក្នុង Index.html)
//   ទម្រង់ Sheet 课程安排៖ A-D = 序号/姓名/班主任/周会, បន្ទាប់មកមុខវិជ្ជា ១..N ម្នាក់ ៣ជួរ (科目/班级/节数), ជួរចុងក្រោយ = 合计
//   N=15 => មុខវិជ្ជា E..AW, 合计 = ជួរ AX
var SCHED_SLOT_COUNT = 15;
// 🕒 វេនតាមលេខចុងឈ្មោះថ្នាក់៖ ថ្នាក់លេខសេស (1,3,5 = 单班) រៀនវេនមួយ ហើយថ្នាក់លេខគូ (2,4,6 = 双班) រៀនវេនមួយទៀត។ ម្នាក់ៗរៀនតែ ១ វេន។
//    ប្តូរ 'AM'/'PM' ត្រង់នេះបើសាលាដាក់ផ្ទុយគ្នា។ ឈ្មោះថ្នាក់មិនមានលេខខាងចុង = ប្រើវិធីចាស់ (ម៉ោង > 24 = ពេញមួយថ្ងៃ)។
var SCHED_ODD_CLASS_SESSION = 'AM';
var SCHED_EVEN_CLASS_SESSION = 'PM';
/** ត្រឡប់ index (ចាប់ពី 0) នៃជួរ 科目 របស់ប្រអប់ទី k */
function slotCol_(k) { return 4 + (k - 1) * 3; }
/** index (ចាប់ពី 0) នៃជួរ 合计 */
function totalCol_() { return 4 + SCHED_SLOT_COUNT * 3; }
/** ពិនិត្យថា Sheet 课程安排 មានទម្រង់ ១៥ មុខវិជ្ជាត្រឹមត្រូវ (合计 នៅជួរ AX) */
function scheduleLayoutOk_(sheet) {
  try {
    if (sheet.getLastColumn() <= totalCol_()) return false;
    return String(sheet.getRange(2, totalCol_() + 1).getValue()).indexOf('合计') !== -1;
  } catch (e) { return false; }
}
/* =====================================================================
 * 🧮 合计 (ម៉ោងសរុបរបស់គ្រូ) = ស្វ័យប្រវត្តិក្នុង Google Sheet តាមរូបមន្ត
 *    =SUM(周会, 节数1, 节数2, ... 节数15)  (ជួរ D + G,J,M,P,S,V,Y,AB,AE,AH,AK,AN,AQ,AT,AW)
 *    - កែលេខណាមួយក្នុង Sheet → 合计 ប្តូរភ្លាមៗ (មិនចាំបាច់ចុចរក្សាទុកក្នុង webapp)
 *    - ជួរថ្មី/ជួរចាស់ដែលគ្មានរូបមន្ត ត្រូវបានបំពេញឲ្យស្វ័យប្រវត្តិ (ដោយ onEdit និងពេលបើកតារាងក្នុង webapp)
 *    - ចង់បំពេញរូបមន្តឲ្យគ្រប់ជួរភ្លាម៖ Apps Script > ជ្រើស installTotalFormulas > Run
 * ===================================================================== */
function colLetter_(n) {   // n ចាប់ពី 1 (1=A)
  var s = '';
  while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}
function totalFormula_(rowNum) {
  var cells = ['D' + rowNum];
  for (var k = 1; k <= SCHED_SLOT_COUNT; k++) cells.push(colLetter_(slotCol_(k) + 3) + rowNum);   // ជួរ 节数 របស់ប្រអប់ k
  return '=SUM(' + cells.join(',') + ')';
}
function needsTotalFormula_(f) { return !f || String(f).indexOf('=SUM(') !== 0; }
/** បំពេញរូបមន្ត 合计 ឲ្យគ្រប់ជួរគ្រូដែលមិនទាន់មាន។ ត្រឡប់ចំនួនជួរដែលបានកែ */
function ensureTotalFormulas_(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 3 || !scheduleLayoutOk_(sheet)) return 0;
  var tc = totalCol_() + 1, n = lastRow - 2, changed = 0;
  var names = sheet.getRange(3, 2, n, 1).getValues();
  var fr = sheet.getRange(3, tc, n, 1).getFormulas();
  for (var i = 0; i < n; i++) {
    if (String(names[i][0]).trim() === '') continue;
    if (needsTotalFormula_(fr[i][0])) { sheet.getRange(i + 3, tc).setFormula(totalFormula_(i + 3)); changed++; }
  }
  return changed;
}
/** 🔧 រត់ម្តងដើម្បីដាក់រូបមន្ត 合计 ឲ្យគ្រប់ជួរក្នុង Sheet 课程安排 */
function installTotalFormulas() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('课程安排');
  var msg;
  if (!sheet) msg = 'រកមិនឃើញ Sheet 课程安排';
  else if (!scheduleLayoutOk_(sheet)) msg = LAYOUT_ERROR_MSG;
  else { var n = ensureTotalFormulas_(sheet); SpreadsheetApp.flush(); msg = 'បានដាក់រូបមន្ត 合计 ស្វ័យប្រវត្តិ ' + n + ' ជួរ។'; }
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
  return msg;
}
/** Simple trigger៖ ពេលកែ/បិទភ្ជាប់ក្នុង Sheet 课程安排 ជួរដែលមានឈ្មោះគ្រូ ត្រូវមានរូបមន្ត 合计 ជានិច្ច */
function onEdit(e) {
  try {
    if (!e || !e.range) return;
    var sh = e.range.getSheet();
    if (sh.getName() !== '课程安排') return;
    var r1 = e.range.getRow(), r2 = Math.min(r1 + e.range.getNumRows() - 1, r1 + 300);
    if (r2 < 3 || !scheduleLayoutOk_(sh)) return;
    var tc = totalCol_() + 1;
    for (var r = Math.max(3, r1); r <= r2; r++) {
      if (String(sh.getRange(r, 2).getValue()).trim() === '') continue;
      var cell = sh.getRange(r, tc);
      if (needsTotalFormula_(cell.getFormula())) cell.setFormula(totalFormula_(r));
    }
  } catch (err) { /* មិនបំបាក់ការកែក្នុង Sheet */ }
}
var LAYOUT_ERROR_MSG = 'ទម្រង់ Sheet 课程安排 មិនទាន់ត្រូវនឹង ' + SCHED_SLOT_COUNT + ' មុខវិជ្ជា។ សូមពិនិត្យ Sheet៖ មុខវិជ្ជាម្នាក់ ៣ជួរ (科目/班级/节数) ×' + SCHED_SLOT_COUNT + ' ហើយ 合计 ត្រូវនៅជួរចុងក្រោយ (ជួរ ' + colLetter_(4 + SCHED_SLOT_COUNT * 3 + 1) + ' ជួរទី ២)។';
var COMPUTER_ASSISTANT_SHARES_BLOCK = true;  // true = គ្រូ 协助 (电脑) ចូលបង្រៀនក្នុង block ដូចគ្នានឹង 主教 របស់ថ្នាក់តែមួយ (មិនស៊ីម៉ោងថ្នាក់បន្ថែម)
// ⏰ អាទិភាពម៉ោងទីតាមមុខវិជ្ជា (ទណ្ឌកម្មទន់៖ ធំ = កាន់តែចៀសវាង; 0 = ល្អបំផុត)
//   មុខវិជ្ជាសំខាន់ (数学/科学...) ចូលចិត្តម៉ោងទី ១-២ ជៀសម៉ោងទី ៣ ហើយម៉ោងទី ៤ គឺជម្រើសចុងក្រោយបំផុត
//   មុខវិជ្ជាមិនសូវសំខាន់ (音乐/美术...) ចូលចិត្តម៉ោងទី ៤
//   មុខវិជ្ជាដែលមិនមានក្នុងបញ្ជីនេះ = គ្មានចំណូលចិត្តពិសេស។ កែលេខបានតាមចិត្ត។
var CORE_PERIOD_COST = { 1: 0, 2: 0, 3: 40, 4: 150 };
var LIGHT_PERIOD_COST = { 1: 150, 2: 100, 3: 40, 4: 0 };
var SUBJECT_PERIOD_PREF = {
  '数学': CORE_PERIOD_COST, '科学': CORE_PERIOD_COST,
  '音乐': LIGHT_PERIOD_COST, '美术': LIGHT_PERIOD_COST
};
var PERIOD_PREF_SKIP_NEWDAY = 100;   // ម៉ោងទីដែលទណ្ឌកម្ម ≥ លេខនេះ មិនត្រូវបានប្រើដើម្បីតែ "ចែកថ្ងៃថ្មី" ទេ (ជៀសវាងទៅម៉ោងទី ៤ ដោយគ្រាន់តែចង់ថ្ងៃថ្មី)
function periodCost_(subj, p) {
  var m = SUBJECT_PERIOD_PREF[subjectBase_(subj)];
  return (m && m[p] !== undefined) ? m[p] : 0;
}
/* =====================================================================
 * 🎨⚽ 中学部៖ 美术 + 体育 — ម៉ោងទី ៤ ដាច់ខាត + រៀនផ្លាស់ប្ដូរសប្ដាហ៍គ្នា (隔周)
 *   - ថ្នាក់ដែលជា 中学部 (ឈ្មោះថ្នាក់ចាប់ផ្ដើមដោយអក្សរក្នុង MIDDLE_SCHOOL_PREFIXES ឧ. 中一上4)
 *   - 美术 និង 体育 ត្រូវដាក់ក្នុង "ម៉ោងទី ៤" ប៉ុណ្ណោះ (មិនដាក់ម៉ោងទី ១-៣ ជាដាច់ខាត)
 *   - ១ ម៉ោង 美术 + ១ ម៉ោង 体育 របស់ថ្នាក់តែមួយ = ចែករំលែក ១ កន្លែង (ថ្ងៃ+ម៉ោងទី ៤) ដូចគ្នា
 *     សប្ដាហ៍នេះរៀន 美术 សប្ដាហ៍ក្រោយរៀន 体育 (ប្ដូរវេនគ្នា)
 *   - បើចំនួនម៉ោងមិនស្មើគ្នា (ឧ. 美术 ១ / 体育 ២) ម៉ោងលើសដាក់ម៉ោងទី ៤ ដាច់ដោយឡែក
 * ===================================================================== */
var ALT_WEEK_ENABLED = true;                       // false = បិទក្បួននេះទាំងស្រុង
var MIDDLE_SCHOOL_CLASS_PREFIXES = ['中'];          // ឈ្មោះថ្នាក់ 中学部 ចាប់ផ្ដើមដោយអក្សរទាំងនេះ (អាចបន្ថែម ឧ. ['中','初','高'])
var MIDDLE_SCHOOL_EXTRA_CLASSES = [];              // បន្ថែមឈ្មោះថ្នាក់ជាក់លាក់ ឧ. ['七年级1','八年级2']
var ALT_WEEK_SUBJECTS = ['美术', '体育'];           // [មុខវិជ្ជាទី ១, មុខវិជ្ជាទី ២] ដែលរៀនប្ដូរសប្ដាហ៍គ្នា
var ALT_WEEK_PERIOD = 4;                           // ម៉ោងទីដែលត្រូវដាក់ដាច់ខាត
var ALT_WEEK_LABEL = '隔周';                        // ពាក្យបង្ហាញក្នុងតារាង (រៀនសប្ដាហ៍ទុកសប្ដាហ៍)

function isMiddleSchoolClass_(className) {
  var c = (className || '').toString().trim();
  if (!c) return false;
  if (MIDDLE_SCHOOL_EXTRA_CLASSES.indexOf(c) !== -1) return true;
  for (var i = 0; i < MIDDLE_SCHOOL_CLASS_PREFIXES.length; i++) {
    if (c.indexOf(MIDDLE_SCHOOL_CLASS_PREFIXES[i]) === 0) return true;
  }
  return false;
}
/** 0 = 美术 (មុខវិជ្ជាទី ១), 1 = 体育 (មុខវិជ្ជាទី ២), -1 = មិនមែន */
function altSubjectIndex_(subj) {
  if (!subj) return -1;
  var base = subjectBase_(subj);
  if (base.indexOf('协助') !== -1) return -1;
  return ALT_WEEK_SUBJECTS.indexOf(base);
}

/**
 * ម៉ោងទសភាគ (0.5) អនុញ្ញាតតែ ២ ករណីប៉ុណ្ណោះ៖
 *  (១) 电脑 (协助) — ថ្នាក់ខ្មែរមាន 电脑 ១ម៉ោង/សប្តាហ៍ → 协助 = 0.5
 *  (២) 美术 / 体育 ក្នុង 中学部 — រៀនប្តូរសប្តាហ៍គ្នា (隔周) ម្នាក់ 0.5
 * ក្រៅពីនេះ ម៉ោងត្រូវជាចំនួនគត់
 */
function halfHourAllowed_(subj, cls) {
  var s = (subj || '').toString();
  if (s.indexOf('电脑') !== -1 && s.indexOf('协助') !== -1) return true;
  var base = subjectBase_(s);
  if ((base === '美术' || base === '体育') && isMiddleSchoolClass_(cls)) return true;
  return false;
}

/** តើ ២ មុខវិជ្ជានេះជាគូ 美术/体育 (ខុសគ្នា) ឬទេ */
function isAltPairSubjects_(s1, s2) {
  var a = altSubjectIndex_(s1), b = altSubjectIndex_(s2);
  return a !== -1 && b !== -1 && a !== b;
}
/** បញ្ចូលជួរទី ២ (x) ទៅក្នុងជួរទី ១ (m) ដែលនៅក្នុងក្រឡាតែមួយ (ថ្នាក់ដូចគ្នា ថ្ងៃ/វេន/ម៉ោងទី ដូចគ្នា) */
function mergeSameSlotRows_(m, x) {
  if (isAltPairSubjects_(m.subject, x.subject)) {
    var first = altSubjectIndex_(m.subject) === 0 ? m : x;
    var second = (first === m) ? x : m;
    var t1 = first.teacherName.toString(), t2 = second.teacherName.toString();
    m.teacherName = (t1 === t2) ? t1 : (t1 + ' / ' + t2);
    m.subject = ALT_WEEK_SUBJECTS[0] + '/' + ALT_WEEK_SUBJECTS[1] + ' (' + ALT_WEEK_LABEL + ')';
    return;
  }
  if (m.teacherName.toString() !== x.teacherName.toString()) m.teacherName = m.teacherName + ' + ' + x.teacherName;
  if (m.subject !== x.subject && m.subject.toString().indexOf('电脑') !== -1 && x.subject.toString().indexOf('电脑') !== -1) m.subject = '电脑';
}
/** សំណុំក្រឡា \"ថ្នាក់|ថ្ងៃ|វេន|ម៉ោងទី\" ដែលមាន 美术 + 体育 ជាគូ (ពី data 已排课表 ទាំងមូល) */
function altSlotSet_(data) {
  var seen = {}, out = {};
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r || !r[3]) continue;
    var idx = altSubjectIndex_(r[2]);
    if (idx === -1) continue;
    var k = r[3].toString() + '|' + Number(r[4]) + '|' + r[5] + '|' + Number(r[6]);
    if (seen[k] === undefined) seen[k] = idx;
    else if (seen[k] !== idx) out[k] = true;
  }
  return out;
}
/** បន្ថែម (隔周) ក្រោយឈ្មោះមុខវិជ្ជា នៅក្នុងកាលវិភាគរបស់គ្រូ (សម្រាប់បង្ហាញតែប៉ុណ្ណោះ) */
function labelAltSubject_(subject, className, day, session, period, altSet) {
  if (altSet && altSet[className.toString() + '|' + Number(day) + '|' + session + '|' + Number(period)]) {
    return subject + ' (' + ALT_WEEK_LABEL + ')';
  }
  return subject;
}

var SCHED_TIME_BUDGET_MS = 90000;    // ពេលអតិបរមាសរុប (90 វិនាទី) — Apps Script មានដែនកំណត់ ~6 នាទី
var TIMETABLE_HEADER = ["姓名(教师)", "ID", "科目", "班级", "ថ្ងៃ(0-5)", "វេន(AM/PM)", "Period(1-4)", "🔒ចាក់សោ"];

/* =====================================================================
 * 🔒 ការការពារការចូលប្រើ (Access Control)
 * ===================================================================== */
function getCurrentEmail_() {
  // 🔐 ពេលចូលតាម Login (Auth.gs) ប្រើ username ជាអត្តសញ្ញាណ (សម្រាប់កត់ត្រា Audit Log)
  if (typeof __SESSION_USER_ !== 'undefined' && __SESSION_USER_ && __SESSION_USER_.username) return String(__SESSION_USER_.username).toLowerCase();
  var e = '';
  try { e = Session.getActiveUser().getEmail() || ''; } catch (err) { e = ''; }
  return e.toString().trim().toLowerCase();
}

function getAllowedEmails_() {
  var list = ADMIN_EMAILS.map(function (x) { return x.toString().trim().toLowerCase(); });
  if (list.length === 0) {
    try {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var owner = ss.getOwner();
      if (owner) list.push(owner.getEmail().toLowerCase());
      ss.getEditors().forEach(function (u) { list.push(u.getEmail().toLowerCase()); });
    } catch (err) { /* ទុកបញ្ជីទទេ => បដិសេធទាំងអស់ */ }
  }
  return list;
}

/** ត្រឡប់ { ok, email } — ចងចាំលទ្ធផលវិជ្ជមាន ៥ នាទី ដើម្បីកុំអោយយឺត */
function checkAccess_() {
  // 🔐 ពេលហៅតាម apiCall (បានផ្ទៀងផ្ទាត់ Login រួច) => អនុញ្ញាត
  if (typeof __SESSION_USER_ !== 'undefined' && __SESSION_USER_ && __SESSION_USER_.username) return { ok: true, email: String(__SESSION_USER_.username).toLowerCase() };
  var email = getCurrentEmail_();
  if (!email) return { ok: false, email: '' };
  var cache = CacheService.getScriptCache();
  var key = 'acc_' + email;
  if (cache.get(key) === '1') return { ok: true, email: email };
  var ok = getAllowedEmails_().indexOf(email) !== -1;
  if (ok) cache.put(key, '1', 300);
  return { ok: ok, email: email };
}

/** ហៅនៅដើមរាល់អនុគមន៍ដែល Client អាចហៅបាន — បោះកំហុសបើគ្មានសិទ្ធិ */
function requireAccess_() {
  var a = checkAccess_();
  if (!a.ok) throw new Error('គ្មានសិទ្ធិចូលប្រើ (' + (a.email || 'មិនស្គាល់អ៊ីមែល') + ')');
  return a;
}

/** ព័ត៌មានអ្នកប្រើបច្ចុប្បន្ន សម្រាប់បង្ហាញក្នុង Sidebar */
function getCurrentUserInfo() {
  var a = requireAccess_();
  if (typeof __SESSION_USER_ !== 'undefined' && __SESSION_USER_) return { email: a.email, name: __SESSION_USER_.name || a.email, role: __SESSION_USER_.role };
  return { email: a.email, name: a.email.split('@')[0] };
}

function buildAccessDeniedPage_(email) {
  var safe = (email || '').replace(/[&<>"']/g, '');
  var html = '<div style="font-family:sans-serif;max-width:520px;margin:12vh auto;padding:28px;border:1px solid #fecaca;background:#fef2f2;border-radius:12px;color:#7f1d1d;">'
    + '<h2 style="margin-top:0;">🔒 គ្មានសិទ្ធិចូលប្រើ</h2>'
    + (safe ? '<p>គណនី <b>' + safe + '</b> មិនត្រូវបានអនុញ្ញាតទេ។ សូមទាក់ទងអ្នកគ្រប់គ្រងប្រព័ន្ធ។</p>'
             : '<p>មិនអាចស្គាល់អ៊ីមែលរបស់អ្នកទេ។ សូមចូលគណនី Google របស់សាលា ហើយបើកតំណនេះម្តងទៀត។</p>')
    + '</div>';
  return HtmlService.createHtmlOutput(html).setTitle('គ្មានសិទ្ធិចូលប្រើ');
}

/**
 * ចំណុចចូល (Entry Point) សម្រាប់ Web App
 * *** សំខាន់៖ ឈ្មោះ 'Index' ត្រូវតែដូចនឹងឈ្មោះឯកសារ HTML ពិតប្រាកដក្នុងគម្រោង Apps Script (មិនរាប់ .html) ***
 */
function doGet(e) {
  // 👩‍🏫 តំណមើលសម្រាប់គ្រូ (read-only)៖ ?v=t&n=ឈ្មោះគ្រូ&k=តូខឹន — មើលបានតែតារាងរបស់គ្រូនោះ មិនត្រូវការសិទ្ធិ admin
  if (e && e.parameter && e.parameter.v === 't') return serveTeacherView_(e.parameter.n, e.parameter.k);
  // 🔐 AUTH_ENABLED = true => ទំព័រ Login នៅក្នុង Index.html ការពារទិន្នន័យ (រាល់ការហៅ Server ត្រូវការ token)
  //    AUTH_ENABLED = false => ប្រើការពិនិត្យអ៊ីមែល Google ដូចដើម
  if (!AUTH_ENABLED) {
    var access;
    try { access = checkAccess_(); } catch (err) { access = { ok: false, email: '' }; }
    if (!access.ok) return buildAccessDeniedPage_(access.email);
  }

  var out = HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('DH 排课系统')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  // 🖼️ Favicon (logo លើ tab) — កំណត់ URL នៅ WEB_FAVICON_URL_ ខាងចុងឯកសារ
  try { if (WEB_FAVICON_URL_ && WEB_FAVICON_URL_.indexOf('USERNAME') === -1) out.setFaviconUrl(WEB_FAVICON_URL_); } catch (e) {}
  if (ALLOW_EMBED) out.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  return out;
}

/**
 * ទាញយកទិន្នន័យទាំងអស់ពី Sheet "课程安排" និង "各组教学科目" 
 * សម្រាប់ប្រើប្រាស់ក្នុងប្រព័ន្ធ 排课管理系统
 */
function getSchedulerMasterData() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // ទាញយកទិន្នន័យពី Sheet 课程安排
  var sheetSchedule = ss.getSheetByName("课程安排");
  var schedules = sheetSchedule ? sheetSchedule.getDataRange().getValues() : [];
  
  // ទាញយកទិន្នន័យពី Sheet 各组教学科目 (សម្រាប់ពិនិត្យមុខវិជ្ជាតាមកម្រិតថ្នាក់ 部组)
  var sheetGroupSubj = ss.getSheetByName("各组教学科目");
  var groupSubjects = sheetGroupSubj ? sheetGroupSubj.getDataRange().getValues() : [];
  
  return {
    schedules: schedules,
    groupSubjects: groupSubjects
  };
}

/* =====================================================================
 * 📝 ប្រវត្តិការកែប្រែ (Audit Log viewer) + ត្រឡប់ (Undo) + ប្រៀបធៀបជាមួយកំណែបម្រុងទុក
 *   - getAuditLog(p)          : បញ្ជីប្រតិបត្តិការថ្មីៗ (ស្វែងរក/ត្រង) សម្រាប់បង្ហាញក្នុងកម្មវិធី
 *   - undoLogEntry(row)       : ត្រឡប់ការអូស-ដាក់រើមេរៀន (ដំណើរការបានតែពេលមេរៀននៅកន្លែងដែលបានរើទៅ)
 *   - diffTimetableBackup(n)  : ប្រៀបធៀប 已排课表 ឥឡូវ ជាមួយកំណែបម្រុងទុក → រើ / បន្ថែម / លុប
 * ===================================================================== */
function getAuditLog(p) {
  requireAccess_();
  p = p || {};
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(AUDIT_LOG_SHEET);
  if (!sh || sh.getLastRow() <= 1) return { entries: [], total: 0, actions: [] };
  var data = sh.getRange(2, 1, sh.getLastRow() - 1, Math.max(6, sh.getLastColumn())).getValues();
  var q = (p.q || '').toString().trim().toLowerCase(), act = (p.action || '').toString();
  var limit = Math.min(Math.max(Number(p.limit) || 200, 20), 1000);
  var actions = {}, out = [];
  for (var i = data.length - 1; i >= 0; i--) {         // ថ្មីបំផុតមុន
    var r = data[i];
    var action = (r[2] || '').toString();
    if (action) actions[action] = true;
    if (act && action !== act) continue;
    var hay = (r[0] + ' ' + r[1] + ' ' + action + ' ' + r[3]).toLowerCase();
    if (q && hay.indexOf(q) === -1) continue;
    if (out.length >= limit) continue;
    var undoable = false;
    try { var u = r[4] ? JSON.parse(r[4]) : null; undoable = !!(u && u.type === 'move') && !r[5]; } catch (e) {}
    out.push({ row: i + 2, time: r[0] instanceof Date ? Utilities.formatDate(r[0], Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss') : String(r[0]), email: r[1], action: action, detail: (r[3] || '').toString(), undoable: undoable, status: (r[5] || '').toString() });
  }
  return { entries: out, total: data.length, actions: Object.keys(actions).sort() };
}

function undoLogEntry(row) {
  requireAccess_();
  row = Number(row);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(AUDIT_LOG_SHEET);
  if (!sh || !(row >= 2 && row <= sh.getLastRow())) return { success: false, message: 'រកមិនឃើញកំណត់ហេតុនេះទេ។' };
  var r = sh.getRange(row, 1, 1, Math.max(6, sh.getLastColumn())).getValues()[0];
  if (r[5]) return { success: false, message: 'ប្រតិបត្តិការនេះត្រូវបានត្រឡប់រួចហើយ។' };
  var u = null;
  try { u = r[4] ? JSON.parse(r[4]) : null; } catch (e) { u = null; }
  if (!u || u.type !== 'move') return { success: false, message: 'ប្រតិបត្តិការនេះមិនអាចត្រឡប់បានទេ។' };
  var res = moveLesson_impl_({ className: u.className, day: u.day, period: u.period, toDay: u.toDay, toPeriod: u.toPeriod, force: true });
  if (!res || !res.success) return { success: false, message: 'មិនអាចត្រឡប់បានទេ៖ ' + ((res && res.message) || '') + ' (មេរៀនអាចត្រូវបានរើ/លុបទៀតរួចហើយ)' };
  var when = Utilities.formatDate(new Date(), SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone(), 'yyyy-MM-dd HH:mm:ss');
  sh.getRange(row, 6).setValue('↩️ បានត្រឡប់ ' + when);
  logAction_('ត្រឡប់ការរើមេរៀន', (res.detail || '') + ' (ពីកំណត់ហេតុជួរ ' + row + ')', res);
  return { success: true, message: '↩️ បានត្រឡប់មេរៀនទៅកន្លែងដើមវិញ។' };
}

function diffTimetableBackup(backupName) {
  requireAccess_();
  var r = computeTimetableDiff_(backupName);
  if (r && r.all) { r.lines = r.all.slice(0, 400); delete r.all; }
  return r;
}
function computeTimetableDiff_(backupName) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!backupName || String(backupName).indexOf(TIMETABLE_BACKUP_PREFIX) !== 0) return { success: false, message: 'ឈ្មោះកំណែបម្រុងទុកមិនត្រឹមត្រូវ។' };
  var bak = ss.getSheetByName(backupName), cur = ss.getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!bak || !cur) return { success: false, message: 'រកមិនឃើញ Sheet សម្រាប់ប្រៀបធៀបទេ។' };
  function load(sh) {
    var map = {}, n = 0;
    if (sh.getLastRow() <= 1) return { map: map, n: 0 };
    sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues().forEach(function (r) {
      if (!r[0] || !r[3]) return;
      var key = r[3].toString().trim() + '|' + Number(r[4]) + '|' + Number(r[6]);
      (map[key] = map[key] || []).push({ sig: r[2] + '|' + r[0] + '|' + r[3].toString().trim(), subj: r[2], teacher: r[0], cls: r[3].toString().trim(), d: Number(r[4]), p: Number(r[6]) });
      n++;
    });
    return { map: map, n: n };
  }
  var A = load(bak), B = load(cur);          // A = កំណែបម្រុងទុក (ចាស់) · B = បច្ចុប្បន្ន
  var removed = [], added = [];
  var keys = {}; Object.keys(A.map).concat(Object.keys(B.map)).forEach(function (k) { keys[k] = true; });
  Object.keys(keys).forEach(function (k) {
    var a = (A.map[k] || []).slice(), b = (B.map[k] || []).slice();
    a.forEach(function (x) { var idx = -1; for (var i = 0; i < b.length; i++) if (b[i].sig === x.sig) { idx = i; break; } if (idx >= 0) b.splice(idx, 1); else removed.push(x); });
    var a2 = (A.map[k] || []).slice();
    b.forEach(function (y) { var idx = -1; for (var i = 0; i < a2.length; i++) if (a2[i].sig === y.sig) { idx = i; break; } if (idx >= 0) a2.splice(idx, 1); else added.push(y); });
  });
  var lines = [], moved = 0;
  function pos(x) { return SCHED_DAYS[x.d] + ' ម៉ោងទី ' + x.p; }
  var addedLeft = added.slice();
  removed.slice().forEach(function (x) {
    var idx = -1;
    for (var i = 0; i < addedLeft.length; i++) if (addedLeft[i].sig === x.sig) { idx = i; break; }
    if (idx >= 0) { var y = addedLeft.splice(idx, 1)[0]; moved++; lines.push({ type: 'move', teacher: x.teacher, text: x.subj + ' (' + x.teacher + ') ថ្នាក់ ' + x.cls + ' : ' + pos(x) + ' → ' + pos(y) }); x._m = true; }
  });
  var removedOnly = removed.filter(function (x) { return !x._m; });
  removedOnly.forEach(function (x) { lines.push({ type: 'remove', teacher: x.teacher, text: 'លុប ' + x.subj + ' (' + x.teacher + ') ថ្នាក់ ' + x.cls + ' · ' + pos(x) }); });
  addedLeft.forEach(function (y) { lines.push({ type: 'add', teacher: y.teacher, text: 'បន្ថែម ' + y.subj + ' (' + y.teacher + ') ថ្នាក់ ' + y.cls + ' · ' + pos(y) }); });
  return { success: true, oldCount: A.n, newCount: B.n, moved: moved, removed: removedOnly.length, added: addedLeft.length, total: lines.length, all: lines };
}

/* =====================================================================
 * 📣 ជូនដំណឹងគ្រូ (Email / Telegram)
 *   - Sheet "教师联系方式" (姓名 | Email | Telegram Chat ID) — ប៊ូតុង "📇 ទំនាក់ទំនងគ្រូ" បង្កើត/បំពេញឈ្មោះគ្រូឲ្យស្វ័យប្រវត្តិ ហើយអ្នកបំពេញ Email/Chat ID
 *   - notifySubstitutes(p)       : ជូនដំណឹងគ្រូជំនួស (ពី 代课记录) ថា ថ្ងៃណា ម៉ោងណា ថ្នាក់ណា ត្រូវជំនួសអ្នកណា
 *   - notifyTimetableChanges(p)  : ជូនដំណឹងគ្រូដែលម៉ោងបានផ្លាស់ប្តូរ (ប្រៀបធៀបកំណែបម្រុងទុក ↔ បច្ចុប្បន្ន) ជាមួយតំណមើលតារាងរបស់គ្រូ
 *   p.dryRun = true → គ្រាន់តែបង្ហាញថានឹងផ្ញើទៅអ្នកណា (មិនផ្ញើ)
 *   Telegram (ជម្រើស)៖ ដាក់ Bot Token ក្នុង Project Settings → Script Properties ឈ្មោះ TELEGRAM_BOT_TOKEN (គ្រូត្រូវ /start Bot ជាមុន)
 *   ⚠ ត្រូវអនុញ្ញាតសិទ្ធិថ្មី (ផ្ញើអ៊ីមែល/UrlFetch) ម្តង ពេល Deploy កំណែថ្មី
 * ===================================================================== */
var CONTACT_SHEET = "教师联系方式";
var CONTACT_HEADER = ["姓名(教师)", "Email", "Telegram Chat ID"];
var NOTICE_FROM_NAME = "សាលារៀន · 任课表";

function prepareTeacherContacts() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(CONTACT_SHEET);
  if (!sh) {
    sh = ss.insertSheet(CONTACT_SHEET);
    sh.getRange(1, 1, 1, CONTACT_HEADER.length).setValues([CONTACT_HEADER]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 200); sh.setColumnWidth(2, 260); sh.setColumnWidth(3, 180);
  }
  var have = {};
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().forEach(function (r) { if (r[0]) have[r[0].toString().trim()] = true; });
  var add = [];
  getFullTeacherList().forEach(function (t) {
    var n = (t.name || '').toString().trim();
    if (n && !have[n]) { have[n] = true; add.push([n, '', '']); }
  });
  if (add.length) sh.getRange(sh.getLastRow() + 1, 1, add.length, 3).setValues(add);
  var c = readContacts_(), filled = 0;
  Object.keys(c).forEach(function (k) { if (c[k].email || c[k].chat) filled++; });
  return { success: true, url: ss.getUrl() + '#gid=' + sh.getSheetId(), added: add.length, total: Object.keys(c).length, filled: filled,
           telegram: !!PropertiesService.getScriptProperties().getProperty('TELEGRAM_BOT_TOKEN') };
}

function readContacts_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONTACT_SHEET);
  var map = {};
  if (!sh || sh.getLastRow() <= 1) return map;
  sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().forEach(function (r) {
    var n = (r[0] || '').toString().trim();
    if (!n) return;
    var email = (r[1] || '').toString().trim(), chat = (r[2] || '').toString().trim();
    map[n] = { email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? email : '', chat: chat };
  });
  return map;
}

function timeText_(session, period) {
  var T = { AM: [['7:20', '8:00'], ['8:10', '8:50'], ['9:00', '9:40'], ['9:45', '10:25']], PM: [['1:20', '2:00'], ['2:10', '2:50'], ['3:00', '3:40'], ['3:45', '4:25']] };
  var t = (T[session] || T.AM)[period - 1] || ['', ''];
  return t[0] + '-' + t[1];
}

/** ផ្ញើទៅគ្រូម្នាក់ (email និង/ឬ Telegram) → ត្រឡប់ channel ដែលបានផ្ញើ */
function sendNotice_(contact, subject, body) {
  var sent = [];
  if (contact && contact.email) {
    try { MailApp.sendEmail({ to: contact.email, subject: subject, body: body, name: NOTICE_FROM_NAME }); sent.push('email'); } catch (e) {}
  }
  var tok = PropertiesService.getScriptProperties().getProperty('TELEGRAM_BOT_TOKEN');
  if (tok && contact && contact.chat) {
    try {
      var resp = UrlFetchApp.fetch('https://api.telegram.org/bot' + tok + '/sendMessage', { method: 'post', payload: { chat_id: contact.chat, text: subject + '\n\n' + body }, muteHttpExceptions: true });
      if (resp.getResponseCode() === 200) sent.push('telegram');
    } catch (e) {}
  }
  return sent;
}

function noticeSummary_(plan, subject, dryRun) {
  var contacts = readContacts_();
  var out = [], quota = 1e9;
  try { quota = MailApp.getRemainingDailyQuota(); } catch (e) {}
  var hasTg = !!PropertiesService.getScriptProperties().getProperty('TELEGRAM_BOT_TOKEN');
  var willSend = 0, noContact = [], sentOk = 0, failed = [];
  plan.forEach(function (it) {
    var c = contacts[it.name] || {};
    var chans = (c.email ? 1 : 0) + ((hasTg && c.chat) ? 1 : 0);
    if (!chans) { noContact.push(it.name); return; }
    willSend++;
    if (dryRun) { out.push({ name: it.name, count: it.count, email: !!c.email, telegram: !!(hasTg && c.chat) }); return; }
    if (c.email && quota <= 0) { failed.push(it.name + ' (អស់កូតាអ៊ីមែលថ្ងៃនេះ)'); return; }
    var sent = sendNotice_(c, subject(it), it.body);
    if (sent.indexOf('email') !== -1) quota--;
    if (sent.length) sentOk++; else failed.push(it.name);
  });
  return { success: true, dryRun: !!dryRun, willSend: willSend, sentOk: sentOk, recipients: out, noContact: noContact, failed: failed, quotaLeft: quota > 1e8 ? null : quota };
}

function notifySubstitutes(p) {
  requireAccess_();
  var date = ((p && p.date) || '').toString().trim(), absent = ((p && p.teacherName) || '').toString().trim();
  if (!date || !absent) return { success: false, message: 'សូមជ្រើសថ្ងៃ និងគ្រូអវត្តមានជាមុន។' };
  var nSess = subNormSession_(p && p.session);
  var recs = readSubRecords_().filter(function (r) { return r.date === date && r.absent === absent && (!nSess || r.session === nSess); });
  if (!recs.length) return { success: false, message: 'មិនទាន់មានកំណត់ត្រាជំនួសសម្រាប់ថ្ងៃនេះទេ — សូមចុច "រក្សាទុក" ជាមុន។' };
  var dayIdx = dateToDayIndex_(date), dayLabel = dayIdx !== null && dayIdx <= 5 ? SCHED_DAYS[dayIdx] : '';
  var by = {};
  recs.sort(function (a, b) { return (a.session === b.session ? 0 : (a.session === 'AM' ? -1 : 1)) || a.period - b.period; });
  recs.forEach(function (r) { (by[r.substitute] = by[r.substitute] || []).push(r); });
  var plan = Object.keys(by).map(function (n) {
    var lines = by[n].map(function (r) { return '• ' + (r.session === 'AM' ? 'ព្រឹក/上午' : 'រសៀល/下午') + ' ម៉ោងទី/第' + r.period + '节 (' + timeText_(r.session, r.period) + ') · ' + r.className + ' · ' + r.subject; });
    return { name: n, count: by[n].length,
             body: 'សួស្តី ' + n + ' 老师,\n\nសូមជំនួសគ្រូ ' + absent + ' (代课) ថ្ងៃទី ' + date + (dayLabel ? ' (ថ្ងៃ/星期' + dayLabel + ')' : '') + '៖\n\n' + lines.join('\n') + '\n\nអរគុណ / 谢谢！' };
  });
  var r = noticeSummary_(plan, function (it) { return '📣 ជំនួសគ្រូ ' + absent + ' ថ្ងៃ ' + date + ' (代课通知)'; }, !!(p && p.dryRun));
  r.message = r.dryRun ? '' : ('បានផ្ញើដំណឹងទៅគ្រូជំនួស ' + r.sentOk + ' នាក់។' + (r.noContact.length ? ' មិនមានទំនាក់ទំនង៖ ' + r.noContact.join(', ') + '។' : '') + (r.failed.length ? ' បរាជ័យ៖ ' + r.failed.join(', ') + '។' : ''));
  if (!r.dryRun) logAction_('ផ្ញើដំណឹងគ្រូជំនួស', absent + ' · ' + date + ' → ' + r.sentOk + ' នាក់', r);
  return r;
}

function notifyTimetableChanges(p) {
  requireAccess_();
  var d = computeTimetableDiff_((p && p.backupName) || '');
  if (!d || !d.success) return { success: false, message: (d && d.message) || 'មិនអាចប្រៀបធៀបបានទេ។' };
  var base = ''; try { base = ScriptApp.getService().getUrl() || ''; } catch (e) { base = ''; }
  var by = {};
  (d.all || []).forEach(function (l) { if (l.teacher) (by[l.teacher] = by[l.teacher] || []).push(l); });
  var icon = { move: '🔀', add: '➕', remove: '➖' };
  var plan = Object.keys(by).map(function (n) {
    var link = base ? ('\n\nមើលតារាងរបស់អ្នក / 查看课表：\n' + base + '?v=t&n=' + encodeURIComponent(n) + '&k=' + teacherViewToken_(n)) : '';
    return { name: n, count: by[n].length,
             body: 'សួស្តី ' + n + ' 老师,\n\nកាលវិភាគរបស់អ្នកមានការផ្លាស់ប្តូរ (课表有调整)៖\n\n' + by[n].map(function (l) { return icon[l.type] + ' ' + l.text; }).join('\n') + link + '\n\nអរគុណ / 谢谢！' };
  });
  if (!plan.length) return { success: true, dryRun: !!p.dryRun, willSend: 0, recipients: [], noContact: [], failed: [], message: 'គ្មានគ្រូណាត្រូវជូនដំណឹងទេ (គ្មានការផ្លាស់ប្តូរ)។' };
  var r = noticeSummary_(plan, function (it) { return '📣 កាលវិភាគមានការផ្លាស់ប្តូរ (课表调整通知)'; }, !!p.dryRun);
  r.message = r.dryRun ? '' : ('បានផ្ញើដំណឹងទៅគ្រូ ' + r.sentOk + ' នាក់។' + (r.noContact.length ? ' មិនមានទំនាក់ទំនង ' + r.noContact.length + ' នាក់។' : '') + (r.failed.length ? ' បរាជ័យ៖ ' + r.failed.join(', ') + '។' : ''));
  if (!r.dryRun) logAction_('ផ្ញើដំណឹងកាលវិភាគប្តូរ', ((p && p.backupName) || '') + ' → ' + r.sentOk + ' នាក់', r);
  return r;
}

/* =====================================================================
 * 📈 របាយការណ៍ (报表) — បន្ទុកគ្រូ · ស្ថានភាពថ្នាក់ · រកគ្រូទំនេរក្នុងម៉ោងណាមួយ
 *   getWorkloadReport()      : ម៉ោងដាក់ពិត vs តម្រូវការ, ម៉ោង/ថ្ងៃ, ម៉ោងទំនេរកណ្តាលថ្ងៃ, ម៉ោងជាប់គ្នា, ប្រកាសលើសកំណត់
 *   getFreeTeachersAt(p)     : p = { day, period } → បញ្ជីគ្រូដែលគ្មានមេរៀនក្នុងម៉ោងនោះ
 * ===================================================================== */
function getWorkloadReport() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tt = ss.getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!tt || tt.getLastRow() <= 1) return { hasData: false };
  var data = tt.getDataRange().getValues();
  var sched = ss.getSheetByName("课程安排");
  var reqs = sched ? buildLessonRequirements(sched.getDataRange().getValues()) : [];
  var reqT = {}, reqC = {}, reqI = {};
  reqs.forEach(function (q) {
    var h = Number(q.hours) || 0;
    var ri = reqI[q.teacherName] || (reqI[q.teacherName] = {}), rk = (q.subject || '') + '|' + q.className;
    ri[rk] = (ri[rk] || 0) + h;
    reqT[q.teacherName] = (reqT[q.teacherName] || 0) + h;
    if (!(q.subject && q.subject.toString().indexOf('协助') !== -1)) reqC[q.className] = (reqC[q.className] || 0) + h;   // 协助 ចូលរួមក្នុងម៉ោង 主教 (ក្រឡាតែមួយ) មិនរាប់ម៉ោងថ្នាក់បន្ថែម
  });
  var T = {}, C = {};
  function newT() { return { placed: 0, days: [0, 0, 0, 0, 0, 0], occ: {}, classes: {}, items: {} }; }
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0] || !r[3]) continue;
    var tn = r[0].toString().trim(), cn = r[3].toString().trim(), d = Number(r[4]), sess = r[5], per = Number(r[6]);
    var t = T[tn] || (T[tn] = newT());
    t.placed++; if (d >= 0 && d < 6) t.days[d]++;
    var ok = d + '|' + sess; (t.occ[ok] = t.occ[ok] || [false, false, false, false])[per - 1] = true;
    t.classes[cn] = true;
    var ik = (r[2] === undefined || r[2] === null ? '' : r[2].toString().trim()) + '|' + cn;
    t.items[ik] = (t.items[ik] || 0) + 1;
    var c = C[cn] || (C[cn] = { cells: {} });
    c.cells[d + '|' + per] = true;
  }
  Object.keys(reqT).forEach(function (n) { if (!T[n]) T[n] = newT(); });   // គ្រូដែលមានម៉ោងក្នុង 任课明细表 តែមិនទាន់ដាក់សោះ ក៏ត្រូវបង្ហាញ
  var uMap = {}; try { uMap = readUnavailableMap_() || {}; } catch (e) { uMap = {}; }
  var shiftMap = {}; try { shiftMap = computeClassShiftMap(reqs) || {}; } catch (e) { shiftMap = {}; }
  // 🔍 វិនិច្ឆ័យមូលហេតុដែលមេរៀន (គ្រូ × ថ្នាក់) ដាក់មិនបាន៖ ពិនិត្យក្រឡាទំនេររបស់ថ្នាក់ ធៀបនឹងគ្រូ
  function diagnose_(n, cls) {
    var sm = shiftMap[cls], sessions = sm && sm.session ? [sm.session] : ['AM', 'PM'];
    var cc = C[cls] ? C[cls].cells : {}, tOcc = T[n] ? T[n].occ : {}, un = uMap[n] || {};
    var free = 0, busy = 0, unav = 0, ok = 0;
    for (var d = 0; d < SCHED_DAYS.length; d++) for (var p = 1; p <= SCHED_PERIODS_PER_SESSION; p++) {
      if (cc[d + '|' + p]) continue;
      free++;
      var b = false, u = false;
      var chk = TEACHER_OVERLAP_IGNORES_SESSION ? ['AM', 'PM'] : sessions;
      chk.forEach(function (s) { var o = tOcc[d + '|' + s]; if (o && o[p - 1]) b = true; });
      sessions.forEach(function (s) { if (un[d + '-' + s + '-' + p]) u = true; });
      if (b) busy++; else if (u) unav++; else ok++;
    }
    if (free === 0) return 'ថ្នាក់ពេញ (គ្មានក្រឡាទំនេរ)';
    if (ok === 0) return 'ថ្នាក់មានក្រឡាទំនេរ ' + free + ' តែគ្រូរវល់ជាន់ថ្នាក់ផ្សេង ' + busy + ' · គ្រូមិនទំនេរ ' + unav;
    return 'ទាំងថ្នាក់ និងគ្រូទំនេរ ' + ok + ' ក្រឡា → រារាំងដោយក្បួនមុខវិជ្ជា/បន្ទប់ (សាកល្បងដាក់ដោយដៃ ឬ 🔎)';
  }
  var shiftOverMap_ = {}; try { findShiftOverloadedTeachers_(reqs, shiftMap).forEach(function (o) { shiftOverMap_[o.name] = o; }); } catch (e) { shiftOverMap_ = {}; }
  var teachers = Object.keys(T).map(function (n) {
    var t = T[n], gaps = 0, maxRun = 0;
    Object.keys(t.occ).forEach(function (k) {
      var o = t.occ[k], first = -1, last = -1, run = 0;
      for (var x = 0; x < o.length; x++) { if (o[x]) { if (first < 0) first = x; last = x; run++; if (run > maxRun) maxRun = run; } else run = 0; }
      if (first >= 0) for (var y = first; y <= last; y++) if (!o[y]) gaps++;
    });
    var maxDay = Math.max.apply(null, t.days);
    var req = reqT[n] || 0;
    var missingItems = [], extraItems = [], ri = reqI[n] || {};
    function splitItem_(k) { var ix = k.indexOf('|'); return { subject: k.slice(0, ix), className: k.slice(ix + 1) }; }
    Object.keys(ri).forEach(function (k) { var d = Math.round((ri[k] - (t.items[k] || 0)) * 10) / 10; if (d > 0.01) { var o = splitItem_(k); o.n = d; o.reason = diagnose_(n, o.className); missingItems.push(o); } });
    Object.keys(t.items).forEach(function (k) { var d = Math.round((t.items[k] - (ri[k] || 0)) * 10) / 10; if (d > 0.01) { var o = splitItem_(k); o.n = d; extraItems.push(o); } });
    var flags = [];
    if (TEACHER_MAX_PER_DAY > 0 && maxDay > TEACHER_MAX_PER_DAY) flags.push('លើស ' + TEACHER_MAX_PER_DAY + ' ម៉ោង/ថ្ងៃ');
    if (TEACHER_MAX_CONSECUTIVE > 0 && maxRun > TEACHER_MAX_CONSECUTIVE) flags.push('ជាប់គ្នា ' + maxRun);
    if (shiftOverMap_[n]) flags.push('លើស ' + (SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION) + ' ម៉ោង/វេន (AM ' + shiftOverMap_[n].AM + ' · PM ' + shiftOverMap_[n].PM + ')');
    if (req - t.placed > 0.01) flags.push('ខ្វះ ' + (Math.round((req - t.placed) * 10) / 10) + ' ម៉ោង');
    return { name: n, placed: t.placed, req: req, missing: Math.max(0, Math.round((req - t.placed) * 10) / 10), missingItems: missingItems, extraItems: extraItems, days: t.days, daysWorked: t.days.filter(function (x) { return x > 0; }).length, maxDay: maxDay, gaps: gaps, maxRun: maxRun, classes: Object.keys(t.classes).length, flags: flags };
  }).sort(function (a, b) { return b.placed - a.placed; });
  var perClassCap = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION;
  var classes = Object.keys(C).map(function (n) {
    var cells = C[n].cells, used = Object.keys(cells).length, gaps = 0;
    for (var d2 = 0; d2 < SCHED_DAYS.length; d2++) {
      var o = []; for (var p2 = 1; p2 <= SCHED_PERIODS_PER_SESSION; p2++) o.push(!!cells[d2 + '|' + p2]);
      var f = -1, l = -1; o.forEach(function (x, ix) { if (x) { if (f < 0) f = ix; l = ix; } });
      if (f >= 0) for (var q2 = f; q2 <= l; q2++) if (!o[q2]) gaps++;
    }
    var req = reqC[n] || 0;
    return { name: n, placed: used, req: req, free: perClassCap - used, gaps: gaps, missing: Math.max(0, Math.round((req - used) * 10) / 10) };
  }).sort(function (a, b) { return a.name < b.name ? -1 : 1; });
  var sum = { teachers: teachers.length, classes: classes.length, hours: teachers.reduce(function (a, t) { return a + t.placed; }, 0),
              teacherGaps: teachers.reduce(function (a, t) { return a + t.gaps; }, 0), classGaps: classes.reduce(function (a, c) { return a + c.gaps; }, 0),
              missing: classes.reduce(function (a, c) { return a + c.missing; }, 0), flagged: teachers.filter(function (t) { return t.flags.length; }).length };
  return { hasData: true, summary: sum, teachers: teachers, classes: classes, dayLabels: SCHED_DAYS, maxPerDay: TEACHER_MAX_PER_DAY, maxRun: TEACHER_MAX_CONSECUTIVE };
}

function getFreeTeachersAt(p) {
  requireAccess_();
  var day = Number(p && p.day), per = Number(p && p.period);
  var sess = (p && p.session) ? p.session.toString().trim().toUpperCase() : '';   // '' = ទាំងពីរវេន | 'AM' | 'PM'
  if (sess !== 'AM' && sess !== 'PM') sess = '';
  if (!(day >= 0 && day < SCHED_DAYS.length) || !(per >= 1 && per <= SCHED_PERIODS_PER_SESSION)) return { success: false, message: 'ថ្ងៃ ឬម៉ោងទីមិនត្រឹមត្រូវ។' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tt = ss.getSheetByName(SCHED_TIMETABLE_SHEET);
  var data = tt && tt.getLastRow() > 1 ? tt.getDataRange().getValues() : [[]];
  var norm = function (v) { return (v || '').toString().replace(/\(ID:.*$/i, '').trim(); };
  var busy = {}, load = {}, scheduled = {};
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0]) continue;
    var n = norm(r[0]);
    scheduled[n] = true;                                   // 🗂 គ្រូនេះមានមេរៀនក្នុង 已排课表 (បានចូលរួម 排任课表)
    if (Number(r[4]) !== day) continue;
    load[n] = (load[n] || 0) + 1;
    var rs = (r[5] || '').toString().trim().toUpperCase();
    if (Number(r[6]) === per && (!sess || rs === sess)) busy[n] = (r[2] || '') + ' · ' + (r[3] || '');
  }
  var u = readUnavailableMap_();
  var list = [], busyList = [], notScheduled = [], seen = {};
  getFullTeacherList().forEach(function (t) {
    var n = norm(t.name);
    if (!n || seen[n]) return;
    seen[n] = true;
    // ❌ គ្រូដែលមិនមានក្នុង 排任课表 សោះ (ឈប់ ឬជាថ្នាក់ដឹកនាំ) → មិនរាប់ជាគ្រូទំនេរ
    if (!scheduled[n]) { notScheduled.push({ name: n, department: (t.department || '').toString() }); return; }
    var un = false;
    if (u[n]) {
      un = sess ? !!u[n][day + '-' + sess + '-' + per] : !!(u[n][day + '-AM-' + per] || u[n][day + '-PM-' + per]);
    }
    if (busy[n]) { busyList.push({ name: n, with: busy[n] }); return; }
    list.push({ name: n, department: (t.department || '').toString(), dayLoad: load[n] || 0, unavailable: un });
  });
  list.sort(function (a, b) { return (a.unavailable - b.unavailable) || (a.dayLoad - b.dayLoad) || a.name.localeCompare(b.name); });
  notScheduled.sort(function (a, b) { return a.name.localeCompare(b.name); });
  return { success: true, day: SCHED_DAYS[day], period: per, session: sess, free: list, busyCount: busyList.length,
           scheduledCount: list.length + busyList.length, notScheduled: notScheduled };
}

/* =====================================================================
 * 👩‍🏫 តំណមើលកាលវិភាគសម្រាប់គ្រូ (read-only) — គ្រូម្នាក់ៗមានតំណផ្ទាល់ខ្លួន
 *   តំណ = <Web App URL>?v=t&n=<ឈ្មោះគ្រូ>&k=<តូខឹន>   (តូខឹន = HMAC នៃឈ្មោះគ្រូ ជាមួយសោសម្ងាត់ក្នុង Script Properties)
 *   - មើលបានតែតារាងរបស់គ្រូនោះប៉ុណ្ណោះ (មិនអាចកែ មិនអាចមើលគ្រូផ្សេង/ថ្នាក់ផ្សេង)
 *   - admin បង្កើត/ចម្លងតំណក្នុងប៊ូតុង "🔗 តំណសម្រាប់គ្រូ" · "កំណត់តំណថ្មី" = លុបតំណចាស់ទាំងអស់
 *   - ត្រូវ Deploy Web App ជា "Execute as: Me" ហើយ "Who has access: Anyone" ទើបគ្រូបើកបានដោយមិនចាំបាច់ចូល Google
 * ===================================================================== */
var VIEW_SECRET_PROP = 'TEACHER_VIEW_SECRET';
function getViewSecret_() {
  var props = PropertiesService.getScriptProperties();
  var sec = props.getProperty(VIEW_SECRET_PROP);
  if (!sec) { sec = Utilities.getUuid() + Utilities.getUuid(); props.setProperty(VIEW_SECRET_PROP, sec); }
  return sec;
}
function teacherViewToken_(name) {
  var sig = Utilities.computeHmacSha256Signature(String(name).trim(), getViewSecret_());
  return Utilities.base64EncodeWebSafe(sig).replace(/=+$/, '').substring(0, 22);
}
function escHtml_(v) { return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

function serveTeacherView_(name, token) {
  var n = (name || '').toString().trim();
  var ok = n && token && teacherViewToken_(n) === String(token);
  var out;
  if (!ok) out = HtmlService.createHtmlOutput('<div style="font-family:sans-serif;max-width:480px;margin:14vh auto;padding:24px;border:1px solid #fecaca;background:#fef2f2;border-radius:12px;color:#7f1d1d;"><h3 style="margin-top:0;">🔒 តំណមិនត្រឹមត្រូវ ឬផុតសុពលភាព</h3><p>សូមទាក់ទងអ្នកគ្រប់គ្រង ដើម្បីទទួលតំណថ្មី។</p></div>');
  else out = HtmlService.createHtmlOutput(renderTeacherViewHtml_(n));
  out.setTitle('任课表').addMetaTag('viewport', 'width=device-width, initial-scale=1');
  return out;
}

/** ⚠ កូដនេះដំណើរការក្នុង Browser របស់គ្រូ (ត្រូវបានបង្កប់ជាអក្សរក្នុងទំព័រ) — មិនដំណើរការក្នុង Apps Script ទេ */
function icsClientMain_(rows, TM) {
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var ymd = function (d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); };
  var toDate = function (v) { var a = v.split('-'); return new Date(Number(a[0]), Number(a[1]) - 1, Number(a[2])); };
  var esc = function (t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); };
  var monday = function (d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; };
  var sEl = document.getElementById('icsS'), eEl = document.getElementById('icsE'), btn = document.getElementById('icsBtn');
  var fmtInput = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var m0 = monday(new Date()), e0 = new Date(m0.getFullYear(), m0.getMonth(), m0.getDate() + 7 * 20 - 1);
  sEl.value = fmtInput(m0); eEl.value = fmtInput(e0);
  btn.onclick = function () {
    var start = toDate(sEl.value), end = toDate(eEl.value);
    if (!sEl.value || !eEl.value || end < start) { alert('កាលបរិច្ឆេទមិនត្រឹមត្រូវ / 日期不正确'); return; }
    var mon = monday(start), now = new Date();
    var stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + 'T' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds()) + 'Z';
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//School//Timetable//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:任课表'];
    rows.forEach(function (r, i) {
      var t = TM[r.s][r.p - 1], a = t[0].split(':'), b = t[1].split(':');
      var add = r.s === 'PM' && Number(a[0]) < 12 ? 12 : 0;
      var d0 = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + r.d);
      if (d0 < start) d0.setDate(d0.getDate() + 7);
      var ds = ymd(d0);
      var st = ds + 'T' + pad(Number(a[0]) + add) + pad(Number(a[1])) + '00';
      var en = ds + 'T' + pad(Number(b[0]) + add) + pad(Number(b[1])) + '00';
      out.push('BEGIN:VEVENT', 'UID:' + r.d + '-' + r.s + '-' + r.p + '-' + i + '-' + ymd(start) + '@timetable',
        'DTSTAMP:' + stamp, 'DTSTART:' + st, 'DTEND:' + en, 'RRULE:FREQ=WEEKLY;UNTIL=' + ymd(end) + 'T235959',
        'SUMMARY:' + esc(r.subj + ' ' + r.cls), 'DESCRIPTION:' + esc('第' + r.p + '节 · ' + r.cls), 'END:VEVENT');
    });
    out.push('END:VCALENDAR');
    var blob = new Blob([out.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    var a2 = document.createElement('a');
    a2.href = URL.createObjectURL(blob); a2.download = '任课表.ics';
    document.body.appendChild(a2); a2.click(); document.body.removeChild(a2);
  };
}

function renderTeacherViewHtml_(name) {
  var res;
  try { res = getTeacherTimetableInternal_(name); } catch (err) { res = { hasData: false }; }
  var times = { AM: [['7:20', '8:00'], ['8:10', '8:50'], ['9:00', '9:40'], ['9:45', '10:25']], PM: [['1:20', '2:00'], ['2:10', '2:50'], ['3:00', '3:40'], ['3:45', '4:25']] };
  var css = 'body{margin:0;background:#f1f5f9;font-family:"Noto Sans","Khmer OS",Arial,sans-serif;color:#0f172a}'
    + '.wrap{max-width:980px;margin:0 auto;padding:12px}'
    + '.bar{display:flex;justify-content:space-between;align-items:center;margin:6px 2px 10px;flex-wrap:wrap;gap:8px}'
    + '.bar h1{font-size:20px;margin:0;letter-spacing:3px}.bar .nm{font-size:15px}.bar .tt{font-size:14px}'
    + 'button{background:#0284c7;color:#fff;border:0;border-radius:999px;padding:7px 16px;font-size:13px;cursor:pointer}'
    + '.card{background:#fff;border-radius:10px;padding:8px;margin-bottom:14px;box-shadow:0 1px 4px rgba(15,23,42,.08);overflow-x:auto}'
    + '.lbl{font-weight:bold;color:#0369a1;margin:2px 4px 6px;font-size:14px}'
    + 'table{border-collapse:collapse;width:100%;min-width:560px;table-layout:fixed}'
    + 'th,td{border:1.5px solid #000;text-align:center;vertical-align:middle;padding:2px}'
    + 'th{font-weight:normal;font-size:16px;height:30px;background:#f8fafc}th.per{width:62px}'
    + 'td.per{font-size:11px;line-height:1.35;background:#f8fafc}td.per b{font-size:15px;font-weight:normal;display:block}'
    + 'td.c{height:68px;font-size:13px}.l b{display:block;font-size:13px}.l span{display:block;font-size:11px;color:#334155}'
    + 'hr{border:0;border-top:1px dashed #94a3b8;margin:3px 0}.empty{color:#94a3b8;text-align:center;padding:40px}.ft{font-size:11px;color:#64748b;text-align:center;margin:6px 0 14px}'
    + '.cal{font-size:13px}.cal input{padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:13px;margin:0 6px 6px 0}.cal .h{font-weight:bold;color:#0369a1;margin-bottom:6px}'
    + '@page{size:148mm 210mm;margin:5mm}@media print{body{background:#fff}.wrap{padding:0}button,.ft,.cal{display:none}.card{box-shadow:none;padding:0;margin-bottom:8px;overflow:visible}table{min-width:0}td.c{height:58px}th{height:24px;font-size:13px}.bar h1{font-size:17px}}';
  var head = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>任课表</title><style>' + css + '</style></head><body><div class="wrap">';
  if (!res || !res.hasData) return head + '<div class="bar"><span class="nm">' + escHtml_(name) + ' 老师</span></div><div class="card"><div class="empty">មិនទាន់មានកាលវិភាគសម្រាប់គ្រូនេះទេ។</div></div></div></body></html>';
  var rows = res.rows || [];
  function tableFor(label, list) {
    if (!list.length) return '';
    var h = '<div class="card"><div class="lbl">' + label + '</div><table><tr><th class="per">节数</th>';
    for (var d = 0; d < SCHED_DAYS.length; d++) h += '<th>' + SCHED_DAYS[d] + '</th>';
    h += '</tr>';
    for (var p = 1; p <= SCHED_PERIODS_PER_SESSION; p++) {
      h += '<tr><td class="per"><b>' + p + '</b>' + times.AM[p - 1][0] + '/' + times.AM[p - 1][1] + '<br>' + times.PM[p - 1][0] + '/' + times.PM[p - 1][1] + '</td>';
      for (var dd = 0; dd < SCHED_DAYS.length; dd++) {
        var parts = [];
        ['AM', 'PM'].forEach(function (sess) {
          list.forEach(function (r) {
            if (r.day === dd && r.period === p && r.session === sess) parts.push('<div class="l"><b>' + escHtml_(r.subject) + '</b><span>' + escHtml_(r.className) + '</span></div>');
          });
        });
        h += '<td class="c">' + parts.join('<hr>') + '</td>';
      }
      h += '</tr>';
    }
    return h + '</table></div>';
  }
  var single = rows.filter(function (r) { return r.classType !== 'double'; });
  var dbl = rows.filter(function (r) { return r.classType === 'double'; });
  var total = (typeof res.totalHours === 'number') ? res.totalHours : rows.length;
  return head
    + '<div class="bar"><span class="nm">' + escHtml_(name) + ' 老师</span><h1>任课表</h1><span class="tt">共: ' + total + '节</span><button onclick="window.print()">🖨️ Print A5</button></div>'
    + tableFor('单班', single) + tableFor('双班', dbl)
    + '<div class="card cal"><div class="h">📅 ដាក់ក្នុងប្រតិទិន (Google / Apple / Outlook) · 加入日历</div>'
    + 'ចាប់ពី <input type="date" id="icsS"> ដល់ <input type="date" id="icsE"> <button id="icsBtn">⬇️ ទាញយក .ics</button>'
    + '<div style="font-size:11px;color:#64748b;margin-top:4px;">ទាញយករួច បើកឯកសារ ឬ Import ក្នុង Calendar — មេរៀននឹងឡើងរាល់សប្តាហ៍។</div></div>'
    + '<script>(' + icsClientMain_.toString() + ')(' + JSON.stringify(rows.map(function (r) { return { d: r.day, s: r.session, p: r.period, subj: String(r.subject || ''), cls: String(r.className || '') }; })).replace(/</g, '\\u003c') + ',' + JSON.stringify(times) + ');</scr' + 'ipt>'
    + '<div class="ft">តារាងសម្រាប់មើលតែប៉ុណ្ណោះ (read-only) · បើមានបញ្ហា សូមទាក់ទងអ្នកគ្រប់គ្រង</div></div></body></html>';
}

/** សម្រាប់ admin៖ បញ្ជីតំណរបស់គ្រូទាំងអស់ */
function getTeacherViewLinks() {
  requireAccess_();
  var base = '';
  try { base = ScriptApp.getService().getUrl() || ''; } catch (e) { base = ''; }
  var out = [], seen = {};
  getFullTeacherList().forEach(function (t) {
    var n = (t.name || '').toString().trim();
    if (!n || seen[n]) return;
    seen[n] = true;
    out.push({ name: n, id: t.id || '', url: base + '?v=t&n=' + encodeURIComponent(n) + '&k=' + teacherViewToken_(n) });
  });
  return { baseUrl: base, links: out };
}
/** កំណត់សោថ្មី → តំណចាស់ទាំងអស់មិនដំណើរការទៀត */
function resetTeacherViewLinks() {
  requireAccess_();
  PropertiesService.getScriptProperties().setProperty(VIEW_SECRET_PROP, Utilities.getUuid() + Utilities.getUuid());
  try { logAction_('កំណត់តំណមើលរបស់គ្រូថ្មី', 'តំណចាស់ទាំងអស់ត្រូវបានលុបសុពលភាព', { success: true }); } catch (e) {}
  return { success: true };
}

/**
 * ទាញយកបញ្ជីឈ្មោះគ្រូបង្រៀនទាំងអស់ពី Sheet "全教师"
 */
function getFullTeacherList() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("全教师");
  if (!sheet) return [];
  
  var data = sheet.getDataRange().getValues();
  var teachers = [];
  
  // រំលង Header (ចាប់ផ្តើមពីជួរទី 3 ចូលទៅ ផ្អែកតាមទម្រង់តារាងរបស់អ្នក)
  for (let i = 2; i < data.length; i++) {
    var row = data[i];
    if (row[2]) { // បើមានឈ្មោះគ្រូ
      teachers.push({
        row: i + 1,
        no: row[0],
        id: row[1],
        name: row[2],
        department: row[3],
        role: row[4],
        remark: row[5]
      });
    }
  }
  return teachers;
}

/* =====================================================================
 * 👩‍🏫 គ្រប់គ្រងបញ្ជីគ្រូ (全教师) — បន្ថែម / កែប្រែ / លុប
 *  - ជួរ (row) ត្រូវផ្ទៀងផ្ទាត់ជាមួយឈ្មោះដើម (expectedName) ការពារកែខុសជួរពេលមានអ្នកផ្សេងកែព្រមគ្នា
 *  - លុប៖ ចម្លងទុកក្នុង Sheet "全教师_已删除" មុនលុប
 *  - ការប្តូរឈ្មោះ/លុប មិនប៉ះ Sheet 课程安排 ទេ (សូមកែដោយខ្លួនឯង)
 * ===================================================================== */
function teacherScheduleCount_(ss, name) {
  var sh = ss.getSheetByName("课程安排");
  if (!sh || sh.getLastRow() < 3) return 0;
  var key = normKey_(name), n = 0;
  var vals = sh.getRange(3, 2, sh.getLastRow() - 2, 1).getValues();
  for (var i = 0; i < vals.length; i++) {
    var nm = String(vals[i][0] || '').split('(ID:')[0];
    if (normKey_(nm) === key) n++;
  }
  return n;
}

function saveTeacher(p) {
  requireAccess_();
  p = p || {};
  var name = String(p.name || '').trim();
  var id = String(p.id || '').trim();
  if (!name) return { success: false, message: "សូមបញ្ចូលឈ្មោះគ្រូ។" };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងកែទិន្នន័យ សូមរង់ចាំបន្តិច។" };
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("全教师");
    if (!sheet) return { success: false, message: "រកមិនឃើញ Sheet 全教师 ទេ!" };
    var data = sheet.getDataRange().getValues();
    var editRow = Number(p.row) || 0;
    var lastIdx = 1, maxNo = 0;
    for (var i = 2; i < data.length; i++) {
      var rowNo = i + 1;
      var nn = Number(data[i][0]); if (nn > maxNo) maxNo = nn;
      if (data[i][2]) lastIdx = i;
      if (rowNo === editRow) continue;
      if (data[i][2] && normKey_(data[i][2]) === normKey_(name)) return { success: false, message: "ឈ្មោះ \"" + name + "\" មានក្នុងបញ្ជីរួចហើយ។" };
      if (id && data[i][1] && normKey_(data[i][1]) === normKey_(id)) return { success: false, message: "ID \"" + id + "\" ត្រូវបានប្រើដោយ " + data[i][2] + " រួចហើយ។" };
    }
    var vals = [String(p.department || '').trim(), String(p.role || '').trim(), String(p.remark || '').trim()];
    if (editRow) {
      if (editRow < 3 || editRow > data.length) return { success: false, message: "ជួរមិនត្រឹមត្រូវ សូមផ្ទុកទិន្នន័យឡើងវិញ។" };
      var cur = data[editRow - 1];
      if (normKey_(cur[2]) !== normKey_(p.expectedName)) return { success: false, message: "ជួរបានប្តូរទីតាំង សូមផ្ទុកទំព័រឡើងវិញ រួចព្យាយាមម្តងទៀត។" };
      sheet.getRange(editRow, 2, 1, 5).setValues([[id, name, vals[0], vals[1], vals[2]]]);
      var msg = "បានរក្សាទុកការកែប្រែ។";
      if (normKey_(cur[2]) !== normKey_(name)) {
        var cnt = teacherScheduleCount_(ss, cur[2]);
        if (cnt > 0) msg += " ⚠️ ឈ្មោះចាស់ \"" + cur[2] + "\" នៅមាន " + cnt + " ជួរក្នុង 课程安排 — សូមកែឈ្មោះនៅទីនោះផងដែរ។";
      }
      logAction_('កែប្រែគ្រូ (全教师)', name + (id ? ' (' + id + ')' : ''), { success: true });
      return { success: true, message: msg };
    }
    // បន្ថែមថ្មី: បញ្ចូលជួរថ្មីបន្ទាប់ពីគ្រូចុងក្រោយ (ទទួលទម្រង់ពីជួរខាងលើ)
    var last1 = lastIdx + 1;
    sheet.insertRowAfter(last1);
    var nr = last1 + 1;
    sheet.getRange(nr, 1, 1, 6).setValues([[maxNo + 1, id, name, vals[0], vals[1], vals[2]]]);
    logAction_('បន្ថែមគ្រូ (全教师)', name + (id ? ' (' + id + ')' : ''), { success: true });
    return { success: true, message: "បានបន្ថែមគ្រូរួចរាល់។" };
  } finally {
    lock.releaseLock();
  }
}

/** p = {row, expectedName, force}  — បើគ្រូមានក្នុង 课程安排 ហើយ force មិនពិត → ត្រឡប់ needConfirm */
function deleteTeacher(p) {
  requireAccess_();
  p = p || {};
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងកែទិន្នន័យ សូមរង់ចាំបន្តិច។" };
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("全教师");
    if (!sheet) return { success: false, message: "រកមិនឃើញ Sheet 全教师 ទេ!" };
    var rowIndex = Number(p.row);
    if (!(rowIndex >= 3) || rowIndex > sheet.getLastRow()) return { success: false, message: "ជួរមិនត្រឹមត្រូវ។" };
    var row = sheet.getRange(rowIndex, 1, 1, Math.max(6, sheet.getLastColumn())).getValues()[0];
    if (normKey_(row[2]) !== normKey_(p.expectedName)) return { success: false, message: "ជួរបានប្តូរទីតាំង សូមផ្ទុកទំព័រឡើងវិញ រួចព្យាយាមម្តងទៀត។" };
    if (!p.force) {
      var cnt = teacherScheduleCount_(ss, row[2]);
      if (cnt > 0) return { success: false, needConfirm: true, count: cnt, message: "គ្រូ \"" + row[2] + "\" នៅមាន " + cnt + " ជួរក្នុង 课程安排 (កាលវិភាគ)។ ការលុបចេញពី 全教师 នឹងមិនលុបជួរទាំងនោះទេ។" };
    }
    var log = ss.getSheetByName("全教师_已删除") || ss.insertSheet("全教师_已删除");
    log.appendRow([new Date(), getCurrentEmail_()].concat(row));
    // ពិនិត្យថាលេខរៀង (A) ជាលំដាប់ 1..n ឬអត់ មុនលុប
    var before = sheet.getRange(3, 1, sheet.getLastRow() - 2, 3).getValues();
    var seq = true, k = 0;
    for (var i = 0; i < before.length; i++) {
      if (!before[i][2]) continue;
      k++;
      if (Number(before[i][0]) !== k) { seq = false; break; }
    }
    sheet.deleteRow(rowIndex);
    if (seq && sheet.getLastRow() >= 3) {
      var after = sheet.getRange(3, 1, sheet.getLastRow() - 2, 3).getValues(), c = 0;
      var nums = after.map(function (r) { return [r[2] ? ++c : r[0]]; });
      sheet.getRange(3, 1, nums.length, 1).setValues(nums);
    }
    logAction_('លុបគ្រូ (全教师)', row[2] + (row[1] ? ' (' + row[1] + ')' : ''), { success: true });
    return { success: true, message: "បានលុបគ្រូរួចរាល់។" };
  } finally {
    lock.releaseLock();
  }
}

/**
 * ទាញយកបញ្ជីឈ្មោះថ្នាក់រៀនទាំងអស់
 */
function getClassList() {
  requireAccess_();
  var classes = getClassListRaw_();
  // fallback សម្រាប់ dropdown ប៉ុណ្ណោះ (មិនប្រើក្នុងការពិនិត្យទិន្នន័យ)
  return classes.length > 0 ? classes : ["三上1", "三上4", "三上6", "中一上4"];
}

/** បញ្ជីថ្នាក់ពិតពី Sheet 班级与班主任 — ត្រឡប់ [] បើគ្មាន Sheet/ទិន្នន័យ (គ្មាន fallback) */
function getClassListRaw_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("班级与班主任");
  if (!sheet) return [];

  var data = sheet.getDataRange().getValues();
  var classes = [];
  var headerLabels = ["序号", "班级", "班主任"];

  // ស្វែងរកជួរដេក header (ជួរណាមួយដែលមានក្រឡាសរសេរថា "班级") ដើម្បីដឹងច្បាស់ថា
  // ជួរឈរណាទុកឈ្មោះថ្នាក់រៀនពិតប្រាកដ រួចទាញយកតែជួរឈរនោះ ចាប់ផ្តើមពីជួរបន្ទាប់ពី header
  // (កំណត់ត្រូវការនេះ ដើម្បីកុំអោយពាក្យ header ដូចជា "序号"/"班级"/"班主任" ឬឈ្មោះគ្រូ
  //  ក្នុងជួរឈរ "班主任" ចូលច្រឡំទៅជាមួយបញ្ជីថ្នាក់រៀនក្នុង dropdown)
  var classColIdx = -1;
  var headerRowIdx = -1;
  for (var i = 0; i < data.length && classColIdx === -1; i++) {
    for (var j = 0; j < data[i].length; j++) {
      if (data[i][j] && data[i][j].toString().trim() === "班级") {
        classColIdx = j;
        headerRowIdx = i;
        break;
      }
    }
  }
  if (classColIdx === -1) { classColIdx = 1; headerRowIdx = 0; } // ចាំបាច់ត្រូវការ fallback បើរកមិនឃើញ header

  for (var r = headerRowIdx + 1; r < data.length; r++) {
    var val = data[r][classColIdx];
    if (val && typeof val === 'string') {
      var trimmed = val.trim();
      if (trimmed !== "" && headerLabels.indexOf(trimmed) === -1 && classes.indexOf(trimmed) === -1) {
        classes.push(trimmed);
      }
    }
  }
  return classes;
}

/**
 * ទាញយកទិន្នន័យកាលវិភាគទាំងអស់
 */
function getAllSchedules() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("课程安排");
  if (!sheet) return [];
  try { if (ensureTotalFormulas_(sheet) > 0) SpreadsheetApp.flush(); } catch (e) { /* គ្មានសិទ្ធិកែ → បង្ហាញតាមទិន្នន័យដែលមាន */ }
  return sheet.getDataRange().getValues();
}

/**
 * ទាញយកទិន្នន័យជួរចុងក្រោយដែលទើបបានបញ្ចូល
 */
function getLastInsertedSchedule() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("课程安排");
  if (!sheet) return [];
  var lastRow = sheet.getLastRow();
  if (lastRow < 3) return [];
  var values = sheet.getRange(lastRow, 1, 1, sheet.getLastColumn()).getValues();
  return values;
}

/* =========================================================================
 * ================  排课管理系统 — ស្វ័យប្រវត្តិកម្មរៀបចំកាលវិភាគ  ===============
 * =========================================================================
 * ក្បួនដោះស្រាយខាងក្រោមទាញយកទិន្នន័យទាំងអស់ពី Sheet "课程安排" (គ្រូ + មុខវិជ្ជា +
 * ថ្នាក់ + ចំនួនម៉ោង/សប្តាហ៍) រួចធ្វើការចាត់ចែង "ថ្ងៃ" និង "ម៉ោង/Period" ដោយស្វ័យប្រវត្តិ
 * ដោយធានាថា៖
 *   1) គ្រូម្នាក់មិនអាចបង្រៀនពីរកន្លែងក្នុងពេលតែមួយបានទេ
 *   2) ថ្នាក់មួយមិនអាចរៀនពីរមុខវិជ្ជាក្នុងពេលតែមួយបានទេ
 * លទ្ធផលចុងក្រោយត្រូវបានរក្សាទុកទៅក្នុង Sheet "已排课表" ដើម្បីអាចមើលឡើងវិញ
 * តាមថ្នាក់ ឬតាមគ្រូ ដោយមិនចាំបាច់គណនាឡើងវិញរាល់ពេល។
 * ========================================================================= */

var SCHED_DAYS = ['一', '二', '三', '四', '五', '六'];          // ចន្ទ ដល់ សៅរ៍ (6 ថ្ងៃ)
var SCHED_PERIODS_PER_SESSION = 4;                              // 4 period ក្នុងមួយវេន (ព្រឹក ឬ រសៀល)
var SCHED_TIMETABLE_SHEET = "已排课表";

/**
 * បំបែកទិន្នន័យឆៅពី Sheet 课程安排 (2D array) អោយទៅជាបញ្ជី "តម្រូវការបង្រៀន"
 * ក្នុងទម្រង់ {teacherFull, teacherName, teacherId, subject, className, hours}
 * រាប់បញ្ចូលទាំងម៉ោង 周会 (ការប្រជុំប្រចាំសប្តាហ៍) របស់គ្រូបន្ទុកថ្នាក់ផងដែរ។
 */
function buildLessonRequirements(data) {
  var requirements = [];
  for (var i = 2; i < data.length; i++) {
    var r = data[i];
    if (!r || !r[1]) continue;

    var teacherFull = r[1].toString();
    var teacherName = teacherFull;
    var teacherId = '';
    if (teacherFull.indexOf('(ID:') !== -1) {
      var parts = teacherFull.split('(ID:');
      teacherName = parts[0].trim();
      teacherId = parts[1].replace(')', '').trim();
    }

    var roleType = r[2] ? r[2].toString().trim() : '';
    var zhouhui = Number(r[3]) || 0;

    // ម៉ោង 周会 របស់គ្រូបន្ទុកថ្នាក់ (roleType ខុសពី "科任老师" មានន័យថាជាឈ្មោះថ្នាក់ដែលខ្លួនបន្ទុក)
    if (roleType && roleType !== '科任老师' && zhouhui > 0) {
      // 班主任 ច្រើនថ្នាក់ក្នុងក្រឡាតែមួយ (ឧ. "一上1、幼一4") → បំបែកជាថ្នាក់នីមួយៗ ហើយចែកម៉ោង 周会 ស្មើគ្នា
      var hrClasses = splitHomeroom_(roleType);
      var hrHours = hrClasses.length > 1 ? Math.max(1, Math.floor(zhouhui / hrClasses.length)) : zhouhui;
      hrClasses.forEach(function (hc) {
        requirements.push({
          teacherFull: teacherFull, teacherName: teacherName, teacherId: teacherId,
          subject: '周会', className: hc, hours: hrHours
        });
      });
    }

    var colIdx = 4;
    for (var s = 1; s <= SCHED_SLOT_COUNT; s++) {
      colIdx = slotCol_(s);
      var subj = r[colIdx] ? r[colIdx].toString().trim() : '';
      var cls = r[colIdx + 1] ? r[colIdx + 1].toString().trim() : '';
      var hrs = Number(r[colIdx + 2]) || 0;
      if (subj && cls && hrs > 0) {
        requirements.push({
          teacherFull: teacherFull, teacherName: teacherName, teacherId: teacherId,
          subject: subj, className: cls, hours: hrs
        });
      }
      colIdx += 3;
    }
  }
  return requirements;
}

/**
 * កំណត់ថាតើថ្នាក់នីមួយៗជា 单班 (វេនតែមួយ ព្រឹក ឬ រសៀល) ឬ 双班 (ពេញមួយថ្ងៃ ព្រឹក+រសៀល)
 * ដោយផ្អែកលើចំនួនម៉ោងសរុប/សប្តាហ៍ដែលថ្នាក់នោះត្រូវការ៖
 *   - ថ្នាក់លេខសេស (单班) និងលេខគូ (双班) រៀនវេនខុសគ្នា (SCHED_ODD/EVEN_CLASS_SESSION) — "上/下" ក្នុងឈ្មោះមិនមែនជាវេនទេ
 *   - > 24 ម៉ោង => 双班 → ប្រើទាំងវេនព្រឹក និងវេនរសៀល
 */
/** ទាញយកលេខខាងចុងឈ្មោះថ្នាក់ (ឧ. "三上6" → 6, "幼一2" → 2) */
function getClassTrailingNumber_(className) {
  var m = className.toString().match(/(\d+)\s*$/);
  return m ? parseInt(m[1], 10) : null;
}

function computeClassShiftMap(requirements) {
  var totals = {};
  requirements.forEach(function (req) {
    if (req.subject && req.subject.toString().indexOf('协助') !== -1) return;   // 协助 ចូលរួមម៉ោងរបស់ 主教 មិនរាប់ម៉ោងថ្នាក់បន្ថែម
    totals[req.className] = (totals[req.className] || 0) + req.hours;
  });

  var shiftMap = {};
  var maxSingleShiftHours = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION; // 24
  Object.keys(totals).forEach(function (cls) {
    var total = totals[cls];
    var numSuffix = getClassTrailingNumber_(cls);
    var isDouble, type, session;
    if (numSuffix !== null) {
      // លេខសេស = 单班 / លេខគូ = 双班 — ថ្នាក់នីមួយៗរៀនតែ ១ វេន តាមលេខ (មិនមើលអក្សរ 上/下 ទេ)
      isDouble = (numSuffix % 2 === 0);
      type = 'single';
      session = (isDouble ? SCHED_EVEN_CLASS_SESSION : SCHED_ODD_CLASS_SESSION) === 'PM' ? 'PM' : 'AM';
    } else {
      // fallback បើឈ្មោះថ្នាក់គ្មានលេខខាងចុង៖ ប្រើវិធីចាស់ (គិតតាមចំនួនម៉ោងសរុប)
      isDouble = total > maxSingleShiftHours;
      type = isDouble ? 'double' : 'single';
      session = isDouble ? null : 'AM';
    }
    // kind = ប្រភេទបង្ហាញ (单班/双班) តាមលេខ; type = របៀបរៀបម៉ោង (single = ១វេន, double = ពេញមួយថ្ងៃ)
    shiftMap[cls] = { type: type, kind: isDouble ? 'double' : 'single', session: session, totalHours: total };
  });
  return shiftMap;
}

/** បង្កួច Array ដោយចៃដន្យ (Fisher-Yates) — ប្រើសម្រាប់ចាយបំបែកកាលវិភាគអោយស្មើគ្នា */
function schedShuffle(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}

/**
 * ក្បួនដោះស្រាយសំខាន់៖ ចាត់ចែងតម្រូវការបង្រៀនទាំងអស់ចូលទៅក្នុង ថ្ងៃ/វេន/period
 * ដោយជៀសវាងការជាន់ម៉ោងគ្នា (គ្រូ និង ថ្នាក់)។ ត្រូវការមុខវិជ្ជាតែមួយចំនួនច្រើនដងក្នុងសប្តាហ៍
 * នឹងព្យាយាមចាយបំបែកទៅថ្ងៃផ្សេងគ្នា (មិនចង់អោយជាប់គ្នាថ្ងៃតែមួយ) ។
 */
/* =====================================================================
 * 📋 ក្បួនមុខវិជ្ជា (科目规则) — Sheet "科目规则" (អ្នកកែដោយដៃ ១ ជួរ = ១ មុខវិជ្ជា)
 *   A មុខវិជ្ជា | B វេនដែលចូលចិត្ត (AM/PM) ទន់ | C ម៉ោងទីដែលហាម (ឧ. 1 ឬ 1,4) ដាច់ខាត
 *   D ម៉ោងអតិបរមា/ថ្ងៃ/ថ្នាក់ ដាច់ខាត | E 连堂 (是 = ជាប់គ្នា ២ម៉ោង) ព្យាយាមដាក់ ហើយបើមិនបានទេ ដាក់ដាច់ពីគ្នា
 * ឈ្មោះមុខវិជ្ជា "电脑" ត្រូវនឹងទាំង "电脑 (主教)" និង "电脑 (协助)" (ដកអក្សរក្នុងវង់ក្រចកចេញ)
 * ===================================================================== */
var RULES_HEADER = ["科目 (មុខវិជ្ជា)", "首选时段 (AM/PM)", "禁止节次 (ម៉ោងទីដែលហាម ឧ. 1 ឬ 1,4)", "每班每天最多 (ម៉ោង/ថ្ងៃ/ថ្នាក់)", "连堂 (是 = ជាប់គ្នា ២ម៉ោង)", "备注 (កំណត់ចំណាំ)", "室数 (ចំនួនបន្ទប់ពិសេស)", "房间组 (ក្រុមបន្ទប់ — ទុកទទេ = ប្រើឈ្មោះមុខវិជ្ជា)"];

function subjectBase_(subj) {
  return (subj || '').toString().replace(/[\(（][^\)）]*[\)）]/g, '').trim();
}

function lookupSubjectRule_(rules, subj) {
  if (!rules || !subj) return null;
  var exact = subj.toString().trim(), base = subjectBase_(subj);
  if (Object.prototype.hasOwnProperty.call(rules, exact)) return rules[exact];
  if (Object.prototype.hasOwnProperty.call(rules, base)) return rules[base];
  return null;
}

function getOrCreateRulesSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SCHED_RULES_SHEET);
  if (sh && sh.getLastColumn() < 8) {
    // Sheet ចាស់ (មាន ៦ ជួរឈរ) → បន្ថែមក្បាលជួរ ៧-៨ សម្រាប់ក្បួនបន្ទប់ (មិនប៉ះទិន្នន័យដែលអ្នកបានបំពេញ)
    sh.getRange(1, 7, 1, 2).setValues([[RULES_HEADER[6], RULES_HEADER[7]]]).setFontWeight('bold');
    sh.setColumnWidth(7, 190); sh.setColumnWidth(8, 260);
  }
  if (!sh) {
    sh = ss.insertSheet(SCHED_RULES_SHEET);
    sh.getRange(1, 1, 1, RULES_HEADER.length).setValues([RULES_HEADER]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange(2, 6).setValue("ឧទាហរណ៍ (ជួរនេះមិនមានមុខវិជ្ជា ដូច្នេះមិនប្រើ)៖ 体育 | PM | 1 | 1 | 否    — កីឡាមិនដាក់ម៉ោងទី ១ និងមិនលើស ១ម៉ោង/ថ្ងៃ។  数学 | AM | | | 否 — គណិតចូលចិត្តវេនព្រឹក។  美术 | | | | 是 — សិល្បៈជាប់គ្នា ២ម៉ោង។  科学 | | | | 否 | | 1 | 实验室 — វិទ្យាសាស្ត្រប្រើបន្ទប់ពិសោធន៍ ១ (ក្នុងម៉ោងតែមួយមានតែ ១ ថ្នាក់)។ មុខវិជ្ជាដែលមាន 房间组 ដូចគ្នា ចែករំលែកបន្ទប់ដូចគ្នា។ 电脑 ប្រើបន្ទប់ ២ ជាលំនាំដើម (COMPUTER_ROOM_COUNT)។");
    try {
      sh.getRange(2, 2, 200, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['AM', 'PM'], true).setAllowInvalid(false).build());
      sh.getRange(2, 5, 200, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['是', '否'], true).setAllowInvalid(false).build());
    } catch (e) { /* មិនបិទផ្លូវ */ }
    sh.setColumnWidth(1, 160); sh.setColumnWidth(3, 230); sh.setColumnWidth(4, 200); sh.setColumnWidth(5, 190); sh.setColumnWidth(6, 420); sh.setColumnWidth(7, 190); sh.setColumnWidth(8, 260);
  }
  return sh;
}

/** { subjectKey: { session: 'AM'|'PM'|'', banned: {1:true,...}, maxPerDay: Number, pair: Boolean } } */
function readSubjectRules_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_RULES_SHEET);
  var rules = {};
  if (!sh || sh.getLastRow() <= 1) return rules;
  var data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    var name = r[0] ? r[0].toString().trim() : '';
    if (!name) continue;
    var session = r[1] ? r[1].toString().trim().toUpperCase() : '';
    if (session !== 'AM' && session !== 'PM') session = '';
    var banned = {};
    (r[2] === undefined || r[2] === null ? '' : r[2].toString()).split(/[^0-9]+/).forEach(function (t) {
      var p = Number(t);
      if (t && p >= 1 && p <= SCHED_PERIODS_PER_SESSION) banned[p] = true;
    });
    var maxPerDay = Math.floor(Number(r[3]) || 0);
    if (maxPerDay < 0) maxPerDay = 0;
    var pairTxt = r[4] ? r[4].toString().trim().toLowerCase() : '';
    var pair = ['是', 'y', 'yes', 'true', '1', '✓', 'បាទ', 'ចាស'].indexOf(pairTxt) !== -1;
    var roomCount = Math.floor(Number(r[6]) || 0);
    if (roomCount < 0) roomCount = 0;
    var roomGroup = r[7] ? r[7].toString().trim() : '';
    rules[name] = { session: session, banned: banned, maxPerDay: maxPerDay, pair: pair, roomCount: roomCount, roomGroup: roomGroup };
  }
  return rules;
}

/**
 * 🏫 បន្ទប់ពិសេស៖ ក្រុមបន្ទប់ (group) មួយមានចំនួនបន្ទប់ (cap) = ចំនួនថ្នាក់អតិបរមាដែលប្រើក្នុង ថ្ងៃ+វេន+ម៉ោងតែមួយ
 * - មុខវិជ្ជាដែលមាន 室数 > 0 ក្នុង 科目规则 ប្រើបន្ទប់ (ក្រុម = 房间组 ឬឈ្មោះមុខវិជ្ជា)
 * - មុខវិជ្ជាផ្សេងដែលដាក់ 房间组 ដូចគ្នា ចែករំលែកបន្ទប់ដូចគ្នា (cap = ចំនួនតូចជាងគេដែលបានប្រកាស)
 * - 电脑៖ ក្រុម "电脑" cap = COMPUTER_ROOM_COUNT លុះត្រាតែ 科目规则 កំណត់ជាផ្សេង
 */
function roomGroupCap_(rules, group, own) {
  var cap = own > 0 ? own : 0;
  Object.keys(rules).forEach(function (k) {
    var r = rules[k];
    var g = r.roomGroup || subjectBase_(k);
    if (g === group && r.roomCount > 0) cap = cap ? Math.min(cap, r.roomCount) : r.roomCount;
  });
  if (!cap && group === '电脑') cap = COMPUTER_ROOM_COUNT;
  return cap;
}

/** { group, cap } ឬ null បើមុខវិជ្ជានេះមិនប្រើបន្ទប់ពិសេស */
function roomInfoFor_(rules, subj) {
  if (!subj) return null;
  var ru = lookupSubjectRule_(rules, subj), base = subjectBase_(subj);
  var group = (ru && ru.roomGroup) ? ru.roomGroup : base;
  var own = (ru && ru.roomCount > 0) ? ru.roomCount : 0;
  var cap = roomGroupCap_(rules || {}, group, own);
  return cap > 0 ? { group: group, cap: cap } : null;
}

function runSchedulingAlgorithm(requirements, shiftMap, lockedLessons, unavailMap, subjectRules) {
  var teacherBusy = {};   // teacherFull -> Set("day-session-period")
  var classBusy = {};     // className   -> Set("day-session-period")
  var assignments = [];
  var conflicts = [];

  // 📋 ក្បួនមុខវិជ្ជា + បញ្ជីរាប់ "ថ្នាក់|មុខវិជ្ជា|ថ្ងៃ" (ធ្វើបច្ចុប្បន្នភាពរាល់ពេល push ចូល assignments)
  var rules = subjectRules || {};
  function ruleOf_(subj) { return lookupSubjectRule_(rules, subj); }
  var subjDayCnt = {};
  function dayKey_(cls, subj, day) { return cls + '|' + subjectBase_(subj) + '|' + day; }
  var _arrPush = Array.prototype.push;
  assignments.push = function (a) {
    if (a && a.subject && a.subject.toString().indexOf('协助') === -1) {
      var ck = dayKey_(a.className, a.subject, a.day);
      subjDayCnt[ck] = (subjDayCnt[ck] || 0) + 1;
    }
    return _arrPush.call(this, a);
  };

  // 🖥️ ការប្រើបន្ទប់កុំព្យូទ័រ៖ slotKey -> { className: true } (ថ្នាក់ដូចគ្នាមួយរាប់តែម្តង ទោះមាន 主教+协助)
  var roomUse = {};   // 'ក្រុមបន្ទប់|d-s-p' -> { className: true }
  var roomCache = {};
  function roomOf_(subj) {
    var key = (subj || '').toString();
    if (!roomCache.hasOwnProperty(key)) roomCache[key] = roomInfoFor_(rules, key);
    return roomCache[key];
  }
  function markRoom_(room, d, s, p, cls) { var k = room.group + '|' + d + '-' + s + '-' + p; (roomUse[k] = roomUse[k] || {})[cls] = true; }
  function roomFree_(room, d, s, p, cls) {
    var set = roomUse[room.group + '|' + d + '-' + s + '-' + p] || {};
    return !!set[cls] || Object.keys(set).length < room.cap;
  }

  // 👩‍🏫 បន្ទុកគ្រូ៖ occupancy នៃម៉ោងទី ១-៤ ក្នុងវេនមួយ (រាប់តែមេរៀនពិត មិនរាប់ម៉ោង 'U' មិនទំនេរ)
  function occ_(tSet, d, s) {
    var o = [];
    for (var p = 1; p <= SCHED_PERIODS_PER_SESSION; p++) o.push(tSet[slotKey(d, s, p)] === true);
    return o;
  }
  function gapCount_(o) {
    var first = -1, last = -1, i;
    for (i = 0; i < o.length; i++) if (o[i]) { if (first < 0) first = i; last = i; }
    if (first < 0) return 0;
    var g = 0;
    for (i = first; i <= last; i++) if (!o[i]) g++;
    return g;
  }
  function maxRun_(o) {
    var best = 0, cur = 0;
    for (var i = 0; i < o.length; i++) { cur = o[i] ? cur + 1 : 0; if (cur > best) best = cur; }
    return best;
  }
  function withPeriods_(o, periods) {
    var c = o.slice();
    periods.forEach(function (p) { c[p - 1] = true; });
    return c;
  }
  function dayLoad_(tSet, d) {
    if (TEACHER_OVERLAP_IGNORES_SESSION) return occ_(tSet, d, 'AM').filter(function (x) { return x; }).length;   // key មិនមានវេន → រាប់តែម្តង
  return occ_(tSet, d, 'AM').concat(occ_(tSet, d, 'PM')).filter(function (x) { return x; }).length;   // រាប់ទាំងព្រឹក+រសៀល
  }
  // true = បំពានច្បាប់បន្ទុកគ្រូ (ម៉ោង/ថ្ងៃ ឬ ម៉ោងជាប់គ្នា)
  function loadViolates_(tSet, d, s, periods, isComp) {
    if (TEACHER_MAX_PER_DAY_HARD && TEACHER_MAX_PER_DAY > 0 && dayLoad_(tSet, d) + periods.length > TEACHER_MAX_PER_DAY) return true;
    var maxCons = TEACHER_MAX_CONSECUTIVE;
    if (isComp && maxCons > 0) maxCons = Math.max(maxCons, COMPUTER_MAX_CONSECUTIVE);   // 🖥️ 电脑៖ ជាប់គ្នាបាន ៤ម៉ោង
    if (maxCons > 0 && maxCons < SCHED_PERIODS_PER_SESSION &&
        maxRun_(withPeriods_(occ_(tSet, d, s), periods)) > maxCons) return true;
    return false;
  }
  // ថ្លៃដើមទន់ (ទាបជាង = ល្អជាង)៖ ម៉ោងទំនេរកណ្តាលថ្ងៃដែលនឹងកើតមាន + បន្ទុកថ្ងៃនោះ (ចែកម៉ោងឲ្យស្មើគ្នា)
  function slotCost_(tSet, d, s, periods) {
    var o = occ_(tSet, d, s);
    var delta = gapCount_(withPeriods_(o, periods)) - gapCount_(o);
    var softPen = 0;
    if (tSet.__soft) periods.forEach(function (pp) { if (tSet.__soft[d + '-' + s + '-' + pp]) softPen += SOFT_AVOID_PENALTY; });
    var overPen = (!TEACHER_MAX_PER_DAY_HARD && TEACHER_MAX_PER_DAY > 0 && dayLoad_(tSet, d) + periods.length > TEACHER_MAX_PER_DAY) ? 200 : 0;   // ជៀសវាងលើសកំណត់/ថ្ងៃ បើមានជម្រើសផ្សេង
  return delta * TEACHER_GAP_WEIGHT + dayLoad_(tSet, d) + softPen + overPen;
  }

  // 🔑 *** ក្បួនថ្មី៖ គ្រូម្នាក់ក្នុង "ថ្ងៃ + ម៉ោងទី" ដូចគ្នា មានបានតែ ១ មេរៀនប៉ុណ្ណោះ (មិនគិតវេនព្រឹក/រសៀល) ***
  // ដូច្នេះ key របស់គ្រូមិនប្រើ session ទេ (ដូចថ្នាក់ដែលប្រើ classKey ស្រាប់)
  function slotKey(d, s, p) { return TEACHER_OVERLAP_IGNORES_SESSION ? (d + '-' + p) : (d + '-' + s + '-' + p); }
  // 🚫 គ្រូរវល់ ឬ មិនទំនេរ ក្នុង (ថ្ងៃ, វេន, ម៉ោងទី)?
  //    - key 'ថ្ងៃ-ម៉ោងទី'      = មានមេរៀនរួចហើយ (មិនគិតវេន)
  //    - key 'ថ្ងៃ-វេន-ម៉ោងទី'  = មិនទំនេរ តាមវេន (ព្រឹក/រសៀលកំណត់ដាច់ពីគ្នា)
  function tBusy_(set, d, s, p) { return !!((TEACHER_OVERLAP_IGNORES_SESSION && set[d + '-' + p]) || set[d + '-' + s + '-' + p]); }
  // *** ថ្នាក់មួយមិនអាចមាន ២មុខវិជ្ជា ក្នុង "ថ្ងៃ + ម៉ោងទី" ដូចគ្នា (ទោះព្រឹក ឬរសៀល) ដូចទម្រង់ 任课表 ដែលក្រឡាមួយ = ថ្ងៃ+ម៉ោងទី ***
  function classKey(d, p) { return d + '-' + p; }
  function ensureSet(map, k) { if (!map[k]) map[k] = {}; return map[k]; }
  function isChineseSubject_(subj) { return subj === '中文' || subj === '华文'; }

  // ចម្លងតម្រូវការទាំងអស់ ដោយបន្ថែម "remaining" (ចំនួនម៉ោងនៅសល់ត្រូវចាត់ចែង)
  var reqs = requirements.map(function (r) {
    return {
      teacherFull: r.teacherFull, teacherName: r.teacherName, teacherId: r.teacherId,
      subject: r.subject, className: r.className, hours: r.hours, remaining: r.hours
    };
  });

  // 🚫 ម៉ោងដែលគ្រូមិនទំនេរ៖ កក់ជាម៉ោង "រវល់" ជាមុនអ្វីទាំងអស់ ដូច្នេះអាល់ហ្គោរីតមិនដាក់មេរៀនក្នុងម៉ោងទាំងនោះទេ
  var unavailTeachers = 0;
  if (unavailMap) {
    var seenUT = {};
    reqs.forEach(function (r) {
      var u = Object.prototype.hasOwnProperty.call(unavailMap, r.teacherName) ? unavailMap[r.teacherName] : null;
      if (!u) return;
      var set = ensureSet(teacherBusy, r.teacherFull);
      Object.keys(u).forEach(function (k) { if (!set[k]) set[k] = 'U'; });   // 'U' = មិនទំនេរ តាម ថ្ងៃ-វេន-ម៉ោងទី (ព្រឹក/រសៀលដាច់ពីគ្នា; រារាំង តែមិនរាប់ជាបន្ទុក)
      if (!seenUT[r.teacherName]) { seenUT[r.teacherName] = true; unavailTeachers++; }
    });
  }

  // 🟡 ម៉ោងដែលគ្រូចង់ទំនេរ (ទន់)៖ ភ្ជាប់ទៅ set របស់គ្រូ (non-enumerable) ដើម្បីឲ្យ slotCost_ ដាក់ទណ្ឌកម្ម
  var softTeachers = 0;
  reqs.forEach(function (r) {
    var sm = Object.prototype.hasOwnProperty.call(SOFT_AVOID_MAP_ || {}, r.teacherName) ? SOFT_AVOID_MAP_[r.teacherName] : null;
    if (!sm) return;
    var set = ensureSet(teacherBusy, r.teacherFull);
    if (!set.__soft) { Object.defineProperty(set, '__soft', { value: sm, enumerable: false }); softTeachers++; }
  });

  // =====================================================================
  // 🔒 ដំណាក់កាលទី ០ — ដាក់ម៉ោងដែល "ចាក់សោ" (កំណត់ដោយដៃ) ជាមុនអ្វីទាំងអស់ ហើយកក់ម៉ោងគ្រូ/ថ្នាក់នោះ
  //    ម៉ោងទាំងនេះមិនត្រូវបានប្តូរទីតាំងទេ ហើយត្រូវដកចេញពីចំនួនម៉ោងនៅសល់របស់តម្រូវការដែលត្រូវគ្នា
  // =====================================================================
  var lockedCount = 0, lockedExtra = 0;
  var blockExtra = 0;   // ម៉ោងបន្ថែមដែល block 电脑 ២ម៉ោង កក់លើសតម្រូវការ (ឧ. តម្រូវការ ១ម៉ោង តែត្រូវកក់ block ពេញ ២ម៉ោង)
  (lockedLessons || []).forEach(function (l) {
    var match = null, anyTeacher = null;
    for (var li = 0; li < reqs.length; li++) {
      var rq = reqs[li];
      if (rq.teacherName !== l.teacherName) continue;
      if (!anyTeacher) anyTeacher = rq;
      if (rq.subject === l.subject && rq.className === l.className && rq.remaining > 0) { match = rq; break; }
    }
    var tFull = match ? match.teacherFull : (anyTeacher ? anyTeacher.teacherFull : l.teacherName);
    var tId = match ? match.teacherId : (anyTeacher ? anyTeacher.teacherId : (l.teacherId || ''));
    if (match) match.remaining -= 1; else lockedExtra++;   // លើសពីតម្រូវការក្នុង 课程安排 (រក្សាទុកតាមការជ្រើសរបស់អ្នក)
    ensureSet(teacherBusy, tFull)[slotKey(l.day, l.session, l.period)] = true;
    ensureSet(classBusy, l.className)[classKey(l.day, l.period)] = true;
    assignments.push({
      teacherFull: tFull, teacherName: l.teacherName, teacherId: tId,
      subject: l.subject, className: l.className, day: l.day, session: l.session, period: l.period, locked: true
    });
    var lroom = l.subject ? roomOf_(l.subject) : null;
    if (lroom) markRoom_(lroom, l.day, l.session, l.period, l.className);
    lockedCount++;
  });

  // =====================================================================
  // ដំណាក់កាលទី ១ — ចាត់ចែងម៉ោង "ដាច់ខាត" (Forced Slots) មុនអ្វីទាំងអស់៖
  //   - 周会 ត្រូវនៅ ថ្ងៃចន្ទ (day 0) ម៉ោងទី ១ (period 1)
  //   - 中文/华文 ត្រូវនៅ ថ្ងៃចន្ទ (day 0) ម៉ោងទី ២ (period 2) · បើជាន់ម៉ោង (គ្រូម្នាក់ ២-៣ ថ្នាក់) → រើទៅម៉ោងទី ៣ (រួចទី ៤)
  // =====================================================================
  var classNames = [];
  reqs.forEach(function (r) { if (classNames.indexOf(r.className) === -1) classNames.push(r.className); });

  // *** គ្រូបន្ទុកថ្នាក់ (班主任) នៃថ្នាក់នីមួយៗ = គ្រូដែលបង្រៀន 周会 ថ្នាក់នោះ ***
  // ក្បួន៖ ថ្ងៃចន្ទ ម៉ោងទី៣ និងទី៤ មិនអាចដាក់ម៉ោងរបស់ 班主任 ថ្នាក់ខ្លួនឯងបានទេ (ត្រូវជាគ្រូផ្សេង)
  // (ថ្ងៃចន្ទ ម៉ោងទី១ = 周会, ម៉ោងទី២ = 中文/华文 កក់ទុកជាមុន · បើគ្រូជាន់ម៉ោង 中文/华文 រើទៅម៉ោងទី៣)
  var homeroomOf = {};
  reqs.forEach(function (r) { if (r.subject === '周会') homeroomOf[r.className] = r.teacherFull; });
  // ក្បួនបន្ថែម៖ 班主任 មិនអាចបង្រៀនថ្នាក់ខ្លួនឯងលើសពី ២ ម៉ោង ក្នុង ១ ថ្ងៃ (រាប់ទាំង 周会)
  var MAX_HOMEROOM_OWN_CLASS_PER_DAY = 2;
  function isHomeroomDayFull_(req, day, adding) {
    if (!homeroomOf[req.className] || homeroomOf[req.className] !== req.teacherFull) return false;
    var count = 0;
    for (var ai = 0; ai < assignments.length; ai++) {
      var a = assignments[ai];
      if (a.className === req.className && a.teacherFull === req.teacherFull && a.day === day) count++;
    }
    return (count + adding) > MAX_HOMEROOM_OWN_CLASS_PER_DAY;
  }
  function isHomeroomMondayBlocked_(req, day, period) {
    return day === 0 && (period === 3 || period === 4) &&
           homeroomOf[req.className] && homeroomOf[req.className] === req.teacherFull;
  }

  // 🔒 ម៉ោងថ្ងៃចន្ទដែលកក់ទុកសម្រាប់ថ្នាក់នីមួយៗ៖ monHold[ថ្នាក់][ម៉ោងទី] = true
  //    (ម៉ោងទី១ = 周会 / ម៉ោងទី២ = 中文/华文) — ដំណាក់កាលក្រោយមិនដាក់មុខវិជ្ជាផ្សេងលើម៉ោងទាំងនេះទេ
  //    បើ 中文/华文 ត្រូវរើចេញពីម៉ោងទី២ (ព្រោះគ្រូជាន់ម៉ោង) ម៉ោងទី២ នឹងត្រូវដោះសោឲ្យមុខវិជ្ជាផ្សេងប្រើបាន
  var monHold = {};
  function holdMon_(cls, p) { (monHold[cls] = monHold[cls] || {})[p] = true; }
  function releaseMon_(cls, p) { if (monHold[cls]) delete monHold[cls][p]; }
  function isMonHeld_(cls, p) { return !!(monHold[cls] && monHold[cls][p]); }
  function sessionsOfClass_(cls) {
    var shift = shiftMap[cls] || { type: 'single', session: 'AM' };
    return shift.type === 'double' ? ['AM', 'PM'] : [shift.session || 'AM'];
  }

  // ព្យាយាមដាក់មេរៀនមួយ (周会 ឬ 中文/华文) ក្នុងថ្ងៃចន្ទ តាមលំដាប់ម៉ោងទីដែលអនុញ្ញាត (preferred ជាមុន រួចបន្ទាប់បន្សំ)
  // - ម៉ោងទីដែលគ្រូជាន់ (គ្រូរវល់/មិនទំនេរ) ឬ ថ្នាក់មានមេរៀនរួច → រំលង ទៅម៉ោងបន្ទាប់
  // - ក្បួន 班主任 (ម៉ោង ៣-៤ ថ្ងៃចន្ទ មិនអាចជាថ្នាក់ខ្លួន / អតិបរមា ២ម៉ោង/ថ្ងៃ) នៅតែគោរព
  // ត្រឡប់ម៉ោងទីដែលបានដាក់ ឬ 0 បើដាក់មិនបាន (នៅសល់ទៅដំណាក់កាលទី ២)
  // 📌 ហត្ថលេខាវេនរបស់ថ្នាក់ (ប្រើប្រៀបធៀប 单班/双班 និងវេន AM/PM)
  function shiftSig_(cls) {
    var sh = shiftMap[cls] || { type: 'single', session: 'AM' };
    return sh.type + ':' + (sh.type === 'double' ? '' : (sh.session || 'AM'));
  }
  // ✅ 周会 ដាច់ខាតនៅថ្ងៃចន្ទ ម៉ោងទី ១៖ បើគ្រូជា 班主任 ច្រើនថ្នាក់ ហើយថ្នាក់ទាំងនោះនៅ "វេនខុសគ្នា" (ឧ. 单班 ១ + 双班 ១)
  //    ម៉ោងទី ១ ដែលគ្រូរវល់ មកពី 周会 ថ្នាក់ផ្សេងប៉ុណ្ណោះ → អនុញ្ញាតឲ្យ 周会 ថ្នាក់នេះនៅម៉ោងទី ១ ដែរ (មិនរើទៅម៉ោងទី ២)
  //    មិនអនុញ្ញាតបើ៖ គ្រូមិនទំនេរ (U) / មានមេរៀនផ្សេងក្រៅពី 周会 / ថ្នាក់ទាំងពីរនៅវេនដូចគ្នា (ជាន់ម៉ោងពិតប្រាកដ)
  var ZHOUHUI_FORCE_PERIOD1 = true;
  function zhouhuiShareOk_(req, cls, mainSession) {
    if (!ZHOUHUI_FORCE_PERIOD1 || req.subject !== '周会') return false;
    var tSet = ensureSet(teacherBusy, req.teacherFull);
    if (tSet[0 + '-' + mainSession + '-' + 1]) return false;      // 'U' = គ្រូមិនទំនេរ
    var found = false, mySig = shiftSig_(cls);
    for (var ai = 0; ai < assignments.length; ai++) {
      var a = assignments[ai];
      if (a.teacherFull !== req.teacherFull || a.day !== 0 || a.period !== 1) continue;
      if (a.subject !== '周会' || a.className === cls || shiftSig_(a.className) === mySig) return false;
      found = true;
    }
    return found;
  }
  function placeMondayFixed_(req, cls, periods, isHold) {
    var sessions = sessionsOfClass_(cls), mainSession = sessions[0];
    var tSet = ensureSet(teacherBusy, req.teacherFull), cSet = ensureSet(classBusy, cls);
    for (var pi = 0; pi < periods.length; pi++) {
      var P = periods[pi];
      if (cSet[classKey(0, P)]) continue;
      if (tBusy_(tSet, 0, mainSession, P) && !(P === 1 && zhouhuiShareOk_(req, cls, mainSession))) continue;
      if (P > 2) {   // ម៉ោងបន្ទាប់បន្សំ (៣-៤) ត្រូវពិនិត្យក្បួនបន្ថែម
        if (isHomeroomMondayBlocked_(req, 0, P) || isHomeroomDayFull_(req, 0, 1)) continue;
        if (loadViolates_(tSet, 0, mainSession, [P])) continue;
      }
      tSet[slotKey(0, mainSession, P)] = true; cSet[classKey(0, P)] = true;
      req.remaining -= 1;
      assignments.push({
        teacherFull: req.teacherFull, teacherName: req.teacherName, teacherId: req.teacherId,
        subject: req.subject, className: cls, day: 0, session: mainSession, period: P
      });
      return P;
    }
    return 0;
  }

  // --- 1a) 周会 → ថ្ងៃចន្ទ ម៉ោងទី១ (ដាច់ខាត · បើគ្រូជាន់គ្នា ទើបរើទៅម៉ោងទី២/៣/៤) ---
  classNames.forEach(function (cls) {
    var zhouhuiReq = reqs.filter(function (r) { return r.className === cls && r.subject === '周会' && r.remaining > 0; })[0];
    if (!zhouhuiReq) return;
    holdMon_(cls, 1);
    var pz = placeMondayFixed_(zhouhuiReq, cls, [1, 2, 3, 4], true);
    if (pz !== 1) releaseMon_(cls, 1);          // ម៉ោងទី១ មិនបានជា 周会 → ដោះសោ
    if (pz === 2) holdMon_(cls, 2);             // 周会 រើមកម៉ោងទី២ → កក់ម៉ោងទី២ (中文 នឹងរើទៅម៉ោងទី៣)
  });

  // --- 1b) 中文/华文 → ថ្ងៃចន្ទ ម៉ោងទី២ (preferred) · បើគ្រូជាន់ម៉ោង (ឧ. គ្រូម្នាក់បង្រៀន ២-៣ ថ្នាក់ 单班/双班)
  //          → រើទៅម៉ោងទី៣ រួចម៉ោងទី៤ ដើម្បីកុំឲ្យជាន់គ្នា ---
  classNames.forEach(function (cls) {
    var chineseReq = reqs.filter(function (r) { return r.className === cls && isChineseSubject_(r.subject) && r.remaining > 0; })[0];
    if (!chineseReq) return;
    var held2 = isMonHeld_(cls, 2);   // ម៉ោងទី២ ត្រូវ 周会 យករួចហើយ?
    var order = held2 ? [3, 4] : [2, 3, 4];
    var pc = placeMondayFixed_(chineseReq, cls, order, false);
    if (pc === 2) holdMon_(cls, 2);
    else if (!held2) releaseMon_(cls, 2);   // 中文/华文 មិនបាននៅម៉ោងទី២ → ដោះសោម៉ោងទី២ ឲ្យមុខវិជ្ជាផ្សេង
  });

  // =====================================================================
  // ដំណាក់កាលទី ១b — 中学部៖ 美术 + 体育 ដាក់ម៉ោងទី ៤ ដាច់ខាត ហើយចែករំលែកកន្លែងតែមួយ (隔周)
  //   ១ ម៉ោង 美术 + ១ ម៉ោង 体育 → ១ កន្លែង (ថ្ងៃ + ម៉ោងទី ៤) · គ្រូទាំង ២ ត្រូវទំនេរក្នុងកន្លែងនោះ
  //   ម៉ោងលើស (បើចំនួនមិនស្មើគ្នា) → ដាក់ម៉ោងទី ៤ ដាច់ដោយឡែក · ដាក់មិនបាន = conflict (មិនផ្លាស់ទៅម៉ោងផ្សេង)
  // =====================================================================
  var altPairs = 0, altSplit = 0;
  function findAltSlot_(members, cls, sessions, usedDays) {
    var P = ALT_WEEK_PERIOD, cSet = ensureSet(classBusy, cls);
    var cands = [];
    sessions.forEach(function (sess) { for (var d = 0; d < SCHED_DAYS.length; d++) cands.push({ day: d, session: sess }); });
    schedShuffle(cands);
    var best = null, bestCost = Infinity;
    for (var pass = 0; pass < 2; pass++) {   // pass 0 = ចង់បានថ្ងៃថ្មី (ចាយបំបែក) / pass 1 = អនុញ្ញាតថ្ងៃដដែល
      cands.forEach(function (c) {
        if (pass === 0 && usedDays[c.day]) return;
        if (cSet[classKey(c.day, P)]) return;
        var ok = true, cost = 0;
        for (var mi = 0; mi < members.length && ok; mi++) {
          var m = members[mi], tSet = ensureSet(teacherBusy, m.teacherFull);
          if (tBusy_(tSet, c.day, c.session, P)) { ok = false; break; }
          if (isHomeroomMondayBlocked_(m, c.day, P) || isHomeroomDayFull_(m, c.day, 1)) { ok = false; break; }
          if (loadViolates_(tSet, c.day, c.session, [P])) { ok = false; break; }
          var room = roomOf_(m.subject);
          if (room && !roomFree_(room, c.day, c.session, P, cls)) { ok = false; break; }
          var ru = ruleOf_(m.subject);
          if (ru && ru.maxPerDay > 0 && (subjDayCnt[dayKey_(cls, m.subject, c.day)] || 0) >= ru.maxPerDay) { ok = false; break; }
          cost += slotCost_(tSet, c.day, c.session, [P]);
          if (ru && ru.session && c.session !== ru.session) cost += RULE_SESSION_PENALTY;
        }
        if (ok && cost < bestCost) { bestCost = cost; best = c; }
      });
      if (best) break;
    }
    return best;
  }
  function commitAlt_(members, cls, slot) {
    var P = ALT_WEEK_PERIOD;
    ensureSet(classBusy, cls)[classKey(slot.day, P)] = true;
    members.forEach(function (m) {
      ensureSet(teacherBusy, m.teacherFull)[slotKey(slot.day, slot.session, P)] = true;
      var room = roomOf_(m.subject);
      if (room) markRoom_(room, slot.day, slot.session, P, cls);
      assignments.push({
        teacherFull: m.teacherFull, teacherName: m.teacherName, teacherId: m.teacherId,
        subject: m.subject, className: cls, day: slot.day, session: slot.session, period: P
      });
      m.remaining -= 1;
    });
  }
  if (ALT_WEEK_ENABLED) {
    classNames.forEach(function (cls) {
      if (!isMiddleSchoolClass_(cls)) return;
      var shiftA = shiftMap[cls] || { type: 'single', session: 'AM' };
      var sessionsA = shiftA.type === 'double' ? ['AM', 'PM'] : [shiftA.session || 'AM'];
      var arts = reqs.filter(function (r) { return r.className === cls && altSubjectIndex_(r.subject) === 0 && r.remaining > 0; });
      var pes = reqs.filter(function (r) { return r.className === cls && altSubjectIndex_(r.subject) === 1 && r.remaining > 0; });
      if (!arts.length && !pes.length) return;
      var usedDaysA = {};
      function firstLeft_(list) { for (var i = 0; i < list.length; i++) if (list[i].remaining > 0) return list[i]; return null; }
      // (១) ដាក់ជាគូ ២ មុខវិជ្ជា ក្នុងកន្លែងតែមួយ
      while (true) {
        var a = firstLeft_(arts), b = firstLeft_(pes);
        if (!a || !b) break;
        var slotP = findAltSlot_([a, b], cls, sessionsA, usedDaysA);
        if (!slotP) break;
        commitAlt_([a, b], cls, slotP);
        usedDaysA[slotP.day] = true;
        altPairs++;
      }
      // (២) ម៉ោងដែលនៅសល់ (ចំនួនមិនស្មើគ្នា ឬរកកន្លែងជាគូមិនបាន) → ម៉ោងទី ៤ ដាច់ដោយឡែក
      arts.concat(pes).forEach(function (m) {
        while (m.remaining > 0) {
          var slotS = findAltSlot_([m], cls, sessionsA, usedDaysA);
          if (!slotS) break;
          commitAlt_([m], cls, slotS);
          usedDaysA[slotS.day] = true;
          altSplit++;
        }
      });
      // (៣) ដាក់មិនបានទាំងស្រុង → រាយការណ៍ជា conflict (មិនផ្លាស់ទៅម៉ោង ១-៣ ទេ)
      arts.concat(pes).forEach(function (m) {
        var hi = m.hours - m.remaining;
        while (m.remaining > 0) { hi++; conflicts.push({ req: m, hourIndex: hi }); m.remaining--; }
      });
    });
  }

  // =====================================================================
  // ដំណាក់កាលទី ១c — ចាត់ចែងមុខវិជ្ជា 电脑 ជាមុនគេ៖ ត្រូវតែជាប់គ្នា ២ម៉ោង តែម្ដង
  //   ក្នុងវេន/ថ្ងៃតែមួយ ដោយប្រើតែ block ម៉ោងទី ១&២ ឬ ម៉ោងទី ៣&៤ ប៉ុណ្ណោះ
  //   (មិនអនុញ្ញាតអោយដាច់ដោយឡែក ឬជាប់គ្នាបែប ២&៣ ទេ)
  // =====================================================================
  function isComputerSubject_(subj) { return !!subj && subj.toString().indexOf('电脑') !== -1; }
  function isAssistantReq_(r) { return !!r.subject && r.subject.toString().indexOf('协助') !== -1; }
  var COMPUTER_PAIR_BLOCKS = [[1, 2], [3, 4]];
  // 🖥️ រាប់ចំនួន block 电脑 (ថ្នាក់) របស់គ្រូម្នាក់ៗ ក្នុង ១ ថ្ងៃ (主教 + 协助 រាប់រួមគ្នា)
  var compDayBlocks = {};
  function compDayFull_(t, d) { return COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY > 0 && (compDayBlocks[t + '|' + d] || 0) >= COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY; }
  function compDayAdd_(t, d) { compDayBlocks[t + '|' + d] = (compDayBlocks[t + '|' + d] || 0) + 1; }

  function isPairRule_(subj) { var ru = ruleOf_(subj); return !!(ru && ru.pair); }
  // 电脑 (ជាប់បន្ទប់ + block ២ម៉ោងដាច់ខាត) និងមុខវិជ្ជាដែលមាន 连堂=是 ក្នុង 科目规则 (ព្យាយាមដាក់ជា block ២ម៉ោង)
  var computerReqs = reqs.filter(function (r) { return r.remaining > 0 && (isComputerSubject_(r.subject) || isPairRule_(r.subject)); });
  schedShuffle(computerReqs);
  // 主教 ចាត់ចែងមុន ហើយ 协助 ចូលរួមក្នុង block របស់ 主教 ថ្នាក់តែមួយ
  var classComputerBlocks = {};   // className -> [{day, session, p1, p2}] block ដែល 主教 បានកក់
  // 协助 តាមថ្នាក់៖ 主教 ត្រូវជ្រើស block ដែល 协助 ទំនេរ ហើយកក់ 协助 ក្នុង block នោះភ្លាម (កុំឲ្យ conflict ពេលក្រោយ)
  var assistantsOfClass = {};
  reqs.forEach(function (r) {
    if (r.remaining > 0 && isComputerSubject_(r.subject) && isAssistantReq_(r)) (assistantsOfClass[r.className] = assistantsOfClass[r.className] || []).push(r);
  });
  function assistantFreeAt_(a, d, s, p1, p2) {
    if ((a.sharedBlocks || 0) >= Math.ceil(a.hours / 2)) return true;   // 协助 នេះបានចូលគ្រប់ block ដែលត្រូវការរួចហើយ
    var aSet = ensureSet(teacherBusy, a.teacherFull);
    if (tBusy_(aSet, d, s, p1) || tBusy_(aSet, d, s, p2)) return false;
    if (isHomeroomDayFull_(a, d, 2) || isHomeroomMondayBlocked_(a, d, p1)) return false;
    if (compDayFull_(a.teacherFull, d)) return false;   // 🖥️ គ្រូ 协助 បង្រៀន 电脑 គ្រប់ ២ ថ្នាក់ក្នុងថ្ងៃនេះហើយ
    return !loadViolates_(aSet, d, s, [p1, p2], true);
  }

  function placeComputerReq_(req) {
    var isMainComp = isComputerSubject_(req.subject) && !isAssistantReq_(req);
    var assistList = (isMainComp && COMPUTER_ASSISTANT_SHARES_BLOCK) ? (assistantsOfClass[req.className] || []) : [];
    var isComp = isComputerSubject_(req.subject);
    var rule = ruleOf_(req.subject);
    var room = roomOf_(req.subject);
    var shift = shiftMap[req.className] || { type: 'single', session: 'AM' };
    var sessions = shift.type === 'double' ? ['AM', 'PM'] : [shift.session || 'AM'];

    var tSet = ensureSet(teacherBusy, req.teacherFull);
    var cSet = ensureSet(classBusy, req.className);
    var usedDays = {};

    // បង្កើត candidate "គូ period" ទាំងអស់ (ថ្ងៃ + វេន + block ២ម៉ោងជាប់គ្នា)
    var pairSlots = [];
    sessions.forEach(function (sess) {
      for (var d = 0; d < SCHED_DAYS.length; d++) {
        COMPUTER_PAIR_BLOCKS.forEach(function (block) {
          // ថ្ងៃចន្ទ ម៉ោងទី១-២ ត្រូវបានកក់ទុករួច (周会/中文) សម្រាប់រាល់ថ្នាក់
          if (d === 0 && block[0] === 1 && (isMonHeld_(req.className, 1) || isMonHeld_(req.className, 2))) return;
          if (isHomeroomMondayBlocked_(req, d, block[0])) return; // 班主任 ថ្នាក់ខ្លួនឯង មិនអាចនៅថ្ងៃចន្ទ ម៉ោង៣-៤
          if (rule && (rule.banned[block[0]] || rule.banned[block[1]])) return;   // 📋 ម៉ោងទីដែលហាម
          pairSlots.push({ day: d, session: sess, p1: block[0], p2: block[1] });
        });
      }
    });
    schedShuffle(pairSlots);

    // *** សំខាន់៖ ទោះបីជាកំណត់ត្រាមានតែ ១ម៉ោង (ឧ. 电脑 (协助)) ក៏ដោយ ក៏ត្រូវការកន្លែងពេញ
    // ២ម៉ោងជាប់គ្នាដដែល ព្រោះជាការបង្រៀនរួមគ្នាក្នុងសម័យបង្រៀនតែមួយ (ជាមួយ主教/协助 ជាដៃគូគ្នា)។
    // ដូច្នេះមិនប្រើ floor() ទេ តែប្រើ ceil() ដើម្បីធានាថា ១ម៉ោង ក៏ត្រូវការ block ពេញមួយ (២ម៉ោង) ដែរ
    // ហើយមិនដែលបានទុកសល់ជាម៉ោងតែមួយ (isolated single period) ជាដាច់ខាត។
    // 电脑៖ ceil (១ម៉ោង ក៏ត្រូវ block ពេញ) / មុខវិជ្ជាផ្សេង (连堂)៖ floor — ម៉ោងសេសដែលសល់ទៅដាក់ដាច់ក្នុងដំណាក់កាលទី ២
    var blocksNeeded = req.remaining > 0 ? (isComp ? Math.ceil(req.remaining / 2) : Math.floor(req.remaining / 2)) : 0;
    var startRemaining = req.remaining;   // ម៉ោងដើមមុនចាត់ចែង — ប្រើរាប់ conflict ឲ្យត្រឹមត្រូវ

    for (var pIdx = 0; pIdx < blocksNeeded; pIdx++) {
      var chosen = null;
      // pass 0: ចង់បានថ្ងៃថ្មី (ចាយបំបែក) / pass 1: អនុញ្ញាតអោយប្រើថ្ងៃដដែល
      for (var pass = 0; pass < 3 && !chosen; pass++) {   // pass 2 = បន្ធូរលក្ខខណ្ឌ 协助 (ជៀសវាងមិនអាចដាក់ 主教 បាន)
        var bestPairCost = Infinity;
        for (var i = 0; i < pairSlots.length; i++) {
          var slot = pairSlots[i];
          var pairPref = periodCost_(req.subject, slot.p1) + periodCost_(req.subject, slot.p2);   // ⏰ អាទិភាពម៉ោងទី (ប្រើជាមួយ 连堂)
          if (pass === 0 && (usedDays[slot.day] || pairPref / 2 >= PERIOD_PREF_SKIP_NEWDAY)) continue;
          if (pass < 2 && assistList.length && !assistList.every(function (a) { return assistantFreeAt_(a, slot.day, slot.session, slot.p1, slot.p2); })) continue;
          var k1 = slotKey(slot.day, slot.session, slot.p1);
          var k2 = slotKey(slot.day, slot.session, slot.p2);
          if (isHomeroomDayFull_(req, slot.day, 2)) continue;
          if (isComp && compDayFull_(req.teacherFull, slot.day)) continue;   // 🖥️ គ្រូនេះបង្រៀន 电脑 គ្រប់ ២ ថ្នាក់ក្នុងថ្ងៃនេះហើយ
          if (room && (!roomFree_(room, slot.day, slot.session, slot.p1, req.className) || !roomFree_(room, slot.day, slot.session, slot.p2, req.className))) continue;   // 🏫 បន្ទប់ពេញ
          if (rule && rule.maxPerDay >= 2 && (subjDayCnt[dayKey_(req.className, req.subject, slot.day)] || 0) + 2 > rule.maxPerDay) continue;   // 📋 អតិបរមា/ថ្ងៃ   // បន្ទប់កុំព្យូទ័រពេញ
          if (tBusy_(tSet, slot.day, slot.session, slot.p1) || tBusy_(tSet, slot.day, slot.session, slot.p2) || cSet[classKey(slot.day, slot.p1)] || cSet[classKey(slot.day, slot.p2)]) continue;
          if (loadViolates_(tSet, slot.day, slot.session, [slot.p1, slot.p2], isComp)) continue;   // បន្ទុកគ្រូលើស
          var pc = slotCost_(tSet, slot.day, slot.session, [slot.p1, slot.p2]) + pairPref;
          if (rule && rule.session && slot.session !== rule.session) pc += RULE_SESSION_PENALTY;   // 📋 វេនដែលចូលចិត្ត
          if (pc < bestPairCost) { bestPairCost = pc; chosen = slot; }
        }
      }
      if (chosen) {
        var kk1 = slotKey(chosen.day, chosen.session, chosen.p1);
        var kk2 = slotKey(chosen.day, chosen.session, chosen.p2);
        tSet[kk1] = true; cSet[classKey(chosen.day, chosen.p1)] = true;
        tSet[kk2] = true; cSet[classKey(chosen.day, chosen.p2)] = true;
        if (room) { markRoom_(room, chosen.day, chosen.session, chosen.p1, req.className); markRoom_(room, chosen.day, chosen.session, chosen.p2, req.className); }
        usedDays[chosen.day] = true;
        if (isComp) compDayAdd_(req.teacherFull, chosen.day);
        if (isComp && !isAssistantReq_(req)) { (classComputerBlocks[req.className] = classComputerBlocks[req.className] || []).push(chosen); }
        // កក់ 协助 ក្នុង block នេះភ្លាម (បើគាត់ទំនេរ និងនៅត្រូវការ block)
        assistList.forEach(function (a) {
          if ((a.sharedBlocks || 0) >= Math.ceil(a.hours / 2)) return;
          if (!assistantFreeAt_(a, chosen.day, chosen.session, chosen.p1, chosen.p2)) return;
          var aSet2 = ensureSet(teacherBusy, a.teacherFull);
          compDayAdd_(a.teacherFull, chosen.day);
          aSet2[slotKey(chosen.day, chosen.session, chosen.p1)] = true;
          aSet2[slotKey(chosen.day, chosen.session, chosen.p2)] = true;
          [chosen.p1, chosen.p2].forEach(function (pp) {
            assignments.push({ teacherFull: a.teacherFull, teacherName: a.teacherName, teacherId: a.teacherId,
              subject: a.subject, className: a.className, day: chosen.day, session: chosen.session, period: pp });
          });
          a.sharedBlocks = (a.sharedBlocks || 0) + 1;
          blockExtra += Math.max(0, 2 - a.remaining);
          a.remaining = Math.max(0, a.remaining - 2);
        });
        assignments.push({
          teacherFull: req.teacherFull, teacherName: req.teacherName, teacherId: req.teacherId,
          subject: req.subject, className: req.className,
          day: chosen.day, session: chosen.session, period: chosen.p1
        });
        assignments.push({
          teacherFull: req.teacherFull, teacherName: req.teacherName, teacherId: req.teacherId,
          subject: req.subject, className: req.className,
          day: chosen.day, session: chosen.session, period: chosen.p2
        });
        blockExtra += Math.max(0, 2 - req.remaining);
        req.remaining = Math.max(0, req.remaining - 2);
      } else {
        // រាប់តែម៉ោងដែលតម្រូវការពិតមិនទាន់បានដាក់ (block ចុងក្រោយអាចត្រូវការត្រឹម ១ ម៉ោង)
        // 电脑៖ រាយការណ៍ជា conflict / មុខវិជ្ជា 连堂 ផ្សេង៖ មិនទាន់ conflict — ម៉ោងនៅសល់ទៅដាក់ដាច់ពីគ្នាក្នុងដំណាក់កាលទី ២
        if (isComp) {
          var hoursInBlock = Math.min(2, startRemaining - pIdx * 2);
          for (var hb = 1; hb <= hoursInBlock; hb++) {
            conflicts.push({ req: req, hourIndex: pIdx * 2 + hb });
          }
        }
      }
    }
  }

  // 协助 ចូលរួមក្នុង block ដែល 主教 ថ្នាក់តែមួយបានកក់ (គ្រូ 协助 ជាប់រវល់ ២ម៉ោងនោះ តែថ្នាក់មិនត្រូវកក់ម៉ោងបន្ថែមទេ)
  function placeAssistantShared_(req) {
    var blocks = classComputerBlocks[req.className].slice();
    schedShuffle(blocks);
    var tSet = ensureSet(teacherBusy, req.teacherFull);
    var startRemaining = req.remaining;
    var blocksNeeded = Math.ceil(req.remaining / 2);
    var usedBlocks = {};
    for (var b = 0; b < blocksNeeded; b++) {
      var picked = null, pickedBid = null, bestAC = Infinity;
      for (var i = 0; i < blocks.length; i++) {
        var bl = blocks[i];
        var bid = bl.day + '-' + bl.session + '-' + bl.p1;
        if (usedBlocks[bid]) continue;
        if (isHomeroomDayFull_(req, bl.day, 2) || isHomeroomMondayBlocked_(req, bl.day, bl.p1)) continue;
        if (compDayFull_(req.teacherFull, bl.day)) continue;   // 🖥️ អតិបរមា ២ ថ្នាក់ 电脑/ថ្ងៃ
        if (tBusy_(tSet, bl.day, bl.session, bl.p1) || tBusy_(tSet, bl.day, bl.session, bl.p2)) continue;
        if (loadViolates_(tSet, bl.day, bl.session, [bl.p1, bl.p2], true)) continue;
        var ac = slotCost_(tSet, bl.day, bl.session, [bl.p1, bl.p2]);
        if (ac < bestAC) { bestAC = ac; picked = bl; pickedBid = bid; }
      }
      if (picked) {
        usedBlocks[pickedBid] = true;
        compDayAdd_(req.teacherFull, picked.day);
        tSet[slotKey(picked.day, picked.session, picked.p1)] = true;
        tSet[slotKey(picked.day, picked.session, picked.p2)] = true;
        [picked.p1, picked.p2].forEach(function (pp) {
          assignments.push({
            teacherFull: req.teacherFull, teacherName: req.teacherName, teacherId: req.teacherId,
            subject: req.subject, className: req.className, day: picked.day, session: picked.session, period: pp
          });
        });
        blockExtra += Math.max(0, 2 - req.remaining);
        req.remaining = Math.max(0, req.remaining - 2);
      } else {
        var hrsInBlock = Math.min(2, startRemaining - b * 2);
        for (var hb2 = 1; hb2 <= hrsInBlock; hb2++) conflicts.push({ req: req, hourIndex: b * 2 + hb2 });
      }
    }
  }

  computerReqs.filter(function (r) { return !isAssistantReq_(r); }).forEach(placeComputerReq_);
  computerReqs.filter(isAssistantReq_).forEach(function (req) {
    if (req.remaining <= 0) return;   // បានចូល block របស់ 主教 រួចហើយ
    if (COMPUTER_ASSISTANT_SHARES_BLOCK && classComputerBlocks[req.className] && classComputerBlocks[req.className].length) {
      placeAssistantShared_(req);
    } else {
      placeComputerReq_(req);   // ថ្នាក់នេះគ្មាន 主教 ក្នុងទិន្នន័យ → ចាត់ចែងដោយឡែក ដូចមុន
    }
  });

  // =====================================================================
  // ដំណាក់កាលទី ២ — ចាត់ចែងម៉ោងនៅសល់ តាមក្បួនដើម (CSP greedy)
  //   - ថ្ងៃចន្ទ ម៉ោងទី១ និង ទី២ ត្រូវបានកក់ទុករួច (ដកចេញពី candidate slots)
  //   - 中文/华文 ដែលនៅសល់៖ ព្យាយាមផ្តល់អាទិភាព ម៉ោងទី១ ចាប់ពីថ្ងៃអង្គារ (day 1) ដល់សៅរ៍ បើអាច
  //   - 电脑 ត្រូវបានចាត់ចែងរួចរាល់ហើយក្នុងដំណាក់កាលទី ១c ខាងលើ (មិនត្រូវឆ្លងកាត់ត្រង់នេះទៀត)
  // =====================================================================
  var pending = reqs.filter(function (r) { return r.remaining > 0 && !isComputerSubject_(r.subject); });
  schedShuffle(pending);
  // តម្រូវការមានម៉ោងច្រើនត្រូវចាត់ចែងមុន (ចំណេះមូលដ្ឋាន CSP៖ constrained-first)
  // 🎯 ចាត់ចែងគូ (គ្រូ × ថ្នាក់) ដែល "តឹងបំផុត" មុន (គ្រូពេញវេន ឬ ថ្នាក់ជិតពេញ) — មិនមែនមើលតែចំនួនម៉ោងនៅសល់ទេ
  var _capShift = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION;
  var _tSessLoad = {};
  reqs.forEach(function (r) {
    var sh = shiftMap[r.className] || { type: 'single', session: 'AM' };
    var key = r.teacherFull + '|' + (sh.type === 'double' ? 'X' : (sh.session || 'AM'));
    _tSessLoad[key] = (_tSessLoad[key] || 0) + r.hours;
  });
  function tightness_(r) {
    var sh = shiftMap[r.className] || { type: 'single', session: 'AM' };
    var tl = _tSessLoad[r.teacherFull + '|' + (sh.type === 'double' ? 'X' : (sh.session || 'AM'))] || 0;
    var cl = sh.totalHours || 0;
    return Math.max(tl / _capShift, cl / _capShift);
  }
  pending.sort(function (a, b) {
    var ta = tightness_(a), tb = tightness_(b);
    if (Math.abs(ta - tb) > 0.04) return tb - ta;
    return b.remaining - a.remaining;
  });

  pending.forEach(function (req) {
    var shift = shiftMap[req.className] || { type: 'single', session: 'AM' };
    var sessions = shift.type === 'double' ? ['AM', 'PM'] : [shift.session || 'AM'];

    // បង្កើត Candidate Slot ទាំងអស់ - ថ្ងៃប្រែប្រួលមុនគេ ដើម្បីអោយចាយបំបែកតាមថ្ងៃ
    var allSlots = [];
    for (var p = 1; p <= SCHED_PERIODS_PER_SESSION; p++) {
      sessions.forEach(function (sess) {
        for (var d = 0; d < SCHED_DAYS.length; d++) {
          // ថ្ងៃចន្ទ ម៉ោងទី១ (周会) និង ម៉ោងទី២ (中文/华文) ត្រូវបានកក់ទុករួច សម្រាប់រាល់ថ្នាក់
          if (d === 0 && isMonHeld_(req.className, p)) continue;
          if (isHomeroomMondayBlocked_(req, d, p)) continue; // 班主任 ថ្នាក់ខ្លួនឯង មិនអាចនៅថ្ងៃចន្ទ ម៉ោង៣-៤
          allSlots.push({ day: d, session: sess, period: p });
        }
      });
    }
    schedShuffle(allSlots);

    // អាទិភាពសម្រាប់ 中文/华文 ដែលនៅសល់៖ ចង់បាន ម៉ោងទី១ ចាប់ពីថ្ងៃអង្គារ (day 1) ដល់ថ្ងៃសៅរ៍ (day 5) បើអាច
    if (isChineseSubject_(req.subject)) {
      allSlots.sort(function (a, b) {
        function score(s) { return (s.period === 1 && s.day >= 1) ? 0 : 1; }
        return score(a) - score(b);
      });
    }

    var usedDays = {};
    var tSet = ensureSet(teacherBusy, req.teacherFull);
    var cSet = ensureSet(classBusy, req.className);
    var rule2 = ruleOf_(req.subject);
    var room2 = roomOf_(req.subject);

    for (var h = 0; h < req.remaining; h++) {
      var chosen = null;
      // pass 0: ចង់បានថ្ងៃថ្មី (មិនធ្លាប់ប្រើសម្រាប់តម្រូវការនេះ) / pass 1: អនុញ្ញាតអោយប្រើថ្ងៃដដែល
      var isCh = isChineseSubject_(req.subject);
      for (var pass = 0; pass < 2 && !chosen; pass++) {
        var bestCost = Infinity;
        for (var i = 0; i < allSlots.length; i++) {
          var slot = allSlots[i];
          var pcost = periodCost_(req.subject, slot.period);   // ⏰ អាទិភាពម៉ោងទី
          if (pass === 0 && (usedDays[slot.day] || pcost >= PERIOD_PREF_SKIP_NEWDAY)) continue;
          var k = slotKey(slot.day, slot.session, slot.period);
          if (isHomeroomDayFull_(req, slot.day, 1)) continue;
          if (tBusy_(tSet, slot.day, slot.session, slot.period) || cSet[classKey(slot.day, slot.period)]) continue;
          if (loadViolates_(tSet, slot.day, slot.session, [slot.period])) continue;   // បន្ទុកគ្រូលើស
          if (room2 && !roomFree_(room2, slot.day, slot.session, slot.period, req.className)) continue;   // 🏫 បន្ទប់ពេញ
          if (rule2) {
            if (rule2.banned[slot.period]) continue;   // 📋 ម៉ោងទីដែលហាម
            if (rule2.maxPerDay > 0 && (subjDayCnt[dayKey_(req.className, req.subject, slot.day)] || 0) >= rule2.maxPerDay) continue;   // 📋 អតិបរមា/ថ្ងៃ
          }
          var cost = slotCost_(tSet, slot.day, slot.session, [slot.period]) + pcost;
          if (rule2 && rule2.session && slot.session !== rule2.session) cost += RULE_SESSION_PENALTY;   // 📋 វេនដែលចូលចិត្ត
          if (isCh && !(slot.period === 1 && slot.day >= 1)) cost += 1000;            // 中文/华文 ចូលចិត្តម៉ោងទី១ ចាប់ពីថ្ងៃអង្គារ
          if (cost < bestCost) { bestCost = cost; chosen = slot; }
        }
      }
      if (chosen) {
        var k2 = slotKey(chosen.day, chosen.session, chosen.period);
        tSet[k2] = true;
        cSet[classKey(chosen.day, chosen.period)] = true;
        usedDays[chosen.day] = true;
        if (room2) markRoom_(room2, chosen.day, chosen.session, chosen.period, req.className);
        assignments.push({
          teacherFull: req.teacherFull, teacherName: req.teacherName, teacherId: req.teacherId,
          subject: req.subject, className: req.className,
          day: chosen.day, session: chosen.session, period: chosen.period
        });
      } else {
        conflicts.push({ req: req, hourIndex: h + 1 });
      }
    }
  });

  // =====================================================================
  // 🔧 ដំណាក់កាលទី ២b — REPAIR (ejection chain)
  //   Greedy ដាក់ម៉ោងមួយម្តងៗ ហើយមិនដែលត្រឡប់មកកែ → ក្រឡាទំនេររបស់ថ្នាក់ និងគ្រូ \"មិនត្រូវគ្នា\" (ឧ. ថ្នាក់ទំនេរ ៤ ក្រឡា តែគ្រូរវល់ទាំង ៤)
  //   វិធី៖ ជ្រើសក្រឡាមួយដែលមានមេរៀនរារាំង (≤ ២) → រើមេរៀនរារាំងនោះទៅក្រឡាផ្សេងដែលទំនេរទាំងគ្រូទាំងថ្នាក់
  //          (បើរកមិនឃើញ ក៏រើមេរៀនបន្ទាប់ទៀត ដល់ជម្រៅ REPAIR_DEPTH) → រួចដាក់ម៉ោងដែលខ្វះចូលក្រឡានោះ។ បើបរាជ័យ = ត្រឡប់ដូចដើម (rollback)។
  //   មិនប៉ះ៖ 🔒ចាក់សោ · 周会 · 中文 ថ្ងៃចន្ទ · 电脑/协助 · មុខវិជ្ជាប្រើបន្ទប់ · 连堂 · 美术/体育 隔周  (ដូចក្បួន compact)
  // =====================================================================
  var repairFixed = 0, repairNodes = 0;
  var journal = [];
  function posOf_(a) { return { day: a.day, session: a.session, period: a.period }; }
  function sysAdd_(a) {
    ensureSet(teacherBusy, a.teacherFull)[slotKey(a.day, a.session, a.period)] = true;
    ensureSet(classBusy, a.className)[classKey(a.day, a.period)] = true;
  }
  function sysDel_(a) {
    delete ensureSet(teacherBusy, a.teacherFull)[slotKey(a.day, a.session, a.period)];
    delete ensureSet(classBusy, a.className)[classKey(a.day, a.period)];
  }
  function jAdd_(a) { sysAdd_(a); assignments.push(a); journal.push({ op: 'add', a: a }); }   // assignments.push កើន subjDayCnt ស្រាប់
  function jDel_(a) {
    var idx = assignments.indexOf(a);
    sysDel_(a);
    assignments.splice(idx, 1);
    var ck = dayKey_(a.className, a.subject, a.day);
    if (subjDayCnt[ck]) subjDayCnt[ck]--;
    journal.push({ op: 'del', a: a, idx: idx, pos: posOf_(a) });
  }
  function rollback_(mark) {
    while (journal.length > mark) {
      var j = journal.pop(), a = j.a, ck;
      if (j.op === 'add') {
        var i2 = assignments.lastIndexOf(a);
        sysDel_(a);
        if (i2 >= 0) assignments.splice(i2, 1);
        ck = dayKey_(a.className, a.subject, a.day);
        if (subjDayCnt[ck]) subjDayCnt[ck]--;
      } else {
        a.day = j.pos.day; a.session = j.pos.session; a.period = j.pos.period;
        sysAdd_(a);
        assignments.splice(j.idx, 0, a);
        ck = dayKey_(a.className, a.subject, a.day);
        subjDayCnt[ck] = (subjDayCnt[ck] || 0) + 1;
      }
    }
  }
  // តើមេរៀន a អាចដាក់ក្នុង (d,s,p) បានទេ (a មិនត្រូវនៅក្នុង assignments/sets ពេលហៅ)
  function fits_(a, d, s, p) {
    repairNodes++;
    var tSet = ensureSet(teacherBusy, a.teacherFull), cSet = ensureSet(classBusy, a.className);
    if (cSet[classKey(d, p)] || tBusy_(tSet, d, s, p)) return false;
    if (d === 0 && isMonHeld_(a.className, p)) return false;
    if (isHomeroomMondayBlocked_(a, d, p) || isHomeroomDayFull_(a, d, 1)) return false;
    if (loadViolates_(tSet, d, s, [p])) return false;
    var rl = ruleOf_(a.subject);
    if (rl) {
      if (rl.banned && rl.banned[p]) return false;
      if (rl.maxPerDay > 0 && (subjDayCnt[dayKey_(a.className, a.subject, d)] || 0) >= rl.maxPerDay) return false;
    }
    var rm = roomOf_(a.subject);
    if (rm && !roomFree_(rm, d, s, p, a.className)) return false;
    return true;
  }
  function blockersAt_(v, c) {
    var bl = [];
    for (var i = 0; i < assignments.length; i++) {
      var x = assignments[i];
      if (x === v || x.day !== c.d || x.period !== c.p) continue;
      var tHit = x.teacherFull === v.teacherFull && (TEACHER_OVERLAP_IGNORES_SESSION || x.session === c.s);
      var cHit = x.className === v.className;
      if ((tHit || cHit) && bl.indexOf(x) < 0) bl.push(x);
    }
    return bl;
  }
  function allCells_(cls) {
    var out = [];
    sessionsOfClass_(cls).forEach(function (s) {
      for (var d = 0; d < SCHED_DAYS.length; d++) for (var p = 1; p <= SCHED_PERIODS_PER_SESSION; p++) out.push({ d: d, s: s, p: p });
    });
    return schedShuffle(out);
  }
  // ដាក់មេរៀន v (មិនទាន់នៅក្នុង assignments) ឲ្យបាន — ចំហរ ឬ រើមេរៀនរារាំង (ជម្រៅ depth)
  function relocate_(v, depth, visited) {
    var cells = allCells_(v.className), best = null, bc = Infinity, ci;
    for (ci = 0; ci < cells.length; ci++) {
      var c0 = cells[ci];
      if (!fits_(v, c0.d, c0.s, c0.p)) continue;
      var cost = slotCost_(ensureSet(teacherBusy, v.teacherFull), c0.d, c0.s, [c0.p]) + periodCost_(v.subject, c0.p);
      if (cost < bc) { bc = cost; best = c0; }
    }
    if (best) { v.day = best.d; v.session = best.s; v.period = best.p; jAdd_(v); return true; }
    if (depth <= 0) return false;
    for (ci = 0; ci < cells.length; ci++) {
      if (repairNodes > REPAIR_NODE_BUDGET) return false;
      var c = cells[ci], bl = blockersAt_(v, c);
      if (!bl.length || bl.length > 2) continue;
      var movable = true;
      for (var bi = 0; bi < bl.length; bi++) if (visited.indexOf(bl[bi]) >= 0 || !isCompactMovable_(bl[bi])) { movable = false; break; }
      if (!movable) continue;
      var mark = journal.length;
      bl.forEach(function (x) { jDel_(x); });
      if (fits_(v, c.d, c.s, c.p)) {
        v.day = c.d; v.session = c.s; v.period = c.p; jAdd_(v);
        var vis2 = visited.concat(bl);
        var allOk = true;
        for (var bj = 0; bj < bl.length && allOk; bj++) allOk = relocate_(bl[bj], depth - 1, vis2);
        if (allOk) return true;
      }
      rollback_(mark);
    }
    return false;
  }
  if (REPAIR_ENABLED && conflicts.length) {
    var keepConf = [];
    conflicts.forEach(function (cf) {
      var rq = cf.req;
      var generic = rq && rq.subject && !isComputerSubject_(rq.subject) && !roomOf_(rq.subject) && rq.subject.toString().indexOf('协助') === -1 &&
                    !(ALT_WEEK_ENABLED && altSubjectIndex_(rq.subject) !== -1 && isMiddleSchoolClass_(rq.className));
      if (!generic) { keepConf.push(cf); return; }
      var ok = false;
      for (var at = 0; at < REPAIR_ATTEMPTS && !ok; at++) {
        repairNodes = 0;
        var v = { teacherFull: rq.teacherFull, teacherName: rq.teacherName, teacherId: rq.teacherId, subject: rq.subject, className: rq.className };
        var mk = journal.length;
        ok = relocate_(v, REPAIR_DEPTH, []);
        if (!ok) rollback_(mk);
      }
      if (ok) { repairFixed++; journal.length = 0; } else keepConf.push(cf);
    });
    conflicts.length = 0;
    keepConf.forEach(function (c) { conflicts.push(c); });
  }

  // =====================================================================
  // 📐 ដំណាក់កាលចុងក្រោយ — បង្រួមក្រឡាទំនេរកណ្តាលថ្ងៃរបស់ "ថ្នាក់" (class gaps)
  //    ក្រឡាទំនេរ = ម៉ោងទី p ដែលថ្នាក់គ្មានមេរៀន ប៉ុន្តែមានមេរៀននៅម៉ោងក្រោយ (q > p) ក្នុងថ្ងៃតែមួយ
  //    វិធី៖ រុញមេរៀនធម្មតា (ក្នុងថ្ងៃដដែល វេនដដែល) ពីម៉ោងក្រោយ មកបំពេញក្រឡាទំនេរ ដូច្នេះក្រឡាទំនេរទៅនៅចុងថ្ងៃ
  //    មិនប៉ះ៖ 🔒ចាក់សោ · 周会 · 中文/华文 ថ្ងៃចន្ទ · 电脑/协助 · មុខវិជ្ជាប្រើបន្ទប់ · 连堂 · 美术/体育 隔周 · ម៉ោងកក់ថ្ងៃចន្ទ
  //    រក្សាក្បួន៖ គ្រូទំនេរ · ម៉ោងដែលហាម · បន្ទុកគ្រូ · ម៉ោងទំនេរគ្រូមិនកើនឡើង · 班主任 ថ្ងៃចន្ទ ម៉ោងទី ៣-៤
  // =====================================================================
  function classGapCount_() {
    var total = 0;
    Object.keys(classBusy).forEach(function (cls) {
      for (var d = 0; d < SCHED_DAYS.length; d++) {
        var o = [];
        for (var p = 1; p <= SCHED_PERIODS_PER_SESSION; p++) o.push(!!classBusy[cls][classKey(d, p)]);
        total += gapCount_(o);
      }
    });
    return total;
  }
  function isCompactMovable_(a) {
    if (!a || a.locked) return false;
    var subj = (a.subject || '').toString();
    if (!subj || subj === '周会') return false;
    if (subj.indexOf('电脑') !== -1 || subj.indexOf('协助') !== -1) return false;
    if (isChineseSubject_(subjectBase_(subj)) && a.day === 0) return false;
    if (ALT_WEEK_ENABLED && altSubjectIndex_(subj) !== -1 && isMiddleSchoolClass_(a.className)) return false;
    if (roomOf_(subj)) return false;
    var ru = ruleOf_(subj);
    if (ru && ru.pair) return false;
    return true;
  }
  function tryCompactMove_(a, toP) {
    var d = a.day, s = a.session, fromP = a.period, cls = a.className;
    if (d === 0 && isMonHeld_(cls, toP)) return false;
    if (isHomeroomMondayBlocked_({ className: cls, teacherFull: a.teacherFull }, d, toP)) return false;
    var ru = ruleOf_(a.subject);
    if (ru && ru.banned && ru.banned[toP]) return false;
    if (periodCost_(a.subject, toP) - periodCost_(a.subject, fromP) > COMPACT_MAX_PERIOD_COST_INCREASE) return false;
    var tSet = ensureSet(teacherBusy, a.teacherFull), cSet = ensureSet(classBusy, cls);
    if (cSet[classKey(d, toP)]) return false;
    if (tBusy_(tSet, d, s, toP)) return false;
    if (tSet.__soft && tSet.__soft[d + '-' + s + '-' + toP]) return false;     // 🟡 គ្រូចង់ទំនេរម៉ោងនេះ
    var oldKey = slotKey(d, s, fromP), newKey = slotKey(d, s, toP);
    var gapsBefore = gapCount_(occ_(tSet, d, s));
    var hadOld = tSet[oldKey];
    delete tSet[oldKey];
    var ok = !loadViolates_(tSet, d, s, [toP]) && gapCount_(withPeriods_(occ_(tSet, d, s), [toP])) <= gapsBefore;
    if (!ok) { if (hadOld !== undefined) tSet[oldKey] = hadOld; return false; }
    tSet[newKey] = true;
    delete cSet[classKey(d, fromP)];
    cSet[classKey(d, toP)] = true;
    a.period = toP;
    return true;
  }
  var classGapsBefore = classGapCount_(), compactMoves = 0;
  if (COMPACT_CLASS_GAPS) {
    for (var cpass = 0; cpass < 4; cpass++) {
      var movedThisPass = 0;
      Object.keys(classBusy).forEach(function (cls) {
        for (var d = 0; d < SCHED_DAYS.length; d++) {
          var guard = 0, progressed = true;
          while (progressed && guard++ < SCHED_PERIODS_PER_SESSION * 2) {
            progressed = false;
            var cSet = classBusy[cls];
            var byP = {};
            assignments.forEach(function (a) { if (a.className === cls && a.day === d) byP[a.period] = a; });
            for (var p = 1; p < SCHED_PERIODS_PER_SESSION && !progressed; p++) {
              if (cSet[classKey(d, p)]) continue;                       // មិនមែនក្រឡាទំនេរ
              for (var q = SCHED_PERIODS_PER_SESSION; q > p; q--) {     // យកមេរៀនចុងថ្ងៃមកបំពេញមុន
                var cand = byP[q];
                if (!cand || !cSet[classKey(d, q)] || !isCompactMovable_(cand)) continue;
                if (tryCompactMove_(cand, p)) { progressed = true; movedThisPass++; compactMoves++; break; }
              }
            }
          }
        }
      });
      if (!movedThisPass) break;
    }
  }
  var classGapsAfter = classGapCount_();

  // 📊 ស្ថិតិបន្ទុកគ្រូ៖ ម៉ោងទំនេរកណ្តាលថ្ងៃ (gaps) សរុប
  var occByT = {};
  assignments.forEach(function (a) {
    var k = a.teacherFull + '|' + a.day + (TEACHER_OVERLAP_IGNORES_SESSION ? '' : ('|' + a.session));
    if (!occByT[k]) occByT[k] = [false, false, false, false];
    occByT[k][a.period - 1] = true;
  });
  var totalGaps = 0;
  Object.keys(occByT).forEach(function (k) { totalGaps += gapCount_(occByT[k]); });
  return { repairFixed: repairFixed, classGaps: classGapsAfter, classGapsBefore: classGapsBefore, compactMoves: compactMoves, assignments: assignments, conflicts: conflicts, altPairs: altPairs, altSplit: altSplit, lockedCount: lockedCount, lockedExtra: lockedExtra, blockExtra: blockExtra, unavailTeachers: unavailTeachers, gaps: totalGaps, rulesCount: Object.keys(rules).length };
}

/**
 * ដំណើរការ runSchedulingAlgorithm ច្រើនដង (ចៃដន្យខុសៗគ្នា) ហើយជ្រើសលទ្ធផលដែលមាន conflict តិចបំផុត
 * ឈប់ភ្លាមពេលរកឃើញលទ្ធផលគ្មាន conflict, ឬអស់ចំនួនដង/ពេលកំណត់
 */
function runBestSchedulingAlgorithm(requirements, shiftMap, lockedLessons, unavailMap, subjectRules) {
  var started = new Date().getTime();
  var best = null, tries = 0, lastDuration = 0;
  var firstConflicts = null;
  while (tries < SCHED_MAX_TRIES) {
    var t0 = new Date().getTime();
    if (tries > 0 && (t0 - started) + lastDuration * 1.2 > SCHED_TIME_BUDGET_MS) break;   // ជៀសវាងលើសពេល
    var res = runSchedulingAlgorithm(requirements, shiftMap, lockedLessons, unavailMap, subjectRules);
    tries++;
    lastDuration = new Date().getTime() - t0;
    if (firstConflicts === null) firstConflicts = res.conflicts.length;
    if (!best || res.conflicts.length < best.conflicts.length ||
        (res.conflicts.length === best.conflicts.length && (res.gaps + res.classGaps) < (best.gaps + best.classGaps))) best = res;
    if (best.conflicts.length === 0 && tries >= SCHED_QUALITY_TRIES) break;   // គ្មាន conflict ហើយបានសាកល្បងគ្រប់គ្រាន់ដើម្បីបង្រួមម៉ោងទំនេរ
  }
  best.tries = tries;
  best.firstConflicts = firstConflicts;
  best.elapsedMs = new Date().getTime() - started;
  return best;
}

/**
 * ✅ ផ្ទៀងផ្ទាត់លទ្ធផល៖ រកគ្រូដែលមានលើសពី ១ មេរៀនក្នុង "ថ្ងៃ + ម៉ោងទី" តែមួយ (មិនគិតវេន)
 * (មិនរាប់ 电脑 主教+协助 ដែលជាគ្រូផ្សេងគ្នា ព្រោះឈ្មោះគ្រូមិនដូចគ្នា)
 */
function verifyTeacherNoOverlap_(assignments) {
  var seen = {}, dups = [];
  assignments.forEach(function (a) {
    var k = a.teacherName + '|' + a.day + '|' + (TEACHER_OVERLAP_IGNORES_SESSION ? '' : (a.session + '|')) + a.period;
    if (seen[k]) dups.push(a.teacherName + ' — ' + SCHED_DAYS[a.day] + ' ម៉ោងទី ' + a.period + ' : ' + seen[k] + ' ⟷ ' + a.subject + ' (' + a.className + ')');
    else seen[k] = a.subject + ' (' + a.className + ')';
  });
  return dups;
}

/**
 * ⚠️ ពិនិត្យ \"ចំណុះវេន\"៖ ថ្នាក់នីមួយៗរៀនតែ ១ វេន (សេស = AM, គូ = PM) ដូច្នេះគ្រូដែលថ្នាក់ទាំងអស់ដូចគ្នាវេន
 *    អាចបង្រៀនបានអតិបរមា ៦ថ្ងៃ × ៤ម៉ោង = ២៤ ម៉ោង/សប្តាហ៍ក្នុងវេននោះ។ លើសពីនេះ = មិនអាចដាក់បានទេ (មិនមែនកំហុសក្បួន)។
 *    (findOverloadedTeachers_ ចាស់ប្រៀបធៀបនឹង ៣៦ ឬ ៤៨ ដូច្នេះមិនចាប់ករណីនេះទេ)
 * ត្រឡប់ [{ name, AM, PM, flex, over, advice }]
 */
function findShiftOverloadedTeachers_(requirements, shiftMap) {
  var cap = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION, tot = {}, out = [];
  requirements.forEach(function (r) {
    var h = Number(r.hours) || 0;
    if (r.subject && r.subject.toString().indexOf('协助') !== -1) h = 0;   // 协助 ចូលរួម block របស់ 主教 (មិនបន្ថែមម៉ោង)
    else if (r.subject && r.subject.toString().indexOf('电脑') !== -1 && h % 2 === 1) h += 1;
    var sh = (shiftMap && shiftMap[r.className]) || { type: 'single', session: 'AM' };
    var k = sh.type === 'double' ? 'flex' : (sh.session === 'PM' ? 'PM' : 'AM');
    var t = tot[r.teacherName] || (tot[r.teacherName] = { name: r.teacherName, AM: 0, PM: 0, flex: 0 });
    t[k] += h;
  });
  Object.keys(tot).forEach(function (n) {
    var t = tot[n];
    var amOver = Math.max(0, t.AM - cap), pmOver = Math.max(0, t.PM - cap);
    // ម៉ោង flex (双班 ឈ្មោះគ្មានលេខ) អាចចូលវេនណាក៏បាន
    var spare = Math.max(0, cap - Math.min(t.AM, cap)) + Math.max(0, cap - Math.min(t.PM, cap));
    var over = amOver + pmOver - Math.min(spare, t.flex) > 0 ? (amOver + pmOver) : 0;
    if (over > 0) out.push({ name: n, AM: t.AM, PM: t.PM, flex: t.flex, over: amOver + pmOver });
  });
  return out.sort(function (a, b) { return b.over - a.over; });
}

/** គ្រូដែលមានម៉ោងសរុប/សប្តាហ៍ លើសចំណុះ (៦ ថ្ងៃ × ៤ ម៉ោង = ២៤) ដែលមិនអាចចៀសពីការជាន់ម៉ោងបាន */
function findOverloadedTeachers_(requirements) {
  var cap = TEACHER_MAX_PER_DAY > 0 ? Math.min(TEACHER_MAX_PER_DAY * SCHED_DAYS.length, 2 * SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION) : 2 * SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION, tot = {}, out = [];
  requirements.forEach(function (r) {
    var h = Number(r.hours) || 0;
    if (r.subject && r.subject.toString().indexOf('电脑') !== -1 && h % 2 === 1) h += 1;   // 电脑 ជា block ២ម៉ោង
    tot[r.teacherName] = (tot[r.teacherName] || 0) + h;
  });
  Object.keys(tot).forEach(function (n) { if (tot[n] > cap) out.push(n + ' (' + tot[n] + ' ម៉ោង)'); });
  return out;
}

/** ទាញ ឬបង្កើត Sheet "已排课表" សម្រាប់រក្សាទុកលទ្ធផលកាលវិភាគចុងក្រោយ */
function getOrCreateTimetableSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!sheet) sheet = ss.insertSheet(SCHED_TIMETABLE_SHEET);
  return sheet;
}

/**
 * *** មុខងារសំខាន់ដែលហៅដោយ Button "排任课表" ***
 * រៀបចំកាលវិភាគអោយ "គ្រប់ថ្នាក់ និងគ្រូទាំងអស់" ក្នុងពេលតែមួយ ដោយផ្អែកលើទិន្នន័យ
 * ក្នុង Sheet 课程安排 ទាំងស្រុង រួចរក្សាទុកលទ្ធផលចូល Sheet "已排课表" ។
 */
function generateMasterTimetable_impl_() {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    return { success: false, message: "មានអ្នកផ្សេងកំពុងបង្កើត/កែកាលវិភាគ សូមរង់ចាំបន្តិច រួចព្យាយាមម្តងទៀត។" };
  }
  try {
    // 🛑 មានកំហុសក្នុង 课程安排 (ជាន់ម៉ោង ។ល។) → មិនអនុញ្ញាតឲ្យរៀបកាលវិភាគ (ការពារទាំងពេលហៅដោយផ្ទាល់)
    var pre = null;
    try { pre = validateScheduleData(); } catch (ve) { pre = null; }
    if (pre && pre.errors && pre.errors.length) {
      return { success: false, message: 'មិនអាចបង្កើតកាលវិភាគបានទេ — មានកំហុស ' + pre.errors.length + ' ក្នុង 课程安排។ សូមកែជាមុន៖ ' + pre.errors.slice(0, 3).join(' | ') + (pre.errors.length > 3 ? ' ...' : '') };
    }
    _lastBackupName = null;
    var res = generateMasterTimetableCore_();
    if (res && res.success && _lastBackupName) {
      res.backupName = _lastBackupName;
      res.message += " 🗂️ កំណែចាស់ត្រូវបានបម្រុងទុកហើយ (អាចស្ដារបាន)។";
    }
    if (res && res.success && res.lockedCount) {
      res.message += " 🔒 រក្សាម៉ោងដែលចាក់សោ " + res.lockedCount + " ម៉ោង។";
    }
    return res;
  } finally {
    lock.releaseLock();
  }
}

function generateMasterTimetableCore_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var scheduleSheet = ss.getSheetByName("课程安排");
  if (!scheduleSheet) {
    return { success: false, message: "រកមិនឃើញ Sheet 课程安排 ទេ!" };
  }
  if (!scheduleLayoutOk_(scheduleSheet)) return { success: false, message: LAYOUT_ERROR_MSG };

  var data = scheduleSheet.getDataRange().getValues();
  if (!data || data.length <= 2) {
    return { success: false, message: "គ្មានទិន្នន័យនៅក្នុង Sheet 课程安排 ដើម្បីរៀបចំកាលវិភាគទេ!" };
  }

  var requirements = buildLessonRequirements(data);
  if (requirements.length === 0) {
    return { success: false, message: "គ្មានទិន្នន័យមុខវិជ្ជា/ថ្នាក់/ចំនួនម៉ោង ត្រឹមត្រូវសម្រាប់រៀបចំកាលវិភាគទេ!" };
  }

  var shiftMap = computeClassShiftMap(requirements);
  var lockedLessons = readLockedLessons_();   // 🔒 ម៉ោងដែលចាក់សោ ត្រូវរក្សា
  var unavailMap = readUnavailableMap_();   // 🚫 ម៉ោងដែលគ្រូមិនទំនេរ
  SOFT_AVOID_MAP_ = readSoftAvoidMap_();      // 🟡 ម៉ោងដែលគ្រូចង់ទំនេរ (ទន់)
  getOrCreateRulesSheet_();                 // 📋 បង្កើត Sheet 科目规则 ឲ្យអ្នកបំពេញ (បើមិនទាន់មាន)
  var subjectRules = readSubjectRules_();
  var result = runBestSchedulingAlgorithm(requirements, shiftMap, lockedLessons, unavailMap, subjectRules);

  // រក្សាទុកលទ្ធផលចូល Sheet 已排课表 (សម្អាតទិន្នន័យចាស់ជាមុន)
  var sheet = getOrCreateTimetableSheet_();
  _lastBackupName = backupTimetableSheet_();   // បម្រុងទុកកំណែចាស់មុនលុប
  sheet.clear();
  var header = TIMETABLE_HEADER;
  var rows = [header];
  result.assignments.forEach(function (a) {
    rows.push([a.teacherName, a.teacherId, a.subject, a.className, a.day, a.session, a.period, a.locked ? 1 : '']);
  });
  sheet.getRange(1, 1, rows.length, header.length).setValues(rows);

  var totalNeeded = requirements.reduce(function (sum, r) { return sum + r.hours; }, 0);
  // ម៉ោងដែលដាក់ពិតក្នុងតារាង (assignments) អាចលើសតម្រូវការ ដោយសារ៖ (១) ម៉ោងចាក់សោ 🔒 ដែលមិនមានក្នុង 课程安排 (២) block 电脑/协助 ២ម៉ោង ដែលតម្រូវការមានតែ ១ម៉ោង
  var extraLocked = result.lockedExtra || 0, extraBlock = result.blockExtra || 0;
  var netPlaced = result.assignments.length - extraLocked - extraBlock;   // ម៉ោងតម្រូវការដែលបានដាក់ពិតប្រាកដ
  var overlapList = verifyTeacherNoOverlap_(result.assignments);     // ✅ គួរតែ ០ (លើកលែងម៉ោងចាក់សោចាស់ៗ)
  var overloaded = findOverloadedTeachers_(requirements);            // ⚠️ គ្រូម៉ោងលើស ២៤/សប្តាហ៍
  var shiftOver = SHIFT_CAPACITY_WARN ? findShiftOverloadedTeachers_(requirements, shiftMap) : [];   // ⚠️ គ្រូម៉ោងលើស ២៤ ក្នុងវេនតែមួយ

  var conflictDetails = result.conflicts.map(function (c) {
    return {
      teacher: c.req.teacherName,
      subject: c.req.subject,
      className: c.req.className,
      hourIndex: c.hourIndex
    };
  });

  return {
    success: true,
    totalNeeded: totalNeeded,
    totalPlaced: netPlaced,
    totalAssigned: result.assignments.length,
    blockExtra: extraBlock,
    conflictCount: result.conflicts.length,
    conflicts: conflictDetails,
    lockedCount: result.lockedCount || 0,
    unavailTeachers: result.unavailTeachers || 0,
    overlapCount: overlapList.length,
    overloadedTeachers: overloaded,
    shiftOverloaded: shiftOver,
    repairFixed: result.repairFixed || 0,
    rulesCount: result.rulesCount || 0,
    gaps: result.gaps || 0,
    altPairs: result.altPairs || 0,
    altSplit: result.altSplit || 0,
    lockedExtra: result.lockedExtra || 0,
    tries: result.tries || 1,
    message: "បានបង្កើតកាលវិភាគស្វ័យប្រវត្តិដោយជោគជ័យ! ចាត់ចែងបាន " + netPlaced + "/" + totalNeeded + " ម៉ោង។" +
      ((extraLocked + extraBlock) > 0 ? " ℹ️ ម៉ោងក្នុងតារាងសរុប " + result.assignments.length + " ម៉ោង (បូកបន្ថែម " + (extraLocked + extraBlock) + " ម៉ោង៖ " +
        (extraBlock > 0 ? extraBlock + " ម៉ោងពី block 电脑/协助 ២ម៉ោង ដែលតម្រូវការមាន ១ម៉ោង" : "") +
        (extraBlock > 0 && extraLocked > 0 ? " + " : "") +
        (extraLocked > 0 ? extraLocked + " ម៉ោងចាក់សោ 🔒 ដែលមិនមានក្នុង 课程安排" : "") + ")។" : "") +
      (result.conflicts.length > 0 ? " ⚠️ មិនអាចចាត់ចែងបាន " + result.conflicts.length + " ម៉ោង (ជាន់ម៉ោងគ្នា) សូមពិនិត្យខាងក្រោម។" : "") +
      (result.rulesCount > 0 ? " 📋 ប្រើក្បួនមុខវិជ្ជា " + result.rulesCount + " ក្បួន។" : "") +
      ((result.altPairs || 0) > 0 ? " 🎨⚽ 中学部 " + ALT_WEEK_SUBJECTS[0] + "/" + ALT_WEEK_SUBJECTS[1] + " ម៉ោងទី " + ALT_WEEK_PERIOD + " រៀនប្ដូរសប្ដាហ៍គ្នា (" + ALT_WEEK_LABEL + ") " + result.altPairs + " កន្លែង។" : "") +
      ((result.altSplit || 0) > 0 ? " ℹ️ " + ALT_WEEK_SUBJECTS[0] + "/" + ALT_WEEK_SUBJECTS[1] + " " + result.altSplit + " ម៉ោង ដាក់ម៉ោងទី " + ALT_WEEK_PERIOD + " ដាច់ដោយឡែក (ចំនួនមិនស្មើគ្នា ឬរកកន្លែងចែករំលែកមិនបាន)។" : "") +
      (" 📊 ម៉ោងទំនេរកណ្តាលថ្ងៃរបស់គ្រូសរុប " + (result.gaps || 0) + " ម៉ោង។") +
      (result.unavailTeachers > 0 ? " 🚫 គោរពម៉ោងទំនេររបស់គ្រូ " + result.unavailTeachers + " នាក់។" : "") +
      (shiftOver.length ? " 🚫 គ្រូ " + shiftOver.length + " នាក់មានម៉ោងក្នុងវេនតែមួយលើស " + (SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION) + " (មិនអាចដាក់គ្រប់បានដោយក្បួននេះ — ត្រូវកែ 课程安排)៖ " + shiftOver.slice(0, 12).map(function (t) { return t.name + ' (AM ' + t.AM + ' / PM ' + t.PM + ')'; }).join(', ') + "។" : "") +
      ((result.repairFixed || 0) > 0 ? " 🔧 REPAIR បានដោះស្រាយ " + result.repairFixed + " ម៉ោង ដោយរើមេរៀនរារាំង។" : "") +
      (overloaded.length ? " ⚠️ គ្រូម៉ោងលើស ២៤/សប្តាហ៍ (មិនអាចដាក់ដោយមិនជាន់បាន)៖ " + overloaded.join(', ') + "។" : "") +
      (overlapList.length ? " ❗ នៅមានគ្រូជាន់ម៉ោង " + overlapList.length + " កន្លែង (ភាគច្រើនមកពីម៉ោងចាក់សោចាស់)៖ " + overlapList.slice(0, 5).join(' | ') : " ✅ ផ្ទៀងផ្ទាត់៖ គ្មានគ្រូណាជាន់ម៉ោងទេ។") +
      (result.compactMoves > 0 ? " 📐 បានរុញមេរៀន " + result.compactMoves + " ម៉ោង ដើម្បីបង្រួមក្រឡាទំនេរកណ្តាលថ្ងៃរបស់ថ្នាក់ (" + result.classGapsBefore + " → " + result.classGaps + ")។" : "") +
      (result.tries > 1 ? " 🔁 បានព្យាយាម " + result.tries + " ដង (ដងទី ១ មាន conflict " + result.firstConflicts + " ម៉ោង) ហើយជ្រើសលទ្ធផលល្អបំផុត។" : "")
  };
}

/** គណនាព័ត៌មានវេន (单班/双班) របស់ថ្នាក់មួយ ដោយផ្អែកលើទិន្នន័យថ្មីៗពី 课程安排 */
function getClassShiftInfoLive_(className) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("课程安排");
  if (!sheet) return { type: 'single', session: 'AM', totalHours: 0 };
  var data = sheet.getDataRange().getValues();
  var requirements = buildLessonRequirements(data);
  var shiftMap = computeClassShiftMap(requirements);
  return shiftMap[className] || { type: 'single', session: 'AM', totalHours: 0 };
}

/** ស្វែងរកឈ្មោះគ្រូបន្ទុកថ្នាក់ (班主任) ពេញលេញ (teacherFull) សម្រាប់ថ្នាក់រៀនមួយ ពី Sheet 课程安排 */
function getHomeroomTeacherFull_(className) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("课程安排");
  if (!sheet) return null;
  var data = sheet.getDataRange().getValues();
  for (var i = 2; i < data.length; i++) {
    var r = data[i];
    if (!r || !r[1]) continue;
    var roleType = r[2] ? r[2].toString().trim() : '';
    if (roleType && roleType !== '科任老师' && splitHomeroom_(roleType).indexOf(className) !== -1) {
      return r[1].toString();
    }
  }
  return null;
}

/**
 * ទាញយកកាលវិភាគពេញលេញរបស់គ្រូម្នាក់ (已排课表) រួចបំបែកជា ២ ក្រុម៖
 *  - doubleRows: ម៉ោងបង្រៀន "ថ្នាក់ដទៃ" ដែលជា 双班 (មិនរាប់បញ្ចូលថ្នាក់ខ្លួនឯង)
 *  - singleRows: ម៉ោងបង្រៀន "ថ្នាក់ដទៃ" ដែលជា 单班 (មិនរាប់បញ្ចូលថ្នាក់ខ្លួនឯង)
 * *** excludeClassName ត្រូវតែផ្ដល់អោយ (ថ្នាក់ដែលគ្រូនេះជាបន្ទុក/班主任) ដើម្បីកុំអោយ
 *     ម៉ោងបង្រៀនថ្នាក់ខ្លួនឯង (ដែលបានបង្ហាញរួចនៅតារាង任课表 ខាងលើ) មកបង្ហាញត្រួតគ្នាម្ដងទៀត
 *     នៅក្នុងតារាង "ថ្នាក់ដទៃ" នេះ (ជៀសវាងភាពច្រឡំថាគ្រូម្នាក់ត្រូវបង្រៀន ២ថ្នាក់ក្នុងម៉ោងតែមួយ) ***
 */
function getTeacherScheduleSplitByShift_(teacherFull, excludeClassName) {
  var teacherName = teacherFull;
  if (teacherFull && teacherFull.toString().indexOf('(ID:') !== -1) {
    teacherName = teacherFull.toString().split('(ID:')[0].trim();
  }

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!sheet) return { doubleRows: [], singleRows: [] };
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { doubleRows: [], singleRows: [] };

  // គណនា shiftMap រស់ៗ ពី 课程安排 ដើម្បីដឹងច្បាស់ថាថ្នាក់នីមួយៗជា单班 ឬ双班
  var scheduleSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
  var scheduleData = scheduleSheet ? scheduleSheet.getDataRange().getValues() : [];
  var requirements = buildLessonRequirements(scheduleData);
  var shiftMap = computeClassShiftMap(requirements);

  var doubleRows = [];
  var singleRows = [];
  var altSetS = altSlotSet_(data);
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0] || r[0].toString() !== teacherName) continue;
    var row = {
      teacherName: r[0], teacherId: r[1], subject: labelAltSubject_(r[2], r[3], r[4], r[5], r[6], altSetS), className: r[3],
      day: Number(r[4]), session: r[5], period: Number(r[6]), locked: isLockedFlag_(r[7])
    };
    // *** លុបចោលម៉ោងបង្រៀនថ្នាក់ខ្លួនឯង (班主任) ព្រោះវាបានបង្ហាញរួចនៅ任课表 ខាងលើហើយ ***
    if (excludeClassName && row.className && row.className.toString() === excludeClassName.toString()) continue;
    var shift = shiftMap[row.className];
    if (shift && (shift.kind || shift.type) === 'double') {
      doubleRows.push(row);
    } else {
      singleRows.push(row);
    }
  }
  return { doubleRows: doubleRows, singleRows: singleRows };
}

/** ទាញយកកាលវិភាគដែលបានរៀបចំរួច (已排课表) សម្រាប់ថ្នាក់រៀនមួយ */
function getGeneratedTimetableByClass(className) {
  requireAccess_();
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!sheet) return { hasData: false };
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { hasData: false };

  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (r[3] && r[3].toString() === className) {
      rows.push({
        teacherName: r[0], teacherId: r[1], subject: r[2], className: r[3],
        day: Number(r[4]), session: r[5], period: Number(r[6]), locked: isLockedFlag_(r[7])
      });
    }
  }

  // ថ្នាក់មួយក្រឡាមួយអាចមានគ្រូពីរនាក់ (电脑 主教 + 协助) → បញ្ចូលជាជួរតែមួយ បង្ហាញ "គ្រូ A + គ្រូ B"
  var mergedRows = [], slotIdx = {};
  rows.forEach(function (r) {
    var sk = r.day + '|' + r.session + '|' + r.period;
    if (slotIdx[sk] === undefined) { slotIdx[sk] = mergedRows.length; mergedRows.push(r); return; }
    mergeSameSlotRows_(mergedRows[slotIdx[sk]], r);   // 电脑 主教+协助 → "A + B" / 美术+体育 → "A / B (隔周)"
  });
  rows = mergedRows;

  var result = { hasData: rows.length > 0, rows: rows, shift: getClassShiftInfoLive_(className) };

  // ផ្នែកទី ២ & ៣ — កាលវិភាគគ្រូបន្ទុកថ្នាក់ (班主任) ខ្លួនឯង បំបែកជា ថ្នាក់双班 / ថ្នាក់单班
  // *** ស្វែងរកគ្រូបន្ទុកថ្នាក់ដោយផ្អែកលើ ម៉ោង 周会 ក្នុងកាលវិភាគរបស់ថ្នាក់នេះផ្ទាល់ ជាមុនសិន
  //     (មិនប្រកែកនឹងអក្សរដែលវាយក្នុង Sheet 课程安排 ដែលអាចខុសគ្នាបន្តិចបន្តួច) ***
  var homeroomTeacherName = null;
  for (var k = 0; k < rows.length; k++) {
    if (rows[k].subject && rows[k].subject.toString() === '周会' && rows[k].teacherName) {
      homeroomTeacherName = rows[k].teacherName.toString();
      break;
    }
  }
  // *** fallback៖ បើថ្នាក់នេះគ្មានម៉ោង 周会 ក្នុងកាលវិភាគទេ សូមព្យាយាមស្វែងរកពី Sheet 课程安排 ដោយផ្ទាល់ ***
  if (!homeroomTeacherName) {
    var homeroomFull = getHomeroomTeacherFull_(className);
    if (homeroomFull) {
      homeroomTeacherName = homeroomFull.toString().indexOf('(ID:') !== -1
        ? homeroomFull.toString().split('(ID:')[0].trim() : homeroomFull.toString();
    }
  }

  if (homeroomTeacherName) {
    var split = getTeacherScheduleSplitByShift_(homeroomTeacherName, className);
    result.homeroomTeacherName = homeroomTeacherName;
    result.teacherDoubleRows = split.doubleRows;
    result.teacherSingleRows = split.singleRows;
  }

  return result;
}

/** ទាញយកកាលវិភាគដែលបានរៀបចំរួច (已排课表) សម្រាប់គ្រូបង្រៀនម្នាក់ */
function getGeneratedTimetableByTeacher(teacherName) {
  requireAccess_();
  return getTeacherTimetableInternal_(teacherName);
}
/** (ប្រើដោយតំណមើលរបស់គ្រូ ក៏ដូចជាផ្នែក admin — មិនពិនិត្យសិទ្ធិក្នុងនេះទេ ត្រូវពិនិត្យនៅអ្នកហៅ) */
function getTeacherTimetableInternal_(teacherName) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!sheet) return { hasData: false };
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { hasData: false };

  // classType: 'double' (双班) ឬ 'single' (单班) របស់ថ្នាក់នីមួយៗ — ប្រើដើម្បីបំបែកតារាងស្តាំនៃ 任课表 គ្រូ (ខាងលើ=单班 / ខាងក្រោម=双班)
  var scheduleSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
  var scheduleData = scheduleSheet ? scheduleSheet.getDataRange().getValues() : [];
  var requirements = buildLessonRequirements(scheduleData);
  var shiftMap = computeClassShiftMap(requirements);

  // totalHours = ចំនួនម៉ោងសរុបតាម 课程安排 (合计) របស់គ្រូនេះ — ប្រើបង្ហាញ "共: N节" ក្នុង 任课表 ឲ្យត្រូវនឹង 课程安排
  // (មិនមែនចំនួន period ដែលបានដាក់ពិតទេ ព្រោះ 电脑 ត្រូវការ block ២period ទោះមាន ១ម៉ោង)
  var totalHours = 0;
  requirements.forEach(function (req) {
    if (req.teacherName === teacherName) totalHours += Number(req.hours) || 0;
  });

  var rows = [];
  var altSetT = altSlotSet_(data);
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (r[0] && r[0].toString() === teacherName) {
      var shift = shiftMap[r[3]];
      rows.push({
        teacherName: r[0], teacherId: r[1], subject: labelAltSubject_(r[2], r[3], r[4], r[5], r[6], altSetT), className: r[3],
        day: Number(r[4]), session: r[5], period: Number(r[6]), locked: isLockedFlag_(r[7]),
        classType: (shift && (shift.kind || shift.type) === 'double') ? 'double' : 'single'
      });
    }
  }
  return { hasData: rows.length > 0, rows: rows, totalHours: totalHours };
}

/* =====================================================================
 * 🔄 គ្រូជំនួស (代课) — ណែនាំគ្រូទំនេរជំនួសពេលគ្រូអវត្តមាន ហើយកត់ត្រាក្នុង Sheet "代课记录"
 * មិនប្តូរកាលវិភាគមូលដ្ឋាន (已排课表) ទេ — ជាការជំនួសតាមកាលបរិច្ឆេទជាក់លាក់
 * ===================================================================== */
var SUB_SAME_GROUP_ONLY = true;   // គ្រូជំនួសត្រូវនៅក្នុងក្រុមតែមួយជាមួយថ្នាក់ដែលត្រូវជំនួស (ឧ. 三上1 → ក្រុម "三上组") មិនយកគ្រូក្រុមផ្សេងទេ
var SUB_SAME_SUBJECT_ONLY = true; // គ្រូជំនួសត្រូវបង្រៀនមុខវិជ្ជាដូចគ្នា (ឧ. 中文 → ត្រូវជាគ្រូ 中文 ប៉ុណ្ណោះ មិនយកគ្រូ 英文 ទេ)
var SUB_SUBJECT_ALIASES = [['中文', '华文']];   // មុខវិជ្ជាដែលចាត់ទុកថាដូចគ្នា (បន្ថែមបានតាមត្រូវការ)
var SUB_SHEET = "代课记录";

/** ឈ្មោះមុខវិជ្ជាស្តង់ដារ សម្រាប់ប្រៀបធៀប (ដក (…) និងបញ្ចូល alias) */
function subjectKey_(subj) {
  var b = subjectBase_(subj);
  for (var i = 0; i < SUB_SUBJECT_ALIASES.length; i++) {
    if (SUB_SUBJECT_ALIASES[i].indexOf(b) !== -1) return SUB_SUBJECT_ALIASES[i][0];
  }
  return b;
}
/** តើគ្រូ name បង្រៀនមុខវិជ្ជា subj ឬទេ (ពី 课程安排 + 已排课表) */
function teachesSubject_(ctx, name, subj) {
  return !!(ctx.subjectsOf[name] && ctx.subjectsOf[name][subjectKey_(subj)]);
}
var SUB_HEADER = ["日期 (Date)", "ថ្ងៃ (0-5)", "វេន (AM/PM)", "Period (1-4)", "គ្រូអវត្តមាន", "ថ្នាក់", "មុខវិជ្ជា", "គ្រូជំនួស", "ID គ្រូជំនួស", "កត់ត្រាដោយ", "ពេលវេលា"];

function getOrCreateSubSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SUB_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SUB_SHEET);
    sh.getRange(1, 1, 1, SUB_HEADER.length).setValues([SUB_HEADER]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/** ក្រុមរបស់ថ្នាក់ = ឈ្មោះថ្នាក់ដកលេខខាងចុង (三上1 → 三上, 中一上4 → 中一上, 幼一2 → 幼一) */
function groupOfClass_(className) {
  var c = (className || '').toString().trim();
  var g = c.replace(/\s*\d+\s*$/, '').trim();
  return g || c;
}

/** 'YYYY-MM-DD' → 0=ច័ន្ទ … 5=សៅរ៍, 6=អាទិត្យ (null បើទម្រង់ខុស) */
function dateToDayIndex_(dateStr) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((dateStr || '').toString().trim());
  if (!m) return null;
  var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (isNaN(d.getTime()) || d.getMonth() !== Number(m[2]) - 1) return null;
  var g = d.getDay();
  return g === 0 ? 6 : g - 1;
}

function normDate_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return (v === undefined || v === null) ? '' : v.toString().trim();
}

function readSubRecords_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SUB_SHEET);
  var out = [];
  if (!sh || sh.getLastRow() <= 1) return out;
  var data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0] || !r[4] || !r[7]) continue;
    out.push({ date: normDate_(r[0]), day: Number(r[1]), session: r[2].toString(), period: Number(r[3]), absent: r[4].toString().trim(),
               className: r[5].toString(), subject: r[6].toString(), substitute: r[7].toString().trim(), substituteId: r[8], by: r[9], at: r[10] });
  }
  return out;
}

/** ទិន្នន័យកាលវិភាគដែលត្រូវការសម្រាប់ជំនួស: busy តាមគ្រូ, ថ្នាក់/មុខវិជ្ជាដែលគ្រូបង្រៀន, បន្ទុកក្នុងថ្ងៃ */
function buildSubContext_(dayIdx) {
  var tt = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
  var ctx = { rows: [], busy: {}, dayLoad: {}, classesOf: {}, subjectsOf: {}, groupsOf: {} };
  // ក្រុមរបស់គ្រូ៖ ក្រុមនៃថ្នាក់ទាំងអស់ដែលគាត់បង្រៀនក្នុង 课程安排 (ផែនការ) និង 已排课表
  try {
    var planSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
    if (planSheet) {
      buildLessonRequirements(planSheet.getDataRange().getValues()).forEach(function (q) {
        var nm = q.teacherName.toString().trim();
        (ctx.classesOf[nm] = ctx.classesOf[nm] || {})[q.className] = true;
        (ctx.groupsOf[nm] = ctx.groupsOf[nm] || {})[groupOfClass_(q.className)] = true;
        if (q.subject) (ctx.subjectsOf[nm] = ctx.subjectsOf[nm] || {})[subjectKey_(q.subject)] = true;
      });
    }
  } catch (e) { /* បើគ្មាន 课程安排 ប្រើតែ 已排课表 */ }
  if (!tt || tt.getLastRow() <= 1) return ctx;
  var data = tt.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0] || !r[3]) continue;
    var name = r[0].toString().trim(), cls = r[3].toString(), subj = (r[2] || '').toString();
    var day = Number(r[4]), session = r[5].toString(), period = Number(r[6]);
    (ctx.classesOf[name] = ctx.classesOf[name] || {})[cls] = true;
    (ctx.groupsOf[name] = ctx.groupsOf[name] || {})[groupOfClass_(cls)] = true;
    (ctx.subjectsOf[name] = ctx.subjectsOf[name] || {})[subjectKey_(subj)] = true;
    if (day !== dayIdx) continue;
    ctx.rows.push({ name: name, subject: subj, className: cls, session: session, period: period });
    (ctx.busy[name] = ctx.busy[name] || {})[session + '|' + period] = true;   // key = វេន|ម៉ោង (ព្រឹក ម៉ោង១ ≠ រសៀល ម៉ោង១)
    ctx.dayLoad[name] = (ctx.dayLoad[name] || 0) + 1;
  }
  return ctx;
}

/* ---- ក្បួនភាសាចិន: គ្រូ 英文/柬文/体育 មិនចេះចិន មិនអាចជំនួសម៉ោងដែលបង្រៀនជាភាសាចិនបានទេ ---- */
var SUB_NON_CHINESE_LESSON_SUBJECTS = ['英文', '柬文'];            // មុខវិជ្ជាដែលមិនបង្រៀនជាភាសាចិន (គ្មានការរឹតត្បិតភាសាចិន)
var SUB_NO_CHINESE_TEACHER_SUBJECTS = ['英文', '柬文', '体育'];    // គ្រូដែលបង្រៀនតែមុខវិជ្ជាទាំងនេះ = មិនចេះចិន

function isChineseLesson_(subj) {
  return SUB_NON_CHINESE_LESSON_SUBJECTS.map(subjectKey_).indexOf(subjectKey_(subj)) === -1;
}
function teacherNoChinese_(ctx, name) {
  var subs = Object.keys(ctx.subjectsOf[name] || {}).filter(Boolean);
  if (!subs.length) return false;
  var bad = SUB_NO_CHINESE_TEACHER_SUBJECTS.map(subjectKey_);
  return subs.every(function (k) { return bad.indexOf(k) !== -1; });
}

/** គ្រូទំនេរទាំងអស់ម៉ោងនោះ (គ្មានមេរៀន មិនមែនអវត្តមាន មិនបានជំនួសម៉ោងដូចគ្នា) + flags; ដកគ្រូមិនចេះចិនចេញពីមេរៀនភាសាចិន */
function subFree_(ctx, teachers, lesson, absentName, excluded, unavail, dayIdx, extraBusy, extraLoad) {
  var out = [], blocked = [];
  var key = lesson.session + '|' + lesson.period;
  var lg = groupOfClass_(lesson.className), chLesson = isChineseLesson_(lesson.subject);
  teachers.forEach(function (t) {
    var name = (t.name || '').toString().trim();
    if (!name || name === absentName || excluded[name]) return;
    if (ctx.busy[name] && ctx.busy[name][key]) return;                     // មានមេរៀនម៉ោងនោះ
    if (extraBusy[name] && extraBusy[name][key]) return;                   // បានជំនួសម៉ោងនោះរួចហើយ (ថ្ងៃដដែល)
    if (unavail[name] && unavail[name][dayIdx + '-' + lesson.session + '-' + lesson.period]) return;   // មិនទំនេរ
    if (chLesson && teacherNoChinese_(ctx, name)) { blocked.push(name); return; }
    var load = (ctx.dayLoad[name] || 0) + (extraLoad[name] || 0);
    var over = TEACHER_MAX_PER_DAY > 0 && load + 1 > TEACHER_MAX_PER_DAY;
    var sameClass = !!(ctx.classesOf[name] && ctx.classesOf[name][lesson.className]);
    var sameSubject = teachesSubject_(ctx, name, lesson.subject);
    var sameGroup = !!(ctx.groupsOf[name] && ctx.groupsOf[name][lg]);
    var adj = false;
    [lesson.period - 1, lesson.period + 1].forEach(function (p) {
      var k2 = lesson.session + '|' + p;
      if ((ctx.busy[name] && ctx.busy[name][k2]) || (extraBusy[name] && extraBusy[name][k2])) adj = true;
    });
    var score = (sameClass ? 30 : 0) + (sameSubject ? 20 : 0) + (sameGroup ? 10 : 0) + (adj ? 5 : 0) - load * 2 - (over ? 100 : 0);
    out.push({ name: name, id: t.id, score: score, sameClass: sameClass, sameSubject: sameSubject, sameGroup: sameGroup, overLimit: over, dayLoad: load,
               groups: Object.keys(ctx.groupsOf[name] || {}), subjects: Object.keys(ctx.subjectsOf[name] || {}).filter(Boolean) });
  });
  out.sort(function (a, b) { return b.score - a.score || a.name.localeCompare(b.name); });
  return { list: out, blocked: blocked };
}

/** ជម្រើសលំនាំដើម: ក្រុមដូចគ្នា + មុខវិជ្ជាដូចគ្នា */
function subStrictFilter_(list) {
  return list.filter(function (c) { return (!SUB_SAME_GROUP_ONLY || c.sameGroup) && (!SUB_SAME_SUBJECT_ONLY || c.sameSubject); });
}

function subCandidates_(ctx, teachers, lesson, absentName, excluded, unavail, dayIdx, extraBusy, extraLoad) {
  return subStrictFilter_(subFree_(ctx, teachers, lesson, absentName, excluded, unavail, dayIdx, extraBusy, extraLoad).list);
}

/** p = { teacherName (អវត្តមាន), date: 'YYYY-MM-DD' } */
/** វេនអវត្តមាន៖ '' = ពេញមួយថ្ងៃ · 'AM' = កន្លះថ្ងៃព្រឹក · 'PM' = កន្លះថ្ងៃរសៀល */
function subNormSession_(v) { v = (v || '').toString().trim().toUpperCase(); return (v === 'AM' || v === 'PM') ? v : ''; }

function getSubstituteOptions(p) {
  requireAccess_();
  var teacherName = ((p && p.teacherName) || '').toString().trim();
  var date = ((p && p.date) || '').toString().trim();
  var sess = subNormSession_(p && p.session);
  if (!teacherName) return { success: false, message: "សូមជ្រើសគ្រូអវត្តមានជាមុនសិន។" };
  var dayIdx = dateToDayIndex_(date);
  if (dayIdx === null) return { success: false, message: "កាលបរិច្ឆេទមិនត្រឹមត្រូវ។" };
  if (dayIdx > 5) return { success: false, message: "ថ្ងៃអាទិត្យមិនមានកាលវិភាគទេ។" };

  var ctx = buildSubContext_(dayIdx);
  if (!ctx.rows.length && !Object.keys(ctx.classesOf).length) return { success: false, message: "មិនទាន់មានកាលវិភាគក្នុង 已排课表 ទេ សូមចុច 排任课表 ជាមុនសិន។" };

  var teachers = getFullTeacherList();
  var unavail = readUnavailableMap_();
  var records = readSubRecords_().filter(function (r) { return r.date === date; });
  var extraBusy = {}, extraLoad = {}, excluded = {}, existing = {};
  records.forEach(function (r) {
    excluded[r.absent] = true;   // គ្រូដែលអវត្តមានថ្ងៃនេះ មិនអាចជំនួសអ្នកដទៃបាន
    if (r.absent === teacherName) { existing[r.session + '|' + r.period + '|' + r.className] = r.substitute; return; }
    (extraBusy[r.substitute] = extraBusy[r.substitute] || {})[r.session + '|' + r.period] = true;
    extraLoad[r.substitute] = (extraLoad[r.substitute] || 0) + 1;
  });
  delete excluded[teacherName];

  var lessons = ctx.rows.filter(function (r) { return r.name === teacherName && (!sess || r.session === sess); })
    .sort(function (a, b) { return (a.session === b.session ? 0 : (a.session === 'AM' ? -1 : 1)) || a.period - b.period; })
    .map(function (r) { return { session: r.session, period: r.period, subject: r.subject, className: r.className, group: groupOfClass_(r.className) }; });

  lessons.forEach(function (L) {
    var f = subFree_(ctx, teachers, L, teacherName, excluded, unavail, dayIdx, extraBusy, extraLoad);
    L.free = f.list;                         // គ្រូទំនេរទាំងអស់ (សម្រាប់ជ្រើសក្រុមផ្សេង / ជ្រើសដោយខ្លួនឯង)
    L.blocked = f.blocked;                   // គ្រូទំនេរ តែមិនចេះចិន (មិនអាចជំនួសមេរៀនភាសាចិន)
    L.candidates = subStrictFilter_(f.list); // ក្រុម + មុខវិជ្ជាដូចគ្នា
  });
  var allGroups = {};
  Object.keys(ctx.groupsOf).forEach(function (n) { Object.keys(ctx.groupsOf[n]).forEach(function (g) { if (g) allGroups[g] = true; }); });

  // ការណែនាំស្វ័យប្រវត្តិ៖ មេរៀនដែលមានគ្រូជំនួសតិចជាងគេមុន ហើយចែកបន្ទុកឲ្យស្មើគ្នា
  var assigned = {};
  var order = lessons.slice().sort(function (a, b) { return a.candidates.length - b.candidates.length; });
  order.forEach(function (L) {
    var saved = existing[L.session + '|' + L.period + '|' + L.className];
    var savedOk = saved && L.candidates.some(function (c) { return c.name === saved; });
    if (!savedOk && saved && L.free.some(function (c) { return c.name === saved; })) {   // បានរក្សាទុកពីក្រៅក្រុម/មុខវិជ្ជា (ជ្រើសដោយខ្លួនឯង)
      L.suggestion = saved; L.saved = true; L.scope = 'all'; assigned[saved] = (assigned[saved] || 0) + 1; return;
    }
    if (savedOk) { L.suggestion = saved; L.saved = true; assigned[saved] = (assigned[saved] || 0) + 1; return; }
    var best = null, bestScore = -Infinity;
    L.candidates.forEach(function (c) {
      var n = assigned[c.name] || 0;
      var sc = c.score - 8 * n - (TEACHER_MAX_PER_DAY > 0 && c.dayLoad + n + 1 > TEACHER_MAX_PER_DAY && !c.overLimit ? 100 : 0);
      if (sc > bestScore) { bestScore = sc; best = c; }
    });
    L.suggestion = best ? best.name : '';
    L.saved = false;
    if (best) assigned[best.name] = (assigned[best.name] || 0) + 1;
  });

  return { success: true, date: date, dayIndex: dayIdx, dayLabel: SCHED_DAYS[dayIdx], teacherName: teacherName, session: sess, lessons: lessons,
           groups: Object.keys(allGroups).sort(), sameSubjectOnly: !!SUB_SAME_SUBJECT_ONLY,
           message: lessons.length ? '' : (sess ? ('គ្រូនេះគ្មានមេរៀនវេន' + (sess === 'AM' ? 'ព្រឹក' : 'រសៀល') + 'ថ្ងៃនេះទេ។') : 'គ្រូនេះគ្មានមេរៀនថ្ងៃនេះទេ។') };
}

/** p = { date, teacherName, items: [{ session, period, className, subject, substitute }] } — ជំនួសកំណត់ត្រាទាំងអស់របស់ (ថ្ងៃ + គ្រូអវត្តមាន) នេះ */
function saveSubstitutions_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var teacherName = ((p && p.teacherName) || '').toString().trim();
    var date = ((p && p.date) || '').toString().trim();
    var sess = subNormSession_(p && p.session);   // កន្លះថ្ងៃ៖ កែតែកំណត់ត្រាក្នុងវេននោះ មិនប៉ះវេនផ្សេង
    var dayIdx = dateToDayIndex_(date);
    if (!teacherName || dayIdx === null || dayIdx > 5) return { success: false, message: "ទិន្នន័យមិនត្រឹមត្រូវ (ថ្ងៃ ឬគ្រូ)។" };

    var ctx = buildSubContext_(dayIdx);
    var teachers = getFullTeacherList();
    var idOf = {};
    teachers.forEach(function (t) { if (t.name) idOf[t.name.toString().trim()] = t.id; });
    var unavail = readUnavailableMap_();

    var allRecs = readSubRecords_();
    var sameDay = allRecs.filter(function (r) { return r.date === date && r.absent !== teacherName; });
    var otherBusy = {}, absentToday = {};
    sameDay.forEach(function (r) { (otherBusy[r.substitute] = otherBusy[r.substitute] || {})[r.session + '|' + r.period] = true; absentToday[r.absent] = true; });

    var own = {};
    ctx.rows.forEach(function (r) { if (r.name === teacherName) own[r.session + '|' + r.period + '|' + r.className] = r.subject; });

    var newRows = [], skipped = [], usedSlot = {};
    var who = ''; try { who = getCurrentEmail_(); } catch (e) { who = ''; }
    var now = new Date();
    (p.items || []).forEach(function (it) {
      var sub = ((it && it.substitute) || '').toString().trim();
      if (!sub) return;
      var session = it.session, period = Number(it.period), cls = (it.className || '').toString();
      if (sess && session !== sess) return;   // ក្រៅវេនដែលបានជ្រើស
      var key = session + '|' + period, label = SCHED_DAYS[dayIdx] + ' ' + (session === 'AM' ? 'ព្រឹក' : 'រសៀល') + ' ម៉ោងទី ' + period + ' (' + cls + ')';
      if (!own.hasOwnProperty(session + '|' + period + '|' + cls)) { skipped.push(label + ' — មិនមានមេរៀននេះរបស់ ' + teacherName); return; }
      if (sub === teacherName) { skipped.push(label + ' — គ្រូជំនួសជាគ្រូអវត្តមានខ្លួនឯង'); return; }
      if (!idOf.hasOwnProperty(sub)) { skipped.push(label + ' — រកមិនឃើញគ្រូ ' + sub + ' ក្នុងបញ្ជី'); return; }
      var scope = ((it && it.scope) || '').toString();          // '' / 'strict' = ក្រុមថ្នាក់ + មុខវិជ្ជា · 'group:X' = ក្រុម X + មុខវិជ្ជា · 'all' = ជ្រើសដោយខ្លួនឯង
      var lessonSubj = own[session + '|' + period + '|' + cls];
      if (scope !== 'all') {
        var needGroup = scope.indexOf('group:') === 0 ? scope.substring(6) : groupOfClass_(cls);
        if ((SUB_SAME_GROUP_ONLY || scope.indexOf('group:') === 0) && !(ctx.groupsOf[sub] && ctx.groupsOf[sub][needGroup])) { skipped.push(label + ' — ' + sub + ' មិនស្ថិតក្នុងក្រុម ' + needGroup + '组 ទេ'); return; }
        if (SUB_SAME_SUBJECT_ONLY && !teachesSubject_(ctx, sub, lessonSubj)) { skipped.push(label + ' — ' + sub + ' មិនបង្រៀនមុខវិជ្ជា ' + subjectBase_(lessonSubj) + ' ទេ'); return; }
      }
      if (isChineseLesson_(lessonSubj) && teacherNoChinese_(ctx, sub)) { skipped.push(label + ' — ' + sub + ' (英文/柬文/体育) មិនចេះចិន មិនអាចជំនួសមេរៀនភាសាចិនបានទេ'); return; }
      if (absentToday[sub]) { skipped.push(label + ' — ' + sub + ' ក៏អវត្តមានថ្ងៃនេះដែរ'); return; }
      if (ctx.busy[sub] && ctx.busy[sub][key]) { skipped.push(label + ' — ' + sub + ' មានមេរៀនម៉ោងនេះ'); return; }
      if (otherBusy[sub] && otherBusy[sub][key]) { skipped.push(label + ' — ' + sub + ' បានជំនួសម៉ោងនេះរួចហើយ'); return; }
      if (unavail[sub] && unavail[sub][dayIdx + '-' + session + '-' + period]) { skipped.push(label + ' — ' + sub + ' មានម៉ោងទំនេរ (គ្មានមេរៀន) ម៉ោងនេះ'); return; }
      var sk = sub + '|' + key;
      if (usedSlot[sk]) { skipped.push(label + ' — ' + sub + ' ត្រូវបានជ្រើសពីរដងក្នុងម៉ោងតែមួយ'); return; }
      usedSlot[sk] = true;
      newRows.push([date, dayIdx, session, period, teacherName, cls, own[session + '|' + period + '|' + cls], sub, idOf[sub], who, now]);
    });

    var sh = getOrCreateSubSheet_();
    var width = SUB_HEADER.length;
    var existing = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, width).getValues() : [];
    var keep = existing.filter(function (r) { return !(normDate_(r[0]) === date && r[4] && r[4].toString().trim() === teacherName && (!sess || (r[2] || '').toString().trim().toUpperCase() === sess)); });
    var all = keep.concat(newRows);
    if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, width).clearContent();
    if (all.length) {
      sh.getRange(2, 1, all.length, 1).setNumberFormat('@');   // រក្សាកាលបរិច្ឆេទជាអក្សរ មិនឲ្យ Sheet បំលែង
      sh.getRange(2, 1, all.length, width).setValues(all);
    }
    return {
      success: true, saved: newRows.length, skipped: skipped,
      message: newRows.length > 0 ? ("បានកត់ត្រាគ្រូជំនួស " + newRows.length + " ម៉ោង សម្រាប់ " + teacherName + " ថ្ងៃទី " + date + "។")
                                  : ("បានលុបកំណត់ត្រាជំនួសរបស់ " + teacherName + " ថ្ងៃទី " + date + " ហើយ។")
    };
  } finally {
    lock.releaseLock();
  }
}

/** កំណត់ត្រាជំនួសថ្មីៗ (ថ្ងៃចុងក្រោយមុន) — p.date ជម្រើស៖ បើមានបង្ហាញតែថ្ងៃនោះ */
function getSubstituteRecords(p) {
  requireAccess_();
  var date = ((p && p.date) || '').toString().trim();
  var recs = readSubRecords_();
  if (date) recs = recs.filter(function (r) { return r.date === date; });
  recs.sort(function (a, b) { return b.date.localeCompare(a.date) || (a.session === b.session ? 0 : (a.session === 'AM' ? -1 : 1)) || a.period - b.period; });
  return recs.slice(0, 80).map(function (r) {
    return { date: r.date, day: r.day, session: r.session, period: r.period, absent: r.absent, className: r.className, subject: r.subject, substitute: r.substitute };
  });
}

/**
 * 📤 Export៖ ទាញកាលវិភាគទាំងអស់ (ថ្នាក់ + គ្រូ) តែមួយដង (អាន Sheet តែម្តង ជំនួសឲ្យអានម្តងម្នាក់ៗ)
 * រចនាសម្ព័ន្ធដូចគ្នានឹង getGeneratedTimetableByClass / ByTeacher ដើម្បីប្រើ template 任课表 ដដែល
 */
function getAllTimetablesForExport() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!sheet) return { hasData: false };
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { hasData: false };

  var scheduleSheet = ss.getSheetByName("课程安排");
  var scheduleData = scheduleSheet ? scheduleSheet.getDataRange().getValues() : [];
  var requirements = buildLessonRequirements(scheduleData);
  var shiftMap = computeClassShiftMap(requirements);

  var totalHours = {};
  requirements.forEach(function (req) {
    totalHours[req.teacherName] = (totalHours[req.teacherName] || 0) + (Number(req.hours) || 0);
  });

  // គ្រូបន្ទុកថ្នាក់ (班主任) តាម 课程安排 (ជាមួយ fallback ដូច getHomeroomTeacherFull_)
  var homeroomByClass = {};
  for (var h = 2; h < scheduleData.length; h++) {
    var hr = scheduleData[h];
    if (!hr || !hr[1]) continue;
    var roleType = hr[2] ? hr[2].toString().trim() : '';
    if (roleType && roleType !== '科任老师') {
      var full = hr[1].toString();
      var hrName = full.indexOf('(ID:') !== -1 ? full.split('(ID:')[0].trim() : full;
      splitHomeroom_(roleType).forEach(function (hc) { if (!homeroomByClass.hasOwnProperty(hc)) homeroomByClass[hc] = hrName; });
    }
  }

  var classRows = {}, teacherRows = {};
  var altSetE = altSlotSet_(data);
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0] || !r[3]) continue;
    var tName = r[0].toString(), cName = r[3].toString();
    var base = { teacherName: r[0], teacherId: r[1], subject: r[2], className: r[3], day: Number(r[4]), session: r[5], period: Number(r[6]), locked: isLockedFlag_(r[7]) };
    if (!classRows.hasOwnProperty(cName)) classRows[cName] = [];
    classRows[cName].push(base);
    var shift = shiftMap[cName];
    var tr = { teacherName: r[0], teacherId: r[1], subject: labelAltSubject_(r[2], r[3], r[4], r[5], r[6], altSetE), className: r[3], day: Number(r[4]), session: r[5], period: Number(r[6]), locked: isLockedFlag_(r[7]), classType: (shift && (shift.kind || shift.type) === 'double') ? 'double' : 'single' };
    if (!teacherRows.hasOwnProperty(tName)) teacherRows[tName] = [];
    teacherRows[tName].push(tr);
  }

  var classes = {}, teachers = {};
  Object.keys(classRows).forEach(function (cName) {
    // ក្រឡាមួយអាចមានគ្រូពីរនាក់ (电脑 主教 + 协助) → បញ្ចូលជាជួរតែមួយ
    var merged = [], idx = {};
    classRows[cName].forEach(function (x) {
      var sk = x.day + '|' + x.session + '|' + x.period;
      if (idx[sk] === undefined) { idx[sk] = merged.length; merged.push(x); return; }
      mergeSameSlotRows_(merged[idx[sk]], x);
    });
    var homeroom = null;
    for (var k = 0; k < merged.length; k++) {
      if (merged[k].subject && merged[k].subject.toString() === '周会' && merged[k].teacherName) { homeroom = merged[k].teacherName.toString(); break; }
    }
    if (!homeroom && homeroomByClass.hasOwnProperty(cName)) homeroom = homeroomByClass[cName];
    classes[cName] = { rows: merged, shift: shiftMap[cName] || { type: 'single', session: 'AM', totalHours: 0 }, homeroomTeacherName: homeroom || '' };
  });
  Object.keys(teacherRows).forEach(function (tName) {
    teachers[tName] = { rows: teacherRows[tName], totalHours: totalHours[tName] || 0 };
  });

  function natural_(a, b) { return a.localeCompare(b, undefined, { numeric: true }); }

  // 🔢 តម្រៀបតាមលំដាប់ថ្នាក់ 幼班 → 小学 (一上…六下) → 中学 (中一上…) → 高中 (高一上…高二下)
  var classNamesSorted = Object.keys(classes).sort(function (a, b) {
    return (classOrderKey_(a) - classOrderKey_(b)) || natural_(a, b);
  });
  // គ្រូ៖ ១) គ្រូបន្ទុកថ្នាក់ (班主任) តាមលំដាប់ថ្នាក់ដែលខ្លួនទទួលបន្ទុក  ២) គ្រូផ្សេងទៀត តាមថ្នាក់ដំបូងបំផុតដែលខ្លួនបង្រៀន
  var teacherKey = {};
  Object.keys(teachers).forEach(function (t) { teacherKey[t] = 2e9; });
  Object.keys(teacherRows).forEach(function (t) {
    teacherRows[t].forEach(function (x) {
      var k = 1e9 + classOrderKey_(x.className);
      if (k < teacherKey[t]) teacherKey[t] = k;
    });
  });
  Object.keys(classes).forEach(function (cName) {
    var hr = classes[cName].homeroomTeacherName;
    if (hr && teacherKey.hasOwnProperty(hr)) {
      var k = classOrderKey_(cName);
      if (teacherKey[hr] >= 1e9 || k < teacherKey[hr]) teacherKey[hr] = k;
    }
  });
  var teacherNamesSorted = Object.keys(teachers).sort(function (a, b) {
    return (teacherKey[a] - teacherKey[b]) || natural_(a, b);
  });

  return {
    hasData: true,
    classNames: classNamesSorted,
    teacherNames: teacherNamesSorted,
    classes: classes,
    teachers: teachers
  };
}

/**
 * 🔢 លេខលំដាប់ថ្នាក់ សម្រាប់តម្រៀប 幼班 → 高二下
 *   幼一/幼二/幼三 (0) < 小学 一上…六下 (1) < 中学 中一上… (2) < 高中 高一上…高二下 (3)
 *   ក្នុងកម្រិតតែមួយ៖ ថ្នាក់ទី (一,二,三…) → 上 មុន 下 → លេខក្រុម (1,2,3…)
 *   ឈ្មោះដែលមិនស្គាល់ → ដាក់ខាងចុង
 */
function classOrderKey_(className) {
  var c = (className || '').toString().replace(/\s+/g, '').replace(/班$/, '');
  var NUM = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };
  var m = /^(幼|中|初|高)?([一二三四五六七八九十]|\d{1,2})(上|下)?(\d{1,2})?$/.exec(c);
  if (!m) return 9e8;
  var stage = { '幼': 0, '': 1, '中': 2, '初': 2, '高': 3 }[m[1] || ''];
  var grade = NUM[m[2]] || Number(m[2]) || 0;
  var sem = m[3] === '下' ? 1 : 0;
  var no = m[4] ? Number(m[4]) : 0;
  return stage * 100000 + grade * 10000 + sem * 1000 + no;
}

/* =====================================================================
 * កំណត់មុខវិជ្ជា + គ្រូបង្រៀន + ថ្ងៃ/ម៉ោង ដោយដៃ (手动排课)
 * រក្សាទុកចូល Sheet "已排课表" ដូចគ្នានឹងកាលវិភាគស្វ័យប្រវត្តិ
 * ចំណាំ៖ ប៊ូតុង 排任课表 (generateMasterTimetable) នឹងលុបហើយបង្កើតថ្មីទាំងអស់ ដូច្នេះម៉ោងដែលកំណត់ដោយដៃនឹងបាត់
 * ===================================================================== */

/** បញ្ជីមុខវិជ្ជាទាំងអស់ និងមុខវិជ្ជារបស់គ្រូនីមួយៗ (ពី 课程安排) សម្រាប់ជាជម្រើសក្នុង Form */
function getSchedulingOptions() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("课程安排");
  var subjects = [];
  var teacherSubjects = {};
  if (sheet) {
    var reqs = buildLessonRequirements(sheet.getDataRange().getValues());
    reqs.forEach(function (r) {
      if (subjects.indexOf(r.subject) === -1) subjects.push(r.subject);
      if (!teacherSubjects[r.teacherName]) teacherSubjects[r.teacherName] = [];
      if (teacherSubjects[r.teacherName].indexOf(r.subject) === -1) teacherSubjects[r.teacherName].push(r.subject);
    });
  }
  return { subjects: subjects, teacherSubjects: teacherSubjects };
}

/**
 * បន្ថែមម៉ោងបង្រៀនដោយដៃ
 * p = { teacherName, subject, className, slots: [{day:0-5, session:'AM'|'PM', period:1-4}, ...] }
 * ពិនិត្យជាន់ម៉ោង៖ គ្រូមានម៉ោងរួចហើយ ឬ ថ្នាក់មានម៉ោងរួចហើយ ក្នុងចន្លោះដូចគ្នា => រំលង
 */
function assignManualLessons_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (!p || !p.teacherName || !p.subject || !p.className || !p.slots || p.slots.length === 0) {
      return { success: false, message: "សូមបំពេញ គ្រូ មុខវិជ្ជា ថ្នាក់ និងជ្រើសរើសយ៉ាងហោចណាស់ ១ ម៉ោង។" };
    }
    var teacherName = p.teacherName.toString().trim();
    var subject = p.subject.toString().trim();
    var className = p.className.toString().trim();

    var teacherId = '';
    getFullTeacherList().forEach(function (t) {
      if (t.name && t.name.toString().trim() === teacherName) teacherId = t.id || '';
    });

    var sheet = getOrCreateTimetableSheet_();
    ensureTimetableHeader_(sheet);
    var data = sheet.getDataRange().getValues();
    var teacherBusy = {}, classBusy = {}, classComputerMain = {}, roomUse = {};
    var rulesM = readSubjectRules_();
    var roomM = roomInfoFor_(rulesM, subject);   // 🏫 បន្ទប់ពិសេសរបស់មុខវិជ្ជានេះ (បើមាន)
    var uAll = readUnavailableMap_();
    var unavailSlots = Object.prototype.hasOwnProperty.call(uAll, teacherName) ? uAll[teacherName] : {};
    var isAssistSubject = subject.indexOf('电脑') !== -1 && subject.indexOf('协助') !== -1;
    for (var i = 1; i < data.length; i++) {
      var r = data[i];
      var k = Number(r[4]) + '|' + r[5] + '|' + Number(r[6]);
      if (r[0] && r[0].toString() === teacherName) teacherBusy[Number(r[4]) + '|' + Number(r[6])] = r[2] + ' (' + r[3] + ')';   // គ្រូ: ថ្ងៃ+ម៉ោងទី (មិនគិតវេន)
      // ក្បួនប្រព័ន្ធ៖ ថ្នាក់មួយមិនអាចមាន ២ម៉ោង ក្នុង "ថ្ងៃ + ម៉ោងទី" ដូចគ្នា (មិនគិតវេនព្រឹក/រសៀល)
      if (roomM && r[2] && r[3]) { var rr = roomInfoFor_(rulesM, r[2]); if (rr && rr.group === roomM.group) { (roomUse[k] = roomUse[k] || {})[r[3].toString()] = true; } }
      if (r[3] && r[3].toString() === className) {
        classBusy[Number(r[4]) + '|' + Number(r[6])] = r[2] + ' (' + r[0] + ')';
        if (r[2] && r[2].toString().indexOf('电脑') !== -1 && r[2].toString().indexOf('协助') === -1) classComputerMain[Number(r[4]) + '|' + Number(r[6])] = true;
      }
    }

    var newRows = [], skipped = [];
    p.slots.forEach(function (s) {
      var day = Number(s.day), period = Number(s.period), session = s.session;
      if (!(day >= 0 && day <= 5) || (session !== 'AM' && session !== 'PM') || !(period >= 1 && period <= SCHED_PERIODS_PER_SESSION)) return;
      var key = day + '|' + session + '|' + period;
      var label = SCHED_DAYS[day] + ' ' + (session === 'AM' ? 'ព្រឹក' : 'រសៀល') + ' ម៉ោងទី ' + period;
      var tkey = day + '|' + period;
      if (unavailSlots[day + '-' + session + '-' + period]) { skipped.push(label + ' — ម៉ោងនេះជាម៉ោងទំនេររបស់គ្រូ (គ្មានមេរៀន — កំណត់ក្នុង 教师不可用时间)'); return; }
      if (roomM) {
        var rset = roomUse[key] || {};
        if (!rset[className] && Object.keys(rset).length >= roomM.cap) { skipped.push(label + ' — បន្ទប់ពេញ (' + roomM.group + ': ' + roomM.cap + ' ថ្នាក់កំពុងប្រើ)'); return; }
      }
      if (teacherBusy[tkey]) { skipped.push(label + ' — គ្រូមានម៉ោង ' + teacherBusy[tkey] + ' រួចហើយ (គ្រូម្នាក់មាន ១ មេរៀនក្នុង ១ ម៉ោង)'); return; }
      var ckey = day + '|' + period;
      if (classBusy[ckey] && !(isAssistSubject && classComputerMain[ckey])) { skipped.push(label + ' — ថ្នាក់មានម៉ោង ' + classBusy[ckey] + ' រួចហើយ'); return; }
      teacherBusy[tkey] = true; classBusy[ckey] = true;
      if (roomM) { (roomUse[key] = roomUse[key] || {})[className] = true; }
      newRows.push([teacherName, teacherId, subject, className, day, session, period, 1]);   // 1 = 🔒 ចាក់សោ
    });

    if (newRows.length > 0) {
      sheet.getRange(sheet.getLastRow() + 1, 1, newRows.length, 8).setValues(newRows);
    }
    return {
      success: newRows.length > 0,
      added: newRows.length,
      skipped: skipped,
      message: newRows.length > 0
        ? "បានបន្ថែម " + newRows.length + " ម៉ោង។" + (skipped.length ? " រំលង " + skipped.length + " ម៉ោង (ជាន់ម៉ោង)។" : "")
        : "មិនបានបន្ថែមទេ ព្រោះម៉ោងទាំងអស់ជាន់គ្នា។"
    };
  } finally {
    lock.releaseLock();
  }
}

/* =====================================================================
 * 🖱️ អូស-ដាក់ (Drag & Drop) រើមេរៀនក្នុងតារាង 任课表
 *   - getMoveMap(p)  : ពិនិត្យក្រឡាគោលដៅទាំង ២៤ (៦ថ្ងៃ × ៤ម៉ោង) → ok / warn / block (+ មូលហេតុ)
 *   - moveLesson(p)  : រើមេរៀន (ទាំងក្រឡារបស់ថ្នាក់នោះ) ទៅក្រឡាថ្មី រួច 🔒 ចាក់សោ + បម្រុងទុកមុន
 *   p = { className, day, period, session, toDay, toPeriod, force }
 *   block (ហាមដាច់ខាត)៖ គ្រូ/ថ្នាក់ជាន់ម៉ោង · គ្រូមិនទំនេរ · បន្ទប់ពេញ · ម៉ោងទីហាម (科目规则) · 周会
 *   warn  (អាចរើបានបើបញ្ជាក់)៖ លើសបន្ទុកគ្រូ · ម៉ោងជាប់គ្នា · 班主任 ម៉ោង ៣-៤ ថ្ងៃចន្ទ · maxPerDay · 电脑 block · 美术/体育 ក្រៅម៉ោងទី ៤
 * ===================================================================== */
function moveAnalyze_(data, p) {
  var cls = (p.className || '').toString().trim();
  var fd = Number(p.day), fp = Number(p.period);
  var group = [];            // index ជួរ (ក្នុង data) នៃមេរៀនទាំងអស់ក្នុងក្រឡាតែមួយរបស់ថ្នាក់នោះ
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (r[3] && r[3].toString().trim() === cls && Number(r[4]) === fd && Number(r[6]) === fp) group.push(i);
  }
  if (!group.length) return { error: 'រកមិនឃើញមេរៀនក្នុងក្រឡានេះទេ (សូមផ្ទុកតារាងឡើងវិញ)។' };
  var inGroup = {}; group.forEach(function (gi) { inGroup[gi] = true; });
  var members = group.map(function (gi) { return { i: gi, teacher: data[gi][0].toString().trim(), subject: (data[gi][2] || '').toString(), session: data[gi][5] }; });
  var rules = readSubjectRules_(), uAll = readUnavailableMap_(), softAll = readSoftAvoidMap_();
  var cells = {};
  var isZhouhui = members.some(function (m) { return m.subject === '周会'; });
  var zhTeacher = '';
  for (var z = 1; z < data.length; z++) { if (data[z][3] && data[z][3].toString().trim() === cls && data[z][2] === '周会') { zhTeacher = data[z][0].toString().trim(); break; } }
  var teachers = {}, teacherSess = {}; members.forEach(function (m) { teachers[m.teacher] = true; teacherSess[m.teacher] = m.session; });

  for (var d = 0; d < SCHED_DAYS.length; d++) {
    for (var per = 1; per <= SCHED_PERIODS_PER_SESSION; per++) {
      var key = d + '|' + per, reasons = [], warns = [];
      if (d === fd && per === fp) { cells[key] = { status: 'same', reasons: [], warns: [] }; continue; }
      if (isZhouhui) reasons.push('周会 ត្រូវនៅថ្ងៃចន្ទ ម៉ោងទី ១ ដាច់ខាត (មិនអាចរើបាន)');
      // ថ្នាក់ជាន់ម៉ោង
      for (var j = 1; j < data.length; j++) {
        if (inGroup[j]) continue;
        var rj = data[j];
        if (Number(rj[4]) !== d || Number(rj[6]) !== per) continue;
        if (rj[3] && rj[3].toString().trim() === cls) reasons.push('ថ្នាក់ ' + cls + ' មាន ' + rj[2] + ' (' + rj[0] + ') រួចហើយ');
        else if (teachers[rj[0] && rj[0].toString().trim()] && (TEACHER_OVERLAP_IGNORES_SESSION || String(rj[5]).trim() === String(teacherSess[rj[0].toString().trim()]).trim())) reasons.push('គ្រូ ' + rj[0] + ' មាន ' + rj[2] + ' (ថ្នាក់ ' + rj[3] + ') ក្នុងម៉ោងនេះរួចហើយ');
      }
      // គ្រូមិនទំនេរ · បន្ទប់ · ក្បួនមុខវិជ្ជា
      members.forEach(function (m) {
        var u = Object.prototype.hasOwnProperty.call(uAll, m.teacher) ? uAll[m.teacher] : null;
        if (u && u[d + '-' + m.session + '-' + per]) reasons.push('ម៉ោងនេះជាម៉ោងមិនទំនេររបស់គ្រូ ' + m.teacher);
        var su = Object.prototype.hasOwnProperty.call(softAll, m.teacher) ? softAll[m.teacher] : null;
        if (su && su[d + '-' + m.session + '-' + per]) warns.push('គ្រូ ' + m.teacher + ' ចង់ទំនេរម៉ោងនេះ (ចំណូលចិត្ត)');
        var room = roomInfoFor_(rules, m.subject);
        if (room) {
          var used = {};
          for (var k = 1; k < data.length; k++) {
            if (inGroup[k]) continue;
            var rk = data[k];
            if (Number(rk[4]) !== d || rk[5] !== m.session || Number(rk[6]) !== per || !rk[3]) continue;
            var rr = roomInfoFor_(rules, rk[2]);
            if (rr && rr.group === room.group) used[rk[3].toString().trim()] = true;
          }
          if (Object.keys(used).length >= room.cap) reasons.push('បន្ទប់ពេញ (' + room.group + ': ' + room.cap + ' ថ្នាក់)');
        }
        var ru = lookupSubjectRule_(rules, m.subject);
        if (ru && ru.banned && ru.banned[per]) reasons.push(m.subject + ' មិនអនុញ្ញាតម៉ោងទី ' + per + ' (科目规则)');
        if (ru && ru.maxPerDay > 0 && d !== fd) {
          var cnt = 0;
          for (var c2 = 1; c2 < data.length; c2++) {
            if (inGroup[c2]) continue;
            var rc = data[c2];
            if (rc[3] && rc[3].toString().trim() === cls && Number(rc[4]) === d && subjectBase_(rc[2]) === subjectBase_(m.subject)) cnt++;
          }
          if (cnt + 1 > ru.maxPerDay) warns.push(m.subject + ' លើស ' + ru.maxPerDay + ' ម៉ោង/ថ្ងៃ ក្នុងថ្ងៃ' + SCHED_DAYS[d]);
        }
        if (m.subject.indexOf('电脑') !== -1) warns.push('电脑 ជា block ២ម៉ោងជាប់គ្នា — ការរើម៉ោងតែមួយអាចបំបែក block');
        if (ALT_WEEK_ENABLED && altSubjectIndex_(m.subject) !== -1 && isMiddleSchoolClass_(cls) && per !== ALT_WEEK_PERIOD) warns.push(m.subject + ' (中学部) ត្រូវនៅម៉ោងទី ' + ALT_WEEK_PERIOD);
        // បន្ទុកគ្រូ៖ ម៉ោង/ថ្ងៃ និងម៉ោងជាប់គ្នា (បន្ទាប់ពីរើ)
        var occ = [false, false, false, false], dayCount = 0;
        for (var t2 = 1; t2 < data.length; t2++) {
          if (inGroup[t2]) continue;
          var rt = data[t2];
          if (!rt[0] || rt[0].toString().trim() !== m.teacher || Number(rt[4]) !== d) continue;
          if (TEACHER_OVERLAP_IGNORES_SESSION || String(rt[5]).trim() === String(m.session).trim()) occ[Number(rt[6]) - 1] = true;   // ម៉ោងជាប់គ្នា = ក្នុងវេនតែមួយ
          dayCount++;
        }
        occ[per - 1] = true; dayCount++;
        if (d !== fd && TEACHER_MAX_PER_DAY > 0 && dayCount > TEACHER_MAX_PER_DAY) warns.push('គ្រូ ' + m.teacher + ' មាន ' + dayCount + ' ម៉ោងក្នុងថ្ងៃ' + SCHED_DAYS[d] + ' (លើស ' + TEACHER_MAX_PER_DAY + ')');
        var run = 0, best = 0;
        occ.forEach(function (x) { run = x ? run + 1 : 0; if (run > best) best = run; });
        if (TEACHER_MAX_CONSECUTIVE > 0 && TEACHER_MAX_CONSECUTIVE < SCHED_PERIODS_PER_SESSION && best > TEACHER_MAX_CONSECUTIVE && m.subject.indexOf('电脑') === -1) warns.push('គ្រូ ' + m.teacher + ' បង្រៀនជាប់គ្នា ' + best + ' ម៉ោង (លើស ' + TEACHER_MAX_CONSECUTIVE + ')');
        if (d === 0 && (per === 3 || per === 4) && zhTeacher && m.teacher === zhTeacher) warns.push('班主任 ' + zhTeacher + ' មិនគួរបង្រៀនថ្នាក់ខ្លួនឯងថ្ងៃចន្ទ ម៉ោងទី ' + per);
      });
      // លុបសារស្ទួន
      var uniq = function (a) { var o = {}; return a.filter(function (x) { if (o[x]) return false; o[x] = true; return true; }); };
      reasons = uniq(reasons); warns = uniq(warns);
      cells[key] = { status: reasons.length ? 'block' : (warns.length ? 'warn' : 'ok'), reasons: reasons, warns: warns };
    }
  }
  return { group: group, cells: cells, members: members };
}

function getMoveMap(p) {
  requireAccess_();
  var sheet = getOrCreateTimetableSheet_();
  var data = sheet.getLastRow() > 0 ? sheet.getDataRange().getValues() : [[]];
  var a = moveAnalyze_(data, p || {});
  if (a.error) return { success: false, message: a.error };
  return { success: true, cells: a.cells };
}

function moveLesson_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = getOrCreateTimetableSheet_();
    ensureTimetableHeader_(sheet);
    var data = sheet.getDataRange().getValues();
    var a = moveAnalyze_(data, p || {});
    if (a.error) return { success: false, message: a.error };
    var td = Number(p.toDay), tp = Number(p.toPeriod);
    var cell = a.cells[td + '|' + tp];
    if (!cell || cell.status === 'same') return { success: false, message: 'ក្រឡាគោលដៅដូចដើម។' };
    if (cell.status === 'block') return { success: false, message: '⛔ មិនអាចរើបានទេ៖ ' + cell.reasons.join(' · ') };
    if (cell.status === 'warn' && !p.force) return { success: false, needConfirm: true, warnings: cell.warns, message: 'ត្រូវការបញ្ជាក់៖ ' + cell.warns.join(' · ') };
    var backup = backupTimetableSheet_();
    a.group.forEach(function (gi) {
      sheet.getRange(gi + 1, 5).setValue(td);       // ថ្ងៃ
      sheet.getRange(gi + 1, 7).setValue(tp);       // ម៉ោងទី
      sheet.getRange(gi + 1, 8).setValue(1);        // 🔒 ចាក់សោ (មិនបាត់ពេលចុច 排任课表)
    });
    SpreadsheetApp.flush();
    var detail = a.members.map(function (m) { return m.subject + ' (' + m.teacher + ')'; }).join(' + ') + ' · ថ្នាក់ ' + p.className + ' · ' + SCHED_DAYS[Number(p.day)] + ' ម៉ោងទី ' + p.period + ' → ' + SCHED_DAYS[td] + ' ម៉ោងទី ' + tp;
    return { success: true, message: '✅ បានរើមេរៀនទៅ ' + SCHED_DAYS[td] + ' ម៉ោងទី ' + tp + ' ហើយ 🔒 ចាក់សោ។' + (cell.warns.length ? ' (ការព្រមាន៖ ' + cell.warns.join(' · ') + ')' : ''), backup: backup, detail: detail,
             undo: { type: 'move', className: p.className, day: td, period: tp, toDay: Number(p.day), toPeriod: Number(p.period) } };
  } finally {
    lock.releaseLock();
  }
}

/* =====================================================================
 * 🚫 គ្រូមិនទំនេរ (教师不可用时间) — ម៉ោងដែលគ្រូមិនអាចបង្រៀន
 * រក្សាទុកក្នុង Sheet "教师不可用时间" (១ ជួរ = ១ ម៉ោងមិនទំនេរ)
 * ===================================================================== */
var SCHED_UNAVAIL_SHEET = "教师不可用时间";
var UNAVAIL_HEADER = ["姓名(教师)", "ID", "ថ្ងៃ(0-5)", "វេន(AM/PM)", "Period(1-4)", "ប្រភេទ (soft = ចង់ទំនេរ)"];
// 🟡 ចំណូលចិត្តទន់ (soft)៖ គ្រូ "ចង់ទំនេរ" ម៉ោងទាំងនេះ — ប្រព័ន្ធព្យាយាមចៀស តែអាចដាក់បើចាំបាច់ (មិនដូច "ទំនេរដាច់ខាត")
var SOFT_AVOID_PENALTY = 60;       // ទណ្ឌកម្មពេលដាក់មេរៀនក្នុងម៉ោងដែលគ្រូចង់ទំនេរ (ធំ = ចៀសខ្លាំង)
var SOFT_AVOID_MAP_ = {};          // { teacherName: { 'day-session-period': true } } — កំណត់ពេលបង្កើតកាលវិភាគ

function getOrCreateUnavailSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SCHED_UNAVAIL_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SCHED_UNAVAIL_SHEET);
    sh.getRange(1, 1, 1, UNAVAIL_HEADER.length).setValues([UNAVAIL_HEADER]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (!sh.getRange(1, 6).getValue()) {
    sh.getRange(1, 6).setValue(UNAVAIL_HEADER[5]).setFontWeight('bold');
  }
  return sh;
}

function isValidSlot_(day, session, period) {
  return day >= 0 && day < SCHED_DAYS.length && (session === 'AM' || session === 'PM') && period >= 1 && period <= SCHED_PERIODS_PER_SESSION;
}

/** { teacherName: { 'day-session-period': true } } */
function readUnavailableMap_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_UNAVAIL_SHEET);
  var map = {};
  if (!sh || sh.getLastRow() <= 1) return map;
  var data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0]) continue;
    if ((r[5] || '').toString().trim().toLowerCase() === 'soft') continue;     // soft = ចំណូលចិត្តទន់ (មិនមែនបង្ខំ)
    var day = Number(r[2]), session = (r[3] || '').toString().trim(), period = Number(r[4]);
    if (!isValidSlot_(day, session, period)) continue;
    var name = r[0].toString().trim();
    if (!map.hasOwnProperty(name)) map[name] = {};
    map[name][day + '-' + session + '-' + period] = true;
  }
  return map;
}

/** 🟡 { teacherName: { 'day-session-period': true } } — ម៉ោងដែលគ្រូ "ចង់ទំនេរ" (ទន់) */
function readSoftAvoidMap_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_UNAVAIL_SHEET);
  var map = {};
  if (!sh || sh.getLastRow() <= 1 || sh.getLastColumn() < 6) return map;
  var data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0] || (r[5] || '').toString().trim().toLowerCase() !== 'soft') continue;
    var day = Number(r[2]), session = (r[3] || '').toString().trim(), period = Number(r[4]);
    if (!isValidSlot_(day, session, period)) continue;
    var name = r[0].toString().trim();
    if (!map.hasOwnProperty(name)) map[name] = {};
    map[name][day + '-' + session + '-' + period] = true;
  }
  return map;
}
function getTeacherSoftAll() {
  requireAccess_();
  var m = readSoftAvoidMap_(), out = {};
  Object.keys(m).forEach(function (n) { out[n] = Object.keys(m[n]).map(function (k) { var a = k.split('-'); return a[0] + '|' + a[1] + '|' + a[2]; }); });
  return out;
}

/** សម្រាប់ UI៖ { teacherName: ['day|session|period', ...] } */
function getTeacherUnavailableAll() {
  requireAccess_();
  var m = readUnavailableMap_(), out = {};
  Object.keys(m).forEach(function (n) {
    out[n] = Object.keys(m[n]).map(function (k) { var a = k.split('-'); return a[0] + '|' + a[1] + '|' + a[2]; });
  });
  return out;
}

/** p = { teacherName, slots: [{day, session, period}] } — ជំនួសបញ្ជីម៉ោងមិនទំនេរទាំងអស់របស់គ្រូនោះ (slots ទទេ = លុបទាំងអស់) */
function saveTeacherUnavailable_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (!p || !p.teacherName) return { success: false, message: "សូមជ្រើសគ្រូជាមុនសិន។" };
    var teacherName = p.teacherName.toString().trim();
    var teacherId = '', found = false;
    getFullTeacherList().forEach(function (t) {
      if (t.name && t.name.toString().trim() === teacherName) { found = true; teacherId = t.id || ''; }
    });
    if (!found) return { success: false, message: "រកមិនឃើញគ្រូនេះក្នុងបញ្ជី 全教师 ទេ។" };

    var seen = {}, newRows = [];
    (p.slots || []).forEach(function (s) {
      var day = Number(s.day), period = Number(s.period), session = s.session;
      if (!isValidSlot_(day, session, period)) return;
      var key = day + '-' + session + '-' + period;
      if (seen[key]) return;
      seen[key] = true;
      newRows.push([teacherName, teacherId, day, session, period, '']);
    });
    // 🟡 ម៉ោងដែលចង់ទំនេរ (soft) — រំលងម៉ោងដែលបានកំណត់ទំនេរដាច់ខាតរួច
    var softSeen = {};
    (p.softSlots || []).forEach(function (s2) {
      var d2 = Number(s2.day), p2 = Number(s2.period), se2 = s2.session;
      if (!isValidSlot_(d2, se2, p2)) return;
      var k2 = d2 + '-' + se2 + '-' + p2;
      if (seen[k2] || softSeen[k2]) return;
      softSeen[k2] = true;
      newRows.push([teacherName, teacherId, d2, se2, p2, 'soft']);
    });

    var sh = getOrCreateUnavailSheet_();
    var width = UNAVAIL_HEADER.length;
    var existing = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, width).getValues() : [];
    var keep = existing.filter(function (r) { return r[0] && r[0].toString().trim() !== teacherName; });
    var all = keep.concat(newRows);
    if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, width).clearContent();
    if (all.length) sh.getRange(2, 1, all.length, width).setValues(all);

    // មេរៀនដែលបានរៀបរួចហើយ ហើយជាន់ម៉ោងមិនទំនេរថ្មី
    var overlaps = [];
    var tt = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
    if (tt && tt.getLastRow() > 1) {
      var td = tt.getDataRange().getValues();
      for (var i = 1; i < td.length; i++) {
        var r = td[i];
        if (!r[0] || r[0].toString().trim() !== teacherName) continue;
        if (seen[Number(r[4]) + '-' + r[5] + '-' + Number(r[6])]) {
          overlaps.push(SCHED_DAYS[Number(r[4])] + ' ' + (r[5] === 'AM' ? 'ព្រឹក' : 'រសៀល') + ' ម៉ោងទី ' + Number(r[6]) + ' — ' + r[2] + ' (' + r[3] + ')' + (isLockedFlag_(r[7]) ? ' 🔒' : ''));
        }
      }
    }
    return {
      success: true, count: newRows.length, overlaps: overlaps,
      message: newRows.length > 0
        ? "បានរក្សាទុកម៉ោងទំនេររបស់ " + teacherName + " ចំនួន " + newRows.length + " ម៉ោង។"
        : "បានលុបម៉ោងទំនេរទាំងអស់របស់ " + teacherName + " ហើយ។"
    };
  } finally {
    lock.releaseLock();
  }
}

/** លុបម៉ោងបង្រៀនមួយចេញពី 已排课表 */
function removeLesson_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
    if (!sheet) return { success: false, message: "រកមិនឃើញ Sheet 已排课表" };
    var data = sheet.getDataRange().getValues();
    for (var i = data.length - 1; i >= 1; i--) {
      var r = data[i];
      if (r[0].toString() === p.teacherName && r[3].toString() === p.className &&
          Number(r[4]) === Number(p.day) && r[5] === p.session && Number(r[6]) === Number(p.period)) {
        sheet.deleteRow(i + 1);
        return { success: true, message: "បានលុបម៉ោងនោះហើយ។" };
      }
    }
    return { success: false, message: "រកមិនឃើញម៉ោងដែលត្រូវលុប។" };
  } finally {
    lock.releaseLock();
  }
}


/* =====================================================================
 * 🗂️ បម្រុងទុក និងស្ដារ 已排课表 (Backup / Restore)
 * ===================================================================== */

/** ចម្លង 已排课表 ទៅ Sheet លាក់ឈ្មោះ "已排课表_备份_yyyyMMdd_HHmmss" រក្សាតែ TIMETABLE_BACKUP_KEEP កំណែចុងក្រោយ */
function backupTimetableSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!sheet || sheet.getLastRow() <= 1) return null;

  var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd_HHmmss');
  var name = TIMETABLE_BACKUP_PREFIX + stamp;
  var n = 1;
  while (ss.getSheetByName(name)) { name = TIMETABLE_BACKUP_PREFIX + stamp + '_' + (++n); }
  var copy = sheet.copyTo(ss);
  copy.setName(name);
  copy.hideSheet();

  var backups = ss.getSheets().filter(function (sh) { return sh.getName().indexOf(TIMETABLE_BACKUP_PREFIX) === 0; })
    .sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });   // ថ្មីបំផុតមុន
  for (var i = TIMETABLE_BACKUP_KEEP; i < backups.length; i++) ss.deleteSheet(backups[i]);
  return name;
}

/** បញ្ជីកំណែបម្រុងទុក (ថ្មីបំផុតមុន) */
function listTimetableBackups() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheets()
    .filter(function (sh) { return sh.getName().indexOf(TIMETABLE_BACKUP_PREFIX) === 0; })
    .sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; })
    .map(function (sh) {
      var raw = sh.getName().substring(TIMETABLE_BACKUP_PREFIX.length);   // 20261002_153045
      var m = raw.match(/^(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})/);
      var label = m ? (m[1] + '-' + m[2] + '-' + m[3] + ' ' + m[4] + ':' + m[5] + ':' + m[6]) : raw;
      return { name: sh.getName(), label: label, rows: Math.max(0, sh.getLastRow() - 1) };
    });
}

/** ស្ដារកំណែបម្រុងទុក — បម្រុងទុកកំណែបច្ចុប្បន្នជាមុនសិន ដើម្បីអាចត្រឡប់ក្រោយបាន */
function restoreTimetableBackup_impl_(backupName) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងកែកាលវិភាគ សូមរង់ចាំបន្តិច។" };
  try {
    if (!backupName || backupName.toString().indexOf(TIMETABLE_BACKUP_PREFIX) !== 0) {
      return { success: false, message: "ឈ្មោះកំណែបម្រុងទុកមិនត្រឹមត្រូវ។" };
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var src = ss.getSheetByName(backupName);
    if (!src) return { success: false, message: "រកមិនឃើញកំណែបម្រុងទុកនោះទេ។" };

    var data = src.getDataRange().getValues();      // អានមុន (ព្រោះការបម្រុងទុកថ្មីអាចលុបកំណែចាស់បំផុត)
    var savedCurrent = backupTimetableSheet_();     // បម្រុងទុកកំណែបច្ចុប្បន្ន
    var target = getOrCreateTimetableSheet_();
    target.clear();
    if (data.length > 0 && data[0].length > 0) {
      target.getRange(1, 1, data.length, data[0].length).setValues(data);
    }
    return {
      success: true,
      message: "បានស្ដារកាលវិភាគ (" + Math.max(0, data.length - 1) + " ម៉ោង) ដោយជោគជ័យ។" +
               (savedCurrent ? " កំណែមុនស្ដារត្រូវបានបម្រុងទុកផងដែរ។" : "")
    };
  } finally {
    lock.releaseLock();
  }
}


/* =====================================================================
 * 🔒 ម៉ោងចាក់សោ (Locked Lessons) — ម៉ោងដែលកំណត់ដោយដៃមិនបាត់ពេលចុច 排任课表
 * ===================================================================== */
function isLockedFlag_(v) {
  return v === 1 || v === true || String(v) === '1' || String(v).toUpperCase() === 'TRUE';
}

/** ប្រាកដថា 已排课表 មានក្បាលតារាង ៨ ជួរឈរ (រួមទាំង 🔒ចាក់សោ) */
function ensureTimetableHeader_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, TIMETABLE_HEADER.length).setValues([TIMETABLE_HEADER]);
  } else if (!sheet.getRange(1, 8).getValue()) {
    sheet.getRange(1, 8).setValue(TIMETABLE_HEADER[7]);
  }
}

/** អានម៉ោងដែលចាក់សោទាំងអស់ពី 已排课表 (ត្រួតពិនិត្យតម្លៃ ថ្ងៃ/វេន/period ត្រឹមត្រូវ) */
function readLockedLessons_() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
  if (!sheet || sheet.getLastRow() <= 1) return [];
  var data = sheet.getDataRange().getValues();
  var out = [];
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0] || !isLockedFlag_(r[7])) continue;
    var day = Number(r[4]), period = Number(r[6]), session = r[5];
    if (!(day >= 0 && day < SCHED_DAYS.length) || (session !== 'AM' && session !== 'PM') ||
        !(period >= 1 && period <= SCHED_PERIODS_PER_SESSION)) continue;
    out.push({ teacherName: r[0].toString(), teacherId: r[1], subject: r[2].toString(), className: r[3].toString(), day: day, session: session, period: period });
  }
  return out;
}

/** ចាក់សោ/ដោះសោ ម៉ោងមួយ  p = {teacherName, className, day, session, period, locked:boolean} */
function setLessonLock_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងកែកាលវិភាគ សូមរង់ចាំបន្តិច។" };
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
    if (!sheet) return { success: false, message: "រកមិនឃើញ Sheet 已排课表" };
    ensureTimetableHeader_(sheet);
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      var r = data[i];
      if (r[0].toString() === p.teacherName && r[3].toString() === p.className &&
          Number(r[4]) === Number(p.day) && r[5] === p.session && Number(r[6]) === Number(p.period)) {
        sheet.getRange(i + 1, 8).setValue(p.locked ? 1 : '');
        return { success: true, message: p.locked ? "បានចាក់សោម៉ោងនោះ 🔒" : "បានដោះសោម៉ោងនោះ 🔓" };
      }
    }
    return { success: false, message: "រកមិនឃើញម៉ោងនោះទេ។" };
  } finally {
    lock.releaseLock();
  }
}

/** ចាក់សោ/ដោះសោ ម៉ោងទាំងអស់របស់គ្រូម្នាក់ */
function setTeacherLessonsLock_impl_(teacherName, locked) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងកែកាលវិភាគ សូមរង់ចាំបន្តិច។" };
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SCHED_TIMETABLE_SHEET);
    if (!sheet || sheet.getLastRow() <= 1) return { success: false, message: "មិនទាន់មានកាលវិភាគទេ។" };
    ensureTimetableHeader_(sheet);
    var n = sheet.getLastRow() - 1;
    var names = sheet.getRange(2, 1, n, 1).getValues();
    var flags = sheet.getRange(2, 8, n, 1).getValues();
    var count = 0;
    for (var i = 0; i < n; i++) {
      if (names[i][0] && names[i][0].toString() === teacherName) { flags[i][0] = locked ? 1 : ''; count++; }
    }
    sheet.getRange(2, 8, n, 1).setValues(flags);
    return { success: true, count: count, message: (locked ? "បានចាក់សោ " : "បានដោះសោ ") + count + " ម៉ោង" };
  } finally {
    lock.releaseLock();
  }
}


/* =====================================================================
 * ✅ ជំហានទី ៣ — ពិនិត្យទិន្នន័យ 课程安排 / រក្សាទុកដោយសុវត្ថិភាព / លុបជួរ
 * ===================================================================== */

/** ជួយបំបែក "ឈ្មោះ (ID: x)" */
function splitTeacherFull_(full) {
  var name = full.toString(), id = '';
  if (name.indexOf('(ID:') !== -1) {
    var parts = name.split('(ID:');
    name = parts[0].trim();
    id = parts[1].replace(')', '').trim();
  }
  return { name: name.trim(), id: id };
}

/** គន្លឹះប្រៀបធៀបឈ្មោះ៖ ដកចន្លោះ, ប្តូរលេខពេញទទឹង (１２៣) ជាលេខធម្មតា, អក្សរតូច */
function normKey_(s) {
  return String(s == null ? '' : s)
    .replace(/[\uFF10-\uFF19]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); })
    .replace(/\s+/g, '')
    .toLowerCase();
}

/**
 * ពិនិត្យ 课程安排 មុនបង្កើតកាលវិភាគ
 * ត្រឡប់ { errors:[], warnings:[], rows:n } — មិនបិទផ្លូវ គ្រាន់តែព្រមាន
 */
function validateScheduleData() {
  requireAccess_();
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
  if (!sheet) return { errors: ["រកមិនឃើញ Sheet 课程安排"], warnings: [], rows: 0 };
  if (!scheduleLayoutOk_(sheet)) return { errors: [LAYOUT_ERROR_MSG], warnings: [], rows: 0 };
  return validateScheduleRows_(sheet.getDataRange().getValues());
}

/**
 * 🔍 ពិនិត្យមុនរក្សាទុក៖ សាកល្បងដាក់ទិន្នន័យថ្មី/កែ ចូលក្នុងតារាង (មិនទាន់សរសេរចូល Sheet) រួចត្រឡប់តែបញ្ហា (errors) ថ្មី
 * ដែលកើតឡើងដោយសារការរក្សាទុកនេះ (ជាន់ម៉ោង/ម៉ោងលើស/គ្រូស្ទួន...)។ គ្មានបញ្ហា → errors = []
 */
function precheckScheduleSave(formData) {
  try {
    requireAccess_();
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
    if (!sheet || !scheduleLayoutOk_(sheet)) return { errors: [] };
    var name = (formData.name || '').toString().trim();
    var teacherId = (formData.teacherId || '').toString().trim();
    if (!name) return { errors: [] };
    var roleType = (formData.roleType || '').toString().trim();
    var zhouhui = Number(formData.zhouhui) || 0;
    var isHomeroom = zhouhui > 0 && roleType && roleType !== '科任老师';
    var row = [formData.no || '', teacherId ? name + " (ID: " + teacherId + ")" : name, isHomeroom ? roleType : '科任老师', zhouhui];
    for (var k = 1; k <= SCHED_SLOT_COUNT; k++) {
      var sj = (formData['k' + k] || '').toString().trim();
      var cl = (formData['b' + k] || '').toString().trim();
      var hr = Number(formData['j' + k]) || 0;
      if (!sj && !cl && hr === 0) row.push('', '', 0); else row.push(sj, cl, hr);
    }
    row.push('');   // 合计 (មិនប្រើក្នុងការពិនិត្យ)
    var data = sheet.getDataRange().getValues();
    var editIndex = formData.editIndex ? Number(formData.editIndex) : 0;
    // ករណីស្ទួនគ្រូ/班主任 ត្រូវបានចាប់ដោយការរក្សាទុកផ្ទាល់ (សារជាក់លាក់ជាង) → រំលងទីនេះ
    for (var d = 2; d < data.length; d++) {
      if (d + 1 === editIndex) continue;
      var r0 = data[d];
      if (!r0 || !r0[1]) continue;
      if (splitTeacherFull_(r0[1]).name === name) return { errors: [] };
      if (isHomeroom && String(r0[2] || '').trim() === roleType) return { errors: [] };
    }
    var cand = data.slice();
    if (editIndex >= 3 && editIndex <= data.length) cand[editIndex - 1] = row; else cand.push(row);
    var after = validateScheduleRows_(cand);
    if (!after.errors.length) return { errors: [] };
    var before = validateScheduleRows_(data), had = {};
    before.errors.forEach(function (e) { had[e] = true; });
    return { errors: after.errors.filter(function (e) { return !had[e]; }) };   // តែបញ្ហាដែលកើតពីការរក្សាទុកនេះ
  } catch (err) {
    return { errors: [] };   // ពិនិត្យមិនបាន → មិនរារាំងការរក្សាទុក
  }
}

function validateScheduleRows_(data) {
  var errors = [], warnings = [];

  var idOwner = {}, seenTeacher = {}, namesToIds = {}, homeroom = {}, classHours = {}, classSubjHrs = {}, teacherHours = {};
  var maxClassHours = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION;   // 24 — ១ ថ្ងៃ+ម៉ោងទី = ១ មុខវិជ្ជា
  var maxTeacherHours = maxClassHours * 2;                              // 48 — ព្រឹក + រសៀល
  var rows = 0;
  var computerMain = {}, computerAssist = {};
  var teacherSeenFull = {}, classFirstRow = {};   // សម្រាប់ប្រៀបធៀបជាមួយ Sheet មេ (全教师 / 班级与班主任)
  var teacherSets = {};      // tkey -> [ {name, items:{ 'មុខវិជ្ជា ថ្នាក់ N节': true }} ] (ឈុតទិន្នន័យនីមួយៗរបស់គ្រូម្នាក់)
  var classSubjTeachers = {};   // 'ថ្នាក់|មុខវិជ្ជា' -> { cls, subj, names:{} } (រកថ្នាក់+មុខវិជ្ជាតែមួយ មានគ្រូលើស ១ នាក់)

  for (var i = 2; i < data.length; i++) {
    var r = data[i];
    if (!r || !r[1]) continue;
    rows++;
    var rowNo = i + 1;
    var t = splitTeacherFull_(r[1]);
    var who = 'គ្រូ ' + t.name;   // មិនប្រើលេខជួរ — បង្ហាញជាខ្លឹមសារ

    var tkey = t.name + '|' + t.id;
    if (!teacherSeenFull[tkey]) teacherSeenFull[tkey] = { name: t.name, id: t.id, row: rowNo };
    var curSet = { items: {}, list: [] };
    (teacherSets[tkey] = teacherSets[tkey] || []).push(curSet);
    if (!seenTeacher[tkey]) seenTeacher[tkey] = rowNo;
    if (t.id) {
      if (idOwner[t.id] && idOwner[t.id] !== t.name) errors.push('ID ' + t.id + ' ត្រូវបានប្រើដោយគ្រូពីរនាក់ (' + idOwner[t.id] + ' និង ' + t.name + ')');
      else idOwner[t.id] = t.name;
    }
    if (!namesToIds[t.name]) namesToIds[t.name] = {};
    namesToIds[t.name][t.id] = true;

    var roleType = r[2] ? r[2].toString().trim() : '';
    var zhouhui = Number(r[3]) || 0;
    if (zhouhui % 1 !== 0) errors.push('⚠️ ' + who + ': 周会 = ' + r[3] + ' (មិនមែនចំនួនគត់) — ជួរ ' + rowNo + ' ជួរ D');
    var isHomeroom = roleType && roleType !== '科任老师';
    if (isHomeroom) {
      var hrCls = splitHomeroom_(roleType);   // 班主任 ច្រើនថ្នាក់ក្នុងក្រឡាតែមួយ ("一上1、幼一4") → រាប់ជាថ្នាក់នីមួយៗ
      var hrEach = hrCls.length > 1 ? Math.max(1, Math.floor(zhouhui / hrCls.length)) : zhouhui;
      if (zhouhui <= 0) warnings.push(who + ' ជា班主任 ថ្នាក់ ' + roleType + ' តែ 周会 = 0');
      hrCls.forEach(function (hc) {
      if (homeroom[hc] && homeroom[hc] !== t.name) errors.push('ថ្នាក់ ' + hc + ' មាន班主任 ពីរនាក់៖ ' + homeroom[hc] + ' និង ' + t.name + ' — ត្រូវមានតែ ១ នាក់');
      else if (!homeroom[hc]) homeroom[hc] = t.name;
      curSet.items['周会 ' + hc + ' ' + hrEach + '节'] = true; curSet.list.push('周会 ' + hc + ' ' + hrEach + '节');
      if (!classFirstRow[hc]) classFirstRow[hc] = rowNo;
      classHours[hc] = (classHours[hc] || 0) + hrEach;
      });
    }
    var total = zhouhui;
    var seenPair = {};
    var colIdx = 4;
    for (var k = 1; k <= SCHED_SLOT_COUNT; k++) {
      colIdx = slotCol_(k);
      var subj = r[colIdx] ? r[colIdx].toString().trim() : '';
      var cls = r[colIdx + 1] ? r[colIdx + 1].toString().trim() : '';
      var hrs = Number(r[colIdx + 2]) || 0;
      colIdx += 3;
      if (!subj && !cls && hrs <= 0) continue;
      if (!subj || !cls || hrs <= 0) {
        errors.push(who + ': មុខវិជ្ជាទី ' + k + ' មិនពេញលេញ [' + (subj || '?') + ' / ' + (cls || '?') + ' / ' + (hrs || '?') + '节] — ត្រូវមាន មុខវិជ្ជា + ថ្នាក់ + ម៉ោង > 0');
        continue;
      }
      if (hrs % 1 !== 0 && !(halfHourAllowed_(subj, cls) && hrs % 0.5 === 0)) errors.push('⚠️ ' + who + ': ' + subj + ' ថ្នាក់ ' + cls + ' 节数 = ' + r[colIdx - 1] + ' (ម៉ោងទសភាគអនុញ្ញាតតែ 0.5 សម្រាប់ 电脑协助 / 美术-体育 中学部) — ជួរ ' + rowNo + ' មុខវិជ្ជាទី ' + k + ' (ជួរ ' + colLetter_(colIdx) + ')');
      var pk = subj + '|' + cls;
      if (seenPair[pk]) warnings.push(who + ': ' + subj + ' ថ្នាក់ ' + cls + ' ស្ទួនក្នុងតារាងរបស់គ្រូតែមួយ');
      var itemTxt = subj + ' ' + cls + ' ' + hrs + '节';
      curSet.items[itemTxt] = true; curSet.list.push(itemTxt);
      if (subj.indexOf('协助') === -1) {
        var csk = cls + '|' + subj;
        var cso = classSubjTeachers[csk] || (classSubjTeachers[csk] = { cls: cls, subj: subj, names: {} });
        cso.names[t.name] = true;
      }
      seenPair[pk] = true;
      total += hrs;
      var isAssist = subj.indexOf('协助') !== -1;
      if (subj.indexOf('电脑') !== -1) { if (isAssist) computerAssist[cls] = rowNo; else computerMain[cls] = true; }
      if (!isAssist) {   // 协助 ចូលរួមម៉ោង 主教 មិនរាប់ម៉ោងថ្នាក់បន្ថែម
        // ថ្នាក់+មុខវិជ្ជាតែមួយ រាប់ម៉ោង ១ ដង (បើមានគ្រូលើស ១ នាក់ គឺជាកំហុសជាន់ម៉ោង រាយការណ៍ដាច់ដោយឡែក មិនធ្វើឲ្យម៉ោងថ្នាក់ហួសប្រមាណ)
        var chk = cls + '|' + subj, prevH = classSubjHrs[chk] || 0;
        if (hrs > prevH) { classHours[cls] = (classHours[cls] || 0) + (hrs - prevH); classSubjHrs[chk] = hrs; }
      }
      if (!classFirstRow[cls]) classFirstRow[cls] = rowNo;
    }
    teacherHours[t.name] = (teacherHours[t.name] || 0) + total;
  }

  // ---- 👥 គ្រូម្នាក់មានទិន្នន័យច្រើនជុំ (ស្ទួន) — ប្រាប់តាមខ្លឹមសារ មិនមែនលេខជួរ ----
  Object.keys(teacherSets).forEach(function (k) {
    var sets = teacherSets[k];
    if (sets.length < 2) return;
    var nm = k.split('|')[0];
    var a = sets[0], diffs = [];
    var allSame = true;
    for (var q = 1; q < sets.length; q++) {
      var b = sets[q];
      var onlyA = a.list.filter(function (x) { return !b.items[x]; });
      var onlyB = b.list.filter(function (x) { return !a.items[x]; });
      if (onlyA.length || onlyB.length) {
        allSame = false;
        diffs.push('ឈុតទី ១ មានតែ [' + (onlyA.join(', ') || '—') + '] ចំណែកឈុតទី ' + (q + 1) + ' មានតែ [' + (onlyB.join(', ') || '—') + ']');
      }
    }
    errors.push('គ្រូ ' + nm + ' មានទិន្នន័យ ' + sets.length + ' ឈុតក្នុង 课程安排 — ' +
      (allSame ? 'ដូចគ្នាទាំងស្រុង (លុបឈុតដែលស្ទួនចេញ ទុកតែ ១)' : 'ខុសគ្នា៖ ' + diffs.join(' ; ') + ' (ទុកតែឈុតត្រឹមត្រូវ ១)'));
  });

  // ---- 📚 ថ្នាក់ + មុខវិជ្ជាតែមួយ មានគ្រូលើស ១ នាក់ ----
  Object.keys(classSubjTeachers).forEach(function (k) {
    var o = classSubjTeachers[k], ns = Object.keys(o.names);
    if (ns.length > 1) errors.push('ថ្នាក់ ' + o.cls + ' មុខវិជ្ជា ' + o.subj + ' មានគ្រូ ' + ns.length + ' នាក់៖ ' + ns.join(' និង ') + ' — ជាន់ម៉ោងគ្នា (ថ្នាក់ ១ មុខវិជ្ជា ១ ត្រូវមានគ្រូ ១ នាក់ លើកលែងតែ 电脑 主教+协助) សូមទុកតែ ១ នាក់');
  });

  // ---- ប្រៀបធៀបជាមួយបញ្ជីមេ៖ គ្រូក្នុង 全教师 ----
  try {
    var masterTeachers = getFullTeacherList();
    if (masterTeachers.length > 0) {
      var idsByName = {};
      masterTeachers.forEach(function (m) {
        var k = normKey_(m.name);
        if (!idsByName[k]) idsByName[k] = [];
        idsByName[k].push(String(m.id == null ? '' : m.id).trim());
      });
      Object.keys(teacherSeenFull).forEach(function (k) {
        var s = teacherSeenFull[k];
        var ids = idsByName[normKey_(s.name)];
        if (!ids) {
          warnings.push('គ្រូ ' + s.name + ' មិនមានក្នុង Sheet 全教师 — សូមពិនិត្យការវាយឈ្មោះ');
        } else if (s.id) {
          // ប្រៀបធៀបតែផ្នែកលេខ (T-B000096 = 96) ដើម្បីកុំព្រមានខុស
          var digs = function (x) { var d = String(x).replace(/\D/g, ''); return d ? String(parseInt(d, 10)) : String(x).trim(); };
          var okId = ids.some(function (m) { return String(m).trim() === String(s.id).trim() || digs(m) === digs(s.id); });
          if (!okId) warnings.push('គ្រូ ' + s.name + ' ID ' + s.id + ' មិនត្រូវនឹង 全教师 (ID: ' + ids.filter(Boolean).join(', ') + ')');
        }
      });
    }
  } catch (err) { /* មិនបិទផ្លូវ — រំលងការពិនិត្យនេះ */ }

  // ---- ប្រៀបធៀបជាមួយបញ្ជីមេ៖ ថ្នាក់ក្នុង 班级与班主任 ----
  try {
    var masterClasses = getClassListRaw_();
    if (masterClasses.length > 0) {
      var exactMaster = {}, keyMaster = {};
      masterClasses.forEach(function (c) { exactMaster[c] = true; keyMaster[normKey_(c)] = c; });
      Object.keys(classFirstRow).forEach(function (c) {
        if (exactMaster[c]) return;
        var near = keyMaster[normKey_(c)];
        if (near) {
          warnings.push('ថ្នាក់ "' + c + '" វាយខុសទម្រង់ — ក្នុង 班级与班主任 គឺ "' + near + '" (ប្រព័ន្ធចាត់ទុកជាថ្នាក់ផ្សេងគ្នា)');
        } else {
          warnings.push('ថ្នាក់ "' + c + '" មិនមានក្នុង Sheet 班级与班主任');
        }
      });
    }
  } catch (err) { /* មិនបិទផ្លូវ */ }

  // ---- បន្ទុកគ្រូ៖ ម៉ោងសរុប/សប្តាហ៍ ធៀបនឹងអតិបរមា/ថ្ងៃ ----
  if (TEACHER_MAX_PER_DAY > 0) {
    var weekCap = Math.min(TEACHER_MAX_PER_DAY * SCHED_DAYS.length, 2 * SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION);   // គ្រូបង្រៀនបានទាំង ២ វេន → អតិបរមា = ម៉ោង/ថ្ងៃ × ៦ ថ្ងៃ
    Object.keys(teacherHours).forEach(function (n) {
      if (teacherHours[n] > weekCap) warnings.push('គ្រូ ' + n + ' មាន ' + teacherHours[n] + ' ម៉ោង/សប្តាហ៍ លើសអតិបរមា ' + weekCap + ' — នឹងមាន conflict');
    });
  }

  // ---- ក្បួនមុខវិជ្ជា (科目规则) ----
  try {
    var vRules = readSubjectRules_(), vKeys = Object.keys(vRules);
    if (vKeys.length) {
      var vReq2 = buildLessonRequirements(data), seenSubj = {};
      vReq2.forEach(function (q) { seenSubj[q.subject.toString().trim()] = true; seenSubj[subjectBase_(q.subject)] = true; });
      vKeys.forEach(function (k) {
        var ru = vRules[k];
        if (!seenSubj[k] && !seenSubj[subjectBase_(k)]) warnings.push('科目规则: "' + k + '" មិនត្រូវនឹងមុខវិជ្ជាណាក្នុង 课程安排 ទេ (ពិនិត្យអក្ខរាវិរុទ្ធ)');
        if (Object.keys(ru.banned).length >= SCHED_PERIODS_PER_SESSION) errors.push('科目规则: "' + k + '" ហាមគ្រប់ម៉ោងទាំង ' + SCHED_PERIODS_PER_SESSION + ' — មិនអាចដាក់បានទេ');
        if (ru.pair && ru.maxPerDay === 1) warnings.push('科目规则: "' + k + '" ជាប់គ្នា ២ម៉ោង (连堂) តែកំណត់អតិបរមា ១ម៉ោង/ថ្ងៃ — ក្បួន 连堂 នឹងមិនប្រើ');
      });
      vReq2.forEach(function (q) {
        var ru2 = lookupSubjectRule_(vRules, q.subject);
        if (ru2 && ru2.maxPerDay > 0 && q.hours > ru2.maxPerDay * SCHED_DAYS.length) {
          warnings.push('ថ្នាក់ ' + q.className + ' មុខវិជ្ជា ' + q.subject + ' មាន ' + q.hours + ' ម៉ោង លើសអតិបរមា ' + ru2.maxPerDay + '/ថ្ងៃ × ' + SCHED_DAYS.length + ' ថ្ងៃ — នឹងមាន conflict');
        }
      });
    }
  } catch (err) { /* មិនបិទផ្លូវ */ }

  // ---- ម៉ោងមិនទំនេររបស់គ្រូ ----
  try {
    var uMap = readUnavailableMap_();
    var uShift = computeClassShiftMap(buildLessonRequirements(data));
    var totalSlots = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION;   // គ្រូ ១ មេរៀន/ម៉ោង → ២៤ ម៉ោង/សប្តាហ៍
    Object.keys(uMap).forEach(function (n) {
      var cnt = 0;   // រាប់តែម៉ោងដែលមិនទំនេរទាំងព្រឹក និងរសៀល (បើមួយវេនទំនេរ ម៉ោងនោះនៅតែប្រើបាន)
      for (var dd = 0; dd < SCHED_DAYS.length; dd++) for (var pp = 1; pp <= SCHED_PERIODS_PER_SESSION; pp++) if (uMap[n][dd + '-AM-' + pp] && uMap[n][dd + '-PM-' + pp]) cnt++;
      if (teacherHours[n] === undefined) return;   // គ្រូនេះមិនមានក្នុង 课程安排
      if (teacherHours[n] > totalSlots - cnt) {
        errors.push('គ្រូ ' + n + ' មានម៉ោងត្រូវបង្រៀន ' + teacherHours[n] + ' តែម៉ោងទំនេរមាន ' + (totalSlots - cnt) + ' (មិនទំនេរ ' + cnt + ' ម៉ោង)');
      }
    });
    Object.keys(homeroom).forEach(function (cls) {
      var hn = homeroom[cls], u = Object.prototype.hasOwnProperty.call(uMap, hn) ? uMap[hn] : null;
      if (!u) return;
      var sh = uShift[cls] || { type: 'single', session: 'AM' };
      var mainSess = sh.type === 'double' ? 'AM' : (sh.session || 'AM');
      if (u['0-' + mainSess + '-1']) warnings.push('班主任 ' + hn + ' (ថ្នាក់ ' + cls + ') មិនទំនេរថ្ងៃចន្ទ ម៉ោងទី ១ — 周会 ត្រូវនៅម៉ោងនេះ ប៉ុន្តែនឹងត្រូវដាក់ទៅម៉ោងផ្សេង');
    });
  } catch (err) { /* មិនបិទផ្លូវ */ }

  // ---- សមត្ថភាពបន្ទប់ពិសេស (室数) តាមក្រុមបន្ទប់ ----
  try {
    var rRules = readSubjectRules_();
    var rReqs = buildLessonRequirements(data);
    var rShift = computeClassShiftMap(rReqs);
    var perGC = {};   // 'group||class' -> { group, cap, cls, hours, comp }
    rReqs.forEach(function (q) {
      var sj = q.subject.toString();
      if (sj.indexOf('协助') !== -1) return;    // 协助 ចូលរួមក្នុងម៉ោងរបស់ 主教
      var rm = roomInfoFor_(rRules, sj);
      if (!rm) return;
      var key = rm.group + '||' + q.className;
      if (!perGC[key]) perGC[key] = { group: rm.group, cap: rm.cap, cls: q.className, hours: 0, comp: false };
      perGC[key].hours += q.hours;
      if (subjectBase_(sj) === '电脑') perGC[key].comp = true;
    });
    var perG = {};
    Object.keys(perGC).forEach(function (k) {
      var x = perGC[k];
      var hrs = x.comp ? Math.ceil(x.hours / 2) * 2 : x.hours;     // 电脑 ប្រើ block ២ម៉ោងពេញ
      var sh = rShift[x.cls] || { type: 'single', session: 'AM' };
      if (!perG[x.group]) perG[x.group] = { cap: x.cap, AM: 0, PM: 0, both: 0 };
      if (sh.type === 'double') perG[x.group].both += hrs; else perG[x.group][sh.session || 'AM'] += hrs;
    });
    Object.keys(perG).forEach(function (g) {
      var q = perG[g];
      var capHrs = (SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION - 2) * q.cap;   // ក្នុង ១ វេន (ដក ២ម៉ោងថ្ងៃចន្ទដែលកក់ទុក)
      var total = q.AM + q.PM + q.both;
      if (q.AM > capHrs || q.PM > capHrs || total > capHrs * 2) {
        errors.push('បន្ទប់ "' + g + '" (' + q.cap + ' បន្ទប់) មិនគ្រប់គ្រាន់៖ ត្រូវការ ' + total + ' ម៉ោង/សប្តាហ៍ តែសមត្ថភាពអតិបរមា ' + (capHrs * 2) + ' ម៉ោង (ព្រឹក ' + capHrs + ' + រសៀល ' + capHrs + ')');
      }
    });
    // ក្រុមបន្ទប់ដែលប្រកាសចំនួនបន្ទប់ខុសគ្នា
    var declared = {};
    Object.keys(rRules).forEach(function (k) {
      var ru = rRules[k];
      if (ru.roomCount > 0) { var g2 = ru.roomGroup || subjectBase_(k); (declared[g2] = declared[g2] || {})[ru.roomCount] = true; }
    });
    Object.keys(declared).forEach(function (g3) {
      var nums = Object.keys(declared[g3]);
      if (nums.length > 1) warnings.push('科目规则: ក្រុមបន្ទប់ "' + g3 + '" ប្រកាសចំនួនបន្ទប់ខុសគ្នា (' + nums.join(', ') + ') — ប្រើចំនួនតូចជាងគេ');
    });

    // ---- 🖥️ សមត្ថភាពគ្រូ 电脑 ម្នាក់ៗ (ក្បួន៖ អតិបរមា COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY ថ្នាក់/ថ្ងៃ ទោះ 主教 ឬ 协助) ----
    if (COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY > 0) {
      var cTeach = {};   // teacherFull -> { blocks, sessions:{AM,PM}, classes:[] }
      rReqs.forEach(function (q) {
        if (subjectBase_(q.subject.toString()) !== '电脑') return;
        var ct = cTeach[q.teacherFull] || (cTeach[q.teacherFull] = { blocks: 0, sessions: {}, classes: {} });
        ct.blocks += Math.ceil(q.hours / 2);   // ១ ថ្នាក់ = ១ block (២ម៉ោង) ទោះមានតែ ១ម៉ោងក៏ត្រូវ block ពេញ
        ct.classes[q.className] = true;
        var shc = rShift[q.className] || { type: 'single', session: 'AM' };
        if (shc.type === 'double') { ct.sessions.AM = true; ct.sessions.PM = true; } else ct.sessions[shc.session || 'AM'] = true;
      });
      var compRoomCap = (roomInfoFor_(rRules, '电脑') || { cap: COMPUTER_ROOM_COUNT }).cap;
      var perDayBlocks = COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY;   // បន្ទប់ ២ = ចំនួនថ្នាក់ព្រមគ្នា មិនកំណត់ម៉ោងគ្រូម្នាក់
      Object.keys(cTeach).forEach(function (tf) {
        var ct = cTeach[tf], nSess = Object.keys(ct.sessions).length || 1;
        // ថ្ងៃចន្ទ៖ ម៉ោងទី ១-២ ត្រូវកក់ទុក → មាន block តែ [3,4] ក្នុងមួយវេន / ថ្ងៃដទៃ៖ ២ block ក្នុងមួយវេន
        var capBlocks = Math.min(perDayBlocks, nSess) + Math.min(perDayBlocks, nSess * 2) * (SCHED_DAYS.length - 1);
        var tn = splitTeacherFull_(tf).name || tf;
        if (ct.blocks > capBlocks) {
          errors.push('គ្រូ 电脑 ' + tn + ' ត្រូវបង្រៀន ' + ct.blocks + ' ថ្នាក់ (block ២ម៉ោង) តែសមត្ថភាពអតិបរមា ' + capBlocks + ' block/សប្តាហ៍ (អតិបរមា ' + perDayBlocks + ' ថ្នាក់/ថ្ងៃ) — ម៉ោងខ្លះនឹងដាក់មិនបាន');
        } else if (ct.blocks >= capBlocks - 1 && capBlocks > 0) {
          warnings.push('គ្រូ 电脑 ' + tn + ' មាន ' + ct.blocks + '/' + capBlocks + ' block 电脑/សប្តាហ៍ — ជិតពេញសមត្ថភាព អាចធ្វើឲ្យកាលវិភាគពិបាកដាក់');
        }
      });
    }
  } catch (err) { /* មិនបិទផ្លូវ */ }

  // (ការត្រួតពិនិត្យសមត្ថភាពគ្រូ 电脑 ធ្វើរួចខាងលើ ដោយគិតតាមវេនរបស់ថ្នាក់)

  Object.keys(computerAssist).forEach(function (c) {
    if (!computerMain[c]) warnings.push('ថ្នាក់ ' + c + ' មាន 电脑 (协助) តែគ្មាន 电脑 (主教) — 协助 នឹងត្រូវដាក់ម៉ោងដាច់ដោយឡែក');
  });
  Object.keys(classHours).forEach(function (c) {
    if (classHours[c] > maxClassHours) {
      errors.push('ថ្នាក់ ' + c + ' មានម៉ោងសរុប ' + classHours[c] + ' > ' + maxClassHours + ' (មិនអាចដាក់ចុះអស់បានទេ)');
    }
    if (!homeroom[c]) warnings.push('ថ្នាក់ ' + c + ' មិនមាន班主任 (周会) ទេ');
  });
  Object.keys(teacherHours).forEach(function (n) {
    if (teacherHours[n] > maxTeacherHours) errors.push('គ្រូ ' + n + ' មានម៉ោងសរុប ' + teacherHours[n] + ' > ' + maxTeacherHours);
  });
  Object.keys(namesToIds).forEach(function (n) {
    if (Object.keys(namesToIds[n]).length > 1) {
      warnings.push('ឈ្មោះ ' + n + ' មានច្រើន ID — ការមើលកាលវិភាគតាមឈ្មោះអាចច្រឡំគ្នា');
    }
  });

  // ---- ⛔ ជាន់ម៉ោងគ្នាដែលមិនអាចចៀសបាន (ត្រួតពិនិត្យមុន 排任课表) ----
  try {
    var cReqs2 = buildLessonRequirements(data);
    var cShift2 = computeClassShiftMap(cReqs2);
    var forced = {};     // 'វេន|ម៉ោងទី|គ្រូ' -> { label, classes:{} }   (周会 = ចន្ទ ម៉ោងទី១ / 中文,华文 = ចន្ទ ម៉ោងទី២)
    var sessOnly = {};   // គ្រូ -> { AM, PM } ម៉ោងសរុបក្នុងថ្នាក់វេនតែមួយ
    cReqs2.forEach(function (q) {
      var sh = cShift2[q.className] || { type: 'single', session: 'AM' };
      var mainS = sh.type === 'double' ? 'AM' : (sh.session || 'AM');
      var subj = String(q.subject || '').trim();
      var period = 0, label = '';
      if (subj === '周会') { period = 1; label = '周会'; }
      // 中文/华文 មិនត្រូវបានចាត់ជា "ដាច់ខាត" ទៀតទេ — បើគ្រូជាន់ម៉ោង ប្រព័ន្ធនឹងរើទៅម៉ោងទី៣ ដោយស្វ័យប្រវត្តិ
      if (period) {
        var fk = mainS + '|' + period + '|' + q.teacherName + '|' + sh.type + ':' + (sh.type === 'double' ? '' : (sh.session || 'AM'));   // ថ្នាក់ 单班/双班 (វេនខុសគ្នា) អាចមាន 周会 ម៉ោងទី ១ ទាំងពីរ
        var fo = forced[fk] || (forced[fk] = { teacher: q.teacherName, session: mainS, period: period, items: {} });
        fo.items[label + ' ថ្នាក់ ' + q.className] = true;
      }
      if (sh.type !== 'double' && subj.indexOf('协助') === -1) {
        var so = sessOnly[q.teacherName] || (sessOnly[q.teacherName] = { AM: 0, PM: 0 });
        so[sh.session || 'AM'] += Number(q.hours) || 0;
      }
    });
    Object.keys(forced).forEach(function (fk) {
      var fo = forced[fk], list = Object.keys(fo.items);
      if (list.length > 1) {
        warnings.push('⚠️ គ្រូ ' + fo.teacher + ' ជា 班主任 (周会) ច្រើនថ្នាក់ ' + list.join(' និង ') + ' — 周会 ត្រូវនៅថ្ងៃចន្ទ ម៉ោងទី ១ ក្នុងម៉ោងតែមួយ ប្រព័ន្ធនឹងរើថ្នាក់ក្រោយទៅម៉ោងបន្ទាប់ដើម្បីកុំឲ្យជាន់គ្នា');
      }
    });
    var perSessCap = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION;   // ២៤ ម៉ោង/វេន/សប្តាហ៍
    Object.keys(sessOnly).forEach(function (n) {
      ['AM', 'PM'].forEach(function (ss) {
        if (sessOnly[n][ss] > perSessCap) errors.push('⛔ ជាន់ម៉ោង៖ គ្រូ ' + n + ' មានម៉ោងក្នុងថ្នាក់វេន' + (ss === 'AM' ? 'ព្រឹក' : 'រសៀល') + ' ' + sessOnly[n][ss] + ' ម៉ោង លើសចំនួនម៉ោងក្នុងវេននោះ (' + perSessCap + ' ម៉ោង/សប្តាហ៍)');
      });
    });
  } catch (err) { /* មិនបិទផ្លូវ */ }

  return { errors: errors, warnings: warnings, rows: rows };
}

/**
 * 🎨 រកក្រុមជាន់ម៉ោង សម្រាប់ដាក់ពណ៌ក្នុងតារាង 任课明细表 (Index.html)
 * ដំណើរការលើទិន្នន័យពិតក្នុង Sheet 课程安排 រាល់ពេលហៅ → ដូច្នេះទោះបញ្ចូលតាម Google Sheet ផ្ទាល់ ឬតាម Webapp ក៏ចាប់បានដែរ។
 * ក្បួនដូចគ្នានឹង validateScheduleRows_ (សារក្នុងប្រអប់ "មិនអាចបង្កើតកាលវិភាគបាន")៖
 *   (១) ថ្នាក់+មុខវិជ្ជាតែមួយ មានគ្រូលើស ១ នាក់ (លើកលែង 协助)            → kind = 'subject'
 *   (២) គ្រូម្នាក់ ត្រូវបង្រៀន 周会 / 中文 / 华文 ច្រើនថ្នាក់ ក្នុងម៉ោងតែមួយ  → kind = 'slot'
 * ត្រឡប់ { groups:[ { kind, title, teachers:[...], cells:[ {r:ជួរក្នុង Sheet(១-based), c:ជួរចាប់ផ្តើម(០-based), w:ទទឹង} ] } ] }
 */
function getScheduleConflictGroups() {
  requireAccess_();
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
    if (!sheet) return { groups: [] };
    var data = sheet.getDataRange().getValues();
    var shiftMap = {};
    try { shiftMap = computeClassShiftMap(buildLessonRequirements(data)) || {}; } catch (e) { shiftMap = {}; }

    var subj = {}, subjOrder = [];      // 'ថ្នាក់|មុខវិជ្ជា' -> { cls, subj, names:{}, cells:[] }
    var forced = {}, forcedOrder = [];  // 'វេន|ម៉ោងទី|គ្រូ' -> { teacher, period, session, items:{}, cells:[] }

    function addForced_(teacher, cls, label, period, cell) {
      var sh = shiftMap[cls] || { type: 'single', session: 'AM' };
      var mainS = sh.type === 'double' ? 'AM' : (sh.session || 'AM');
      var fk = mainS + '|' + period + '|' + teacher;
      var fo = forced[fk];
      if (!fo) { fo = forced[fk] = { teacher: teacher, period: period, session: mainS, items: {}, cells: [] }; forcedOrder.push(fk); }
      fo.items[label + ' ' + cls] = true;
      fo.cells.push(cell);
    }

    for (var i = 2; i < data.length; i++) {
      var r = data[i];
      if (!r || !r[1]) continue;
      var t = splitTeacherFull_(r[1]);
      var roleType = r[2] ? r[2].toString().trim() : '';
      var zh = Number(r[3]) || 0;
      if (roleType && roleType !== '科任老师' && zh > 0) splitHomeroom_(roleType).forEach(function (hc) { addForced_(t.name, hc, '周会', 1, { r: i + 1, c: 3, w: 1 }); });
      for (var k = 1; k <= SCHED_SLOT_COUNT; k++) {
        var ci = slotCol_(k);
        var sj = r[ci] ? r[ci].toString().trim() : '';
        var cl = r[ci + 1] ? r[ci + 1].toString().trim() : '';
        var hr = Number(r[ci + 2]) || 0;
        if (!sj || !cl || hr <= 0) continue;
        var cell = { r: i + 1, c: ci, w: 3, t: t.name, s: sj, cl: cl };
        if (sj.indexOf('协助') === -1) {
          var sk = cl + '|' + sj;
          var so = subj[sk];
          if (!so) { so = subj[sk] = { cls: cl, subj: sj, names: {}, cells: [] }; subjOrder.push(sk); }
          so.names[t.name] = true;
          so.cells.push(cell);
        }
        // 中文/华文 ជាន់ម៉ោង (单班/双班) មិនមែនកំហុសទៀតទេ — ប្រព័ន្ធរើទៅម៉ោងទី៣ ដោយស្វ័យប្រវត្តិ
      }
    }

    var groups = [];
    subjOrder.forEach(function (sk) {
      var o = subj[sk], ns = Object.keys(o.names);
      if (ns.length > 1) groups.push({ kind: 'subject', title: 'ថ្នាក់ ' + o.cls + ' · ' + o.subj, teachers: ns, cells: o.cells });
    });
    forcedOrder.forEach(function (fk) {
      var fo = forced[fk], list = Object.keys(fo.items);
      if (list.length > 1) groups.push({ kind: 'slot', title: 'គ្រូ ' + fo.teacher + ' · ' + list.join(' + ') + ' (ម៉ោងតែមួយ)', teachers: [fo.teacher], cells: fo.cells });
    });
    return { groups: groups };
  } catch (err) {
    return { groups: [], error: String(err && err.message || err) };
  }
}

/**
 * រក្សាទុក ឬកែប្រែកាលវិភាគចូលទៅក្នុង Sheet "课程安排" (មានការពិនិត្យទិន្នន័យ + ចាក់សោ)
 * ត្រឡប់ { success:boolean, message:string }
 */
function saveScheduleData_impl_(formData) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងរក្សាទុក សូមរង់ចាំបន្តិច រួចព្យាយាមម្តងទៀត។" };
  try {
    var fail = function (m) { return { success: false, message: m }; };
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
    if (!sheet) return fail("រកមិនឃើញ Sheet 课程安排 ទេ!");
    if (!scheduleLayoutOk_(sheet)) return fail(LAYOUT_ERROR_MSG);

    var name = (formData.name || '').toString().trim();
    var teacherId = (formData.teacherId || '').toString().trim();
    if (!name) return fail("សូមបញ្ចូលឈ្មោះគ្រូ។");

    var roleType = (formData.roleType || '').toString().trim();
    var zhouhui = Number(formData.zhouhui) || 0;
    var isHomeroom = zhouhui > 0;
    if (isHomeroom && (!roleType || roleType === '科任老师')) return fail("សូមជ្រើសរើសថ្នាក់ដែលជាបន្ទុក (班主任)។");

    // ---- ពិនិត្យប្រអប់មុខវិជ្ជា (SCHED_SLOT_COUNT) ----
    var slots = [], seenPair = {}, total = zhouhui;
    var maxPerSlot = SCHED_DAYS.length * SCHED_PERIODS_PER_SESSION;
    for (var i = 1; i <= SCHED_SLOT_COUNT; i++) {
      var subj = (formData['k' + i] || '').toString().trim();
      var cls = (formData['b' + i] || '').toString().trim();
      var hrsRaw = formData['j' + i];
      var hrs = (hrsRaw === '' || hrsRaw === undefined || hrsRaw === null) ? 0 : Number(hrsRaw);
      if (isNaN(hrs) || hrs < 0 || Math.floor(hrs) !== hrs) return fail("មុខវិជ្ជាទី " + i + ": ចំនួនម៉ោងត្រូវតែជាចំនួនគត់ ០ ឬធំជាងនេះ។");
      if (!subj && !cls && hrs === 0) { slots.push(['', '', 0]); continue; }
      if (!subj || !cls) return fail("មុខវិជ្ជាទី " + i + ": ត្រូវបំពេញទាំង មុខវិជ្ជា និង ថ្នាក់។");
      if (hrs <= 0) return fail("មុខវិជ្ជាទី " + i + " (" + subj + "): ចំនួនម៉ោងត្រូវធំជាង ០។");
      if (hrs % 1 !== 0 && !(halfHourAllowed_(subj, cls) && hrs % 0.5 === 0)) return fail("មុខវិជ្ជាទី " + i + " (" + subj + "): ម៉ោង " + hrs + " ត្រូវជាចំនួនគត់ (0.5 អនុញ្ញាតតែ 电脑协助 និង 美术/体育 中学部)។");
      if (hrs > maxPerSlot) return fail("មុខវិជ្ជាទី " + i + ": ចំនួនម៉ោង " + hrs + " លើសកំណត់ " + maxPerSlot + " ម៉ោង/សប្តាហ៍។");
      var pk = subj + '|' + cls;
      if (seenPair[pk]) return fail("មុខវិជ្ជា " + subj + " ថ្នាក់ " + cls + " ត្រូវបានបញ្ចូលស្ទួនក្នុងជួរតែមួយ។");
      seenPair[pk] = true;
      slots.push([subj, cls, hrs]);
      total += hrs;
    }
    if (total <= 0) return fail("សូមបញ្ចូលយ៉ាងហោចណាស់ ១ មុខវិជ្ជា (ម៉ោង > 0) ឬជា班主任។");

    // ---- ជួរកំពុងកែ៖ ត្រូវប្រាកដថាជួរនោះមិនបានប្តូរទីតាំង ----
    var editIndex = formData.editIndex ? Number(formData.editIndex) : 0;
    if (editIndex > 0) {
      if (editIndex < 3 || editIndex > sheet.getLastRow() ||
          String(sheet.getRange(editIndex, 1).getValue()) !== String(formData.no)) {
        return fail("ជួរដែលអ្នកកំពុងកែបានប្តូរទីតាំង ឬត្រូវបានលុប។ សូមចុច \"ផ្ទុកទិន្នន័យឡើងវិញ\" រួចកែម្តងទៀត។");
      }
    }

    // ---- ពិនិត្យស្ទួនជាមួយជួរផ្សេង ----
    var data = sheet.getDataRange().getValues();
    for (var d = 2; d < data.length; d++) {
      var rowIdx = d + 1;
      if (rowIdx === editIndex) continue;
      var r = data[d];
      if (!r || !r[1]) continue;
      var t = splitTeacherFull_(r[1]);
      if (t.name === name && (t.id === teacherId || !t.id || !teacherId)) {
        return fail("គ្រូ " + name + " មានក្នុងជួរទី " + rowIdx + " រួចហើយ។ សូមកែប្រែជួរនោះជំនួសការបន្ថែមថ្មី។");
      }
      if (teacherId && t.id === teacherId) {
        return fail("ID " + teacherId + " ត្រូវបានប្រើដោយ " + t.name + " (ជួរទី " + rowIdx + ") រួចហើយ។");
      }
      var rRole = r[2] ? r[2].toString().trim() : '';
      if (isHomeroom && splitHomeroom_(rRole).some(function (x) { return splitHomeroom_(roleType).indexOf(x) !== -1; })) {
        return fail("ថ្នាក់ " + roleType + " មាន班主任 រួចហើយ គឺ " + t.name + " (ជួរទី " + rowIdx + ")។");
      }
    }

    // ---- សរសេរចូល Sheet ----
    var teacherNameFull = teacherId ? name + " (ID: " + teacherId + ")" : name;
    var rowData = [null, teacherNameFull, isHomeroom ? roleType : '科任老师', zhouhui];
    slots.forEach(function (sl) { rowData.push(sl[0], sl[1], sl[2]); });
    rowData.push('');   // 合计 = រូបមន្តស្វ័យប្រវត្តិ (ដាក់ខាងក្រោមតាមលេខជួរ)

    if (editIndex > 0) {
      rowData[0] = formData.no;
      rowData[rowData.length - 1] = totalFormula_(editIndex);
      sheet.getRange(editIndex, 1, 1, rowData.length).setValues([rowData]);
      return { success: true, message: "បានកែប្រែកាលវិភាគដោយជោគជ័យ!" };
    }
    var lastRow = sheet.getLastRow();
    var newNo = lastRow >= 3 ? (Number(sheet.getRange(lastRow, 1).getValue()) + 1) : 1;
    if (isNaN(newNo)) newNo = lastRow - 1;
    rowData[0] = newNo;
    var newRow = lastRow + 1;
    rowData[rowData.length - 1] = totalFormula_(newRow);
    sheet.getRange(newRow, 1, 1, rowData.length).setValues([rowData]);
    return { success: true, message: "បានរក្សាទុកកាលវិភាគថ្មីចូល Sheet 课程安排 ដោយជោគជ័យ!" };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 🔧 ដំឡើងទម្រង់ Sheet 课程安排 ទៅ ១០ មុខវិជ្ជា (ម្នាក់ ៣ជួរ: 科目/班级/节数) ហើយ 合计 នៅជួរចុងក្រោយ (AI)
 *    - ធ្វើតែម្តង៖ Apps Script > ជ្រើស upgradeSheetTo10Slots > Run
 *    - បម្រុងទុក Sheet ចាស់ជាមុន ឈ្មោះ \"课程安排_备份_...\" ស្វ័យប្រវត្តិ
 *    - គាំទ្រ ២ ទម្រង់ចាស់៖ (ក) ទម្រង់ដើម ៧មុខវិជ្ជា (合计 ជួរ Z)
 *      (ខ) ទម្រង់ដែលបានបញ្ចូលជួរ 科目8-10/班级8-10 ដោយដៃ (ក្រោយ 班级7, គ្មាន 节数 សម្រាប់ ៨-១០, 节数7 នៅជួរ AE, 合计 ជួរ AF)
 *      ម៉ោង (节数) របស់មុខវិជ្ជាទី ៨-១០ ក្នុងទម្រង់ (ខ) មិនមានទេ => ទុកទទេ ត្រូវបំពេញខ្លួនឯង
 */
function upgradeSheetTo10Slots() {
  requireAccess_();
  if (SCHED_SLOT_COUNT !== 10) {
    var legacyMsg = 'អនុគមន៍នេះសម្រាប់តែទម្រង់ ១០ មុខវិជ្ជាចាស់ប៉ុណ្ណោះ (បច្ចុប្បន្ន ' + SCHED_SLOT_COUNT + ' មុខវិជ្ជា) — បានបិទដើម្បីការពារទិន្នន័យ។';
    try { SpreadsheetApp.getUi().alert(legacyMsg); } catch (e) {}
    return { success: false, message: legacyMsg };
  }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: 'មានអ្នកផ្សេងកំពុងកែទិន្នន័យ សូមព្យាយាមម្តងទៀត។' };
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('课程安排');
    var out = function (ok, msg) {
      try { SpreadsheetApp.getUi().alert(msg); } catch (e) { /* មិនមាន UI */ }
      return { success: ok, message: msg };
    };
    if (!sheet) return out(false, 'រកមិនឃើញ Sheet 课程安排');
    if (scheduleLayoutOk_(sheet)) return out(true, 'Sheet 课程安排 មានទម្រង់ ' + SCHED_SLOT_COUNT + ' មុខវិជ្ជារួចហើយ មិនចាំបាច់ដំឡើងទេ។');

    var lastRow = sheet.getLastRow(), lastCol = sheet.getLastColumn();
    if (lastRow < 2) return out(false, 'Sheet 课程安排 គ្មានជួរក្បាល (ជួរទី ២) ទេ។');
    if (sheet.getMaxColumns() < totalCol_() + 1) sheet.insertColumnsAfter(sheet.getMaxColumns(), totalCol_() + 1 - sheet.getMaxColumns());
    var all = sheet.getRange(1, 1, lastRow, Math.max(lastCol, totalCol_() + 1)).getValues();
    var hdr = all[1];
    var has = function (v, t) { return String(v === undefined ? '' : v).indexOf(t) !== -1; };

    var layout = '';
    if (has(hdr[24], '科目8') && has(hdr[31], '合计')) layout = 'manual';
    else if (has(hdr[25], '合计') && !has(hdr[24], '科目8')) layout = 'original';
    if (!layout) return out(false, 'មិនស្គាល់ទម្រង់ Sheet បច្ចុប្បន្ន (ជួរក្បាលទី ២)។ មិនបានកែអ្វីទេ។ សូមផ្ញើរូប Sheet ឲ្យអ្នកជំនួយ។');

    // បម្រុងទុក
    var stamp = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'yyyyMMdd_HHmmss');
    var bk = sheet.copyTo(ss).setName('课程安排_备份_' + stamp);
    bk.hideSheet();

    var v = function (row, i) { var x = row[i]; return (x === undefined || x === null) ? '' : x; };
    var tails = [];   // ចាប់ពី index 24 (ជួរ Y) ដល់ index 34 (ជួរ AI) = ១១ ជួរ
    for (var r = 1; r < lastRow; r++) {
      var row = all[r], t;
      if (r === 1) {   // ជួរក្បាល
        t = [layout === 'manual' ? v(row, 30) : v(row, 24), '科目8', '班级8', '节数', '科目9', '班级9', '节数', '科目10', '班级10', '节数', '合计'];
      } else if (layout === 'manual') {
        t = [v(row, 30), v(row, 24), v(row, 25), '', v(row, 26), v(row, 27), '', v(row, 28), v(row, 29), '', v(row, 31)];
      } else {
        t = [v(row, 24), '', '', '', '', '', '', '', '', '', v(row, 25)];
      }
      tails.push(t);
    }
    var newW = totalCol_() + 1;   // 35

    // ទម្រង់ (format) ៖ ចម្លងពី 合计 ចាស់ទៅ 合计 ថ្មី មុនសរសេរជាន់
    var oldTotalCol = (layout === 'manual') ? 32 : 26;
    try { sheet.getRange(1, oldTotalCol, lastRow, 1).copyTo(sheet.getRange(1, newW, lastRow, 1), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false); } catch (e) {}
    try {
      for (var c = 26; c <= 32; c += 3) sheet.getRange(1, 20, lastRow, 3).copyTo(sheet.getRange(1, c, lastRow, 3), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    } catch (e) {}

    sheet.getRange(2, 25, tails.length, 11).setValues(tails);   // ជួរទី ២.. ចាប់ពីជួរ Y (ជួរទី 25) ទទឹង ១១
    SpreadsheetApp.flush();
    logAction_('ដំឡើង Sheet ទៅ ' + SCHED_SLOT_COUNT + ' មុខវិជ្ជា', 'ទម្រង់ចាស់: ' + layout + ' / បម្រុងទុក: 课程安排_备份_' + stamp, { success: true });
    return out(true, 'ដំឡើងបានជោគជ័យ! 合计 ឥឡូវនៅជួរ AI។ បម្រុងទុកក្នុង Sheet លាក់ឈ្មោះ 课程安排_备份_' + stamp +
      (layout === 'manual' ? '\nចំណាំ៖ ម៉ោង (节数) របស់មុខវិជ្ជាទី ៨-១០ ត្រូវបំពេញឡើងវិញ ព្រោះទម្រង់ចាស់មិនមានជួរម៉ោងទេ។' : ''));
  } finally {
    lock.releaseLock();
  }
}

/** លុបជួរមួយក្នុង 课程安排 — ទុកចម្លងក្នុង Sheet "课程安排_已删除" ដើម្បីអាចរកមកវិញបាន */
function deleteScheduleRow_impl_(rowIndex, expectedNo) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងកែទិន្នន័យ សូមរង់ចាំបន្តិច។" };
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("课程安排");
    if (!sheet) return { success: false, message: "រកមិនឃើញ Sheet 课程安排 ទេ!" };
    rowIndex = Number(rowIndex);
    if (!(rowIndex >= 3) || rowIndex > sheet.getLastRow()) return { success: false, message: "ជួរមិនត្រឹមត្រូវ។" };
    var row = sheet.getRange(rowIndex, 1, 1, sheet.getLastColumn()).getValues()[0];
    if (String(row[0]) !== String(expectedNo)) {
      return { success: false, message: "ជួរបានប្តូរទីតាំង សូមចុច \"ផ្ទុកទិន្នន័យឡើងវិញ\" រួចព្យាយាមម្តងទៀត។" };
    }
    var log = ss.getSheetByName("课程安排_已删除") || ss.insertSheet("课程安排_已删除");
    log.appendRow([new Date(), getCurrentEmail_()].concat(row));
    sheet.deleteRow(rowIndex);
    return { success: true, message: "បានលុបជួរ (" + (row[1] || '') + ") ហើយ។" };
  } finally {
    lock.releaseLock();
  }
}

/* =====================================================================
 * 🧹 សម្អាតទាំងអស់ (清空) — សម្រាប់ចាប់ផ្ដើមវគ្គថ្មី
 *  - plan      : លុបទិន្នន័យគ្រូទាំងអស់ក្នុង Sheet 课程安排 (ជួរទី ៣ ចុះក្រោម) — រក្សាក្បាលតារាង
 *  - timetable : សម្អាត Sheet 已排课表 (រួមទាំងម៉ោងចាក់សោ 🔒) — រក្សាក្បាលតារាង
 *  មុនលុបតែងតែបម្រុងទុកជាមុន៖
 *   • 课程安排 → ចម្លងទាំងសន្លឹកទៅ Sheet លាក់ "课程安排_清空备份_yyyyMMdd_HHmmss" (រក្សា ៣ កំណែចុងក្រោយ)
 *   • 已排课表 → ប្រើប្រព័ន្ធបម្រុងទុកដដែល (ស្ដារបានពី "កំណែបម្រុងទុក")
 *  ត្រូវការ admin + វាយពាក្យបញ្ជាក់ "清空"
 * ===================================================================== */
var CLEAR_PLAN_BACKUP_PREFIX = "课程安排_清空备份_";
var CLEAR_PLAN_BACKUP_KEEP = 3;
var CLEAR_CONFIRM_WORD = "清空";

function clearAllSchedule_impl_(p) {
  requireAccess_();
  p = p || {};
  var doPlan = !!p.plan, doTimetable = !!p.timetable;
  if (!doPlan && !doTimetable) return { success: false, message: "សូមជ្រើសយ៉ាងហោចណាស់ ១ ផ្នែកដែលត្រូវសម្អាត។" };
  if (String(p.confirm || '').trim() !== CLEAR_CONFIRM_WORD) return { success: false, message: "ពាក្យបញ្ជាក់មិនត្រឹមត្រូវ — សូមវាយ " + CLEAR_CONFIRM_WORD + " ឲ្យត្រូវ។" };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return { success: false, message: "មានអ្នកផ្សេងកំពុងកែទិន្នន័យ សូមរង់ចាំបន្តិច រួចព្យាយាមម្តងទៀត។" };
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var parts = [], planRows = 0, ttRows = 0;

    // ---- 1) 课程安排 (任课明细表) ----
    if (doPlan) {
      var sheet = ss.getSheetByName("课程安排");
      if (!sheet) return { success: false, message: "រកមិនឃើញ Sheet 课程安排 ទេ!" };
      var lastRow = sheet.getLastRow(), lastCol = sheet.getLastColumn();
      var n = lastRow - 2;                       // ជួរទិន្នន័យចាប់ពីជួរទី ៣
      if (n > 0 && lastCol > 0) {
        var vals = sheet.getRange(3, 2, n, 1).getValues();
        vals.forEach(function (r) { if (String(r[0]).trim() !== '') planRows++; });
        var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd_HHmmss');
        var bkName = CLEAR_PLAN_BACKUP_PREFIX + stamp, k = 1;
        while (ss.getSheetByName(bkName)) bkName = CLEAR_PLAN_BACKUP_PREFIX + stamp + '_' + (++k);
        var copy = sheet.copyTo(ss); copy.setName(bkName); copy.hideSheet();
        var olds = ss.getSheets().filter(function (sh) { return sh.getName().indexOf(CLEAR_PLAN_BACKUP_PREFIX) === 0; })
          .sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });
        for (var i = CLEAR_PLAN_BACKUP_KEEP; i < olds.length; i++) ss.deleteSheet(olds[i]);
        sheet.getRange(3, 1, n, lastCol).clearContent();   // រក្សាក្បាលតារាង (ជួរ ១-២) និងទម្រង់
      }
      parts.push("课程安排៖ បានសម្អាត " + planRows + " ជួរគ្រូ");
    }

    // ---- 2) 已排课表 (កាលវិភាគដែលរៀបរួច) ----
    if (doTimetable) {
      var tt = ss.getSheetByName(SCHED_TIMETABLE_SHEET);
      if (tt && tt.getLastRow() > 1) {
        ttRows = tt.getLastRow() - 1;
        backupTimetableSheet_();                 // បម្រុងទុកមុន — ស្ដារបានពី "កំណែបម្រុងទុក"
        tt.clear();
        tt.getRange(1, 1, 1, TIMETABLE_HEADER.length).setValues([TIMETABLE_HEADER]);
      }
      parts.push("已排课表៖ បានសម្អាត " + ttRows + " ម៉ោង (រួមទាំងម៉ោងចាក់សោ 🔒)");
    }

    return {
      success: true, planRows: planRows, ttRows: ttRows,
      message: "✅ " + parts.join(" · ") + "។ ទិន្នន័យចាស់ត្រូវបានបម្រុងទុកជាមុន។ ឥឡូវអ្នកអាចបញ្ចូលទិន្នន័យវគ្គថ្មីបាន។"
    };
  } finally {
    lock.releaseLock();
  }
}

/* =====================================================================
 * 📝 កំណត់ហេតុប្រតិបត្តិការ (Audit Log) — Sheet "操作日志"
 * កត់ត្រា៖ ពេលវេលា / អ៊ីមែលអ្នកធ្វើ / ប្រតិបត្តិការ / ព័ត៌មានលម្អិត
 * កត់តែប្រតិបត្តិការដែលជោគជ័យ ហើយមិនបំបាក់ការងារចម្បងបើកត់ត្រាបរាជ័យ
 * ===================================================================== */
var AUDIT_LOG_SHEET = "操作日志";
var AUDIT_LOG_MAX_ROWS = 3000;    // លើសពីនេះ លុបកំណត់ហេតុចាស់ៗ ១០០០ ជួរ

function logJson_(o) {
  var t = '';
  try { t = JSON.stringify(o); } catch (e) { t = String(o); }
  return (t || '').substring(0, 300);
}

function logAction_(action, detail, result, undoData) {
  try {
    if (result && result.success === false) return;   // កត់តែប្រតិបត្តិការដែលជោគជ័យ
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(AUDIT_LOG_SHEET);
    if (!sh) {
      sh = ss.insertSheet(AUDIT_LOG_SHEET);
      sh.getRange(1, 1, 1, 6).setValues([["ពេលវេលា (时间)", "អ៊ីមែល (邮箱)", "ប្រតិបត្តិការ (操作)", "ព័ត៌មានលម្អិត (详情)", "ទិន្នន័យត្រឡប់ (undo)", "ស្ថានភាព"]]).setFontWeight('bold');
      sh.setFrozenRows(1);
    } else if (sh.getLastColumn() < 6) {
      sh.getRange(1, 5, 1, 2).setValues([["ទិន្នន័យត្រឡប់ (undo)", "ស្ថានភាព"]]).setFontWeight('bold');
    }
    var when = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd HH:mm:ss');
    sh.appendRow([when, getCurrentEmail_() || '(មិនស្គាល់)', action, (detail || '').toString().substring(0, 500), undoData ? String(undoData).substring(0, 500) : '', '']);
    var last = sh.getLastRow();
    if (last > AUDIT_LOG_MAX_ROWS) sh.deleteRows(2, 1000);
  } catch (e) { /* មិនបំបាក់ការងារចម្បង */ }
}

/* =====================================================================
 * 🔎 ស្វែងរកម៉ោងទំនេរ + ប្តូរម៉ោង (Free-slot finder & mover)
 *  - getUnplacedLessons()        : ម៉ោងដែល 排任课表 ដាក់មិនបាន (តម្រូវការ − ម៉ោងក្នុង 已排课表)
 *  - getFreeSlotsForLesson(p)    : តារាងសប្តាហ៍ បង្ហាញម៉ោងទំនេរ/ព្រមាន/រារាំង + ការស្នើ "រើមេរៀនរារាំងទៅកន្លែងផ្សេង"
 *  - applyLessonOps(p)           : អនុវត្តការរើ/ដាក់ ជាបន្តបន្ទាប់ (ផ្ទៀងផ្ទាត់ទាំងអស់មុន រួចសរសេរម្តងតែ · ចាក់សោ 🔒 ម៉ោងដែលបានប៉ះ)
 *  - resolveCourseConflict(p)    : ដោះស្រាយ \"ថ្នាក់+មុខវិជ្ជា មានគ្រូច្រើននាក់\" ក្នុង 课程安排 (ទុកគ្រូម្នាក់ ដកគ្រូផ្សេង)
 * ===================================================================== */

function ttSpecialSubject_(subj, cls) {
  var s = (subj || '').toString();
  if (s.indexOf('电脑') !== -1) return '电脑 ជា block ២ម៉ោងជាប់គ្នា ជាមួយ 主教/协助';
  if (ALT_WEEK_ENABLED && altSubjectIndex_(s) !== -1 && isMiddleSchoolClass_(cls)) return s + ' (中学部) រៀនប្តូរសប្តាហ៍ (隔周) ចែករំលែកម៉ោងទី ' + ALT_WEEK_PERIOD;
  return '';
}

function ttLoad_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateTimetableSheet_();
  ensureTimetableHeader_(sheet);
  var data = sheet.getLastRow() > 0 ? sheet.getDataRange().getValues() : [[]];
  var lessons = [];
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0]) continue;
    var day = Number(r[4]), period = Number(r[6]), session = r[5];
    if (!isValidSlot_(day, session, period)) continue;
    lessons.push({ row: i + 1, teacherName: r[0].toString().trim(), teacherId: r[1], subject: (r[2] || '').toString(), className: (r[3] || '').toString().trim(),
      day: day, session: session, period: period, locked: isLockedFlag_(r[7]) });
  }
  var sc = ss.getSheetByName("课程安排");
  var reqs = sc ? buildLessonRequirements(sc.getDataRange().getValues()) : [];
  return { sheet: sheet, lessons: lessons, reqs: reqs, shiftMap: computeClassShiftMap(reqs), rules: readSubjectRules_(), unavail: readUnavailableMap_() };
}

function ttGroup_(ctx, lessons) {
  var G = { byT: {}, byC: {}, byRoom: {}, home: {}, roomCache: {} };
  function roomOf(subj) {
    var k = (subj || '').toString();
    if (!G.roomCache.hasOwnProperty(k)) G.roomCache[k] = roomInfoFor_(ctx.rules, k);
    return G.roomCache[k];
  }
  G.roomOf = roomOf;
  lessons.forEach(function (x) {
    (G.byT[x.teacherName] = G.byT[x.teacherName] || []).push(x);
    (G.byC[x.className] = G.byC[x.className] || []).push(x);
    var rm = roomOf(x.subject);
    if (rm) (G.byRoom[rm.group] = G.byRoom[rm.group] || []).push(x);
    if (x.subject === '周会') G.home[x.className] = x.teacherName;
  });
  return G;
}

function ttSessionsOf_(ctx, cls) {
  var sh = ctx.shiftMap[cls];
  if (!sh) return ['AM', 'PM'];
  return sh.type === 'double' ? ['AM', 'PM'] : [sh.session || 'AM'];
}

/** វាយតម្លៃម៉ោងមួយ (ថ្ងៃ/វេន/ម៉ោងទី) សម្រាប់មេរៀន L  → { hard:[{t,text}], soft:[text], tB, cB:[], score } */
function ttEval_(ctx, G, L, day, session, period, ignore, extra) {
  var res = { hard: [], soft: [], tB: null, cB: [], score: 0 };
  function ign(x) { return ignore && ignore.indexOf(x) !== -1; }
  function ex(key, val) { return (extra || []).filter(function (e) { return e[key] === val; }); }
  var tl = (G.byT[L.teacherName] || []).concat(ex('teacherName', L.teacherName)).filter(function (x) { return !ign(x); });
  var cl = (G.byC[L.className] || []).concat(ex('className', L.className)).filter(function (x) { return !ign(x); });

  var u = Object.prototype.hasOwnProperty.call(ctx.unavail, L.teacherName) ? ctx.unavail[L.teacherName] : null;
  if (u && u[day + '-' + session + '-' + period]) res.hard.push({ t: 'unavail', text: 'គ្រូមិនទំនេរ (教师不可用时间)' });

  tl.forEach(function (x) { if (x.day === day && x.period === period && (TEACHER_OVERLAP_IGNORES_SESSION || x.session === session) && !res.tB) { res.tB = x; res.hard.push({ t: 'tbusy', text: 'គ្រូមានម៉ោង ' + x.subject + ' (' + x.className + ')' }); } });
  cl.forEach(function (x) { if (x.day === day && x.period === period) { res.cB.push(x); res.hard.push({ t: 'cbusy', text: 'ថ្នាក់មានម៉ោង ' + x.subject + ' (' + x.teacherName + ')' }); } });

  var rm = G.roomOf(L.subject);
  if (rm) {
    var used = {};
    (G.byRoom[rm.group] || []).concat((extra || []).filter(function (e) { var r2 = G.roomOf(e.subject); return r2 && r2.group === rm.group; })).forEach(function (x) {
      if (!ign(x) && x.day === day && x.session === session && x.period === period && x.className !== L.className) used[x.className] = true;
    });
    if (Object.keys(used).length >= rm.cap) res.hard.push({ t: 'room', text: 'បន្ទប់ពេញ (' + rm.group + ': ' + rm.cap + ')' });
  }

  var rule = lookupSubjectRule_(ctx.rules, L.subject);
  if (rule) {
    if (rule.banned[period]) res.hard.push({ t: 'rule', text: 'ម៉ោងទី ' + period + ' ហាមសម្រាប់មុខវិជ្ជានេះ (科目规则)' });
    if (rule.maxPerDay > 0) {
      var base = subjectBase_(L.subject), cnt = 0;
      cl.forEach(function (x) { if (x.day === day && x.subject.indexOf('协助') === -1 && subjectBase_(x.subject) === base) cnt++; });
      if (cnt >= rule.maxPerDay) res.hard.push({ t: 'rule', text: 'មុខវិជ្ជានេះលើស ' + rule.maxPerDay + ' ម៉ោង/ថ្ងៃ ក្នុងថ្នាក់ (科目规则)' });
    }
    if (rule.session && rule.session !== session) res.soft.push('មុខវិជ្ជានេះចូលចិត្តវេន' + (rule.session === 'AM' ? 'ព្រឹក' : 'រសៀល'));
  }

  // 👩‍🏫 បន្ទុកគ្រូ (ទន់)
  var dayPeriods = {};
  tl.forEach(function (x) { if (x.day === day) dayPeriods[TEACHER_OVERLAP_IGNORES_SESSION ? x.period : (x.session + '-' + x.period)] = true; });
  var dayCnt = Object.keys(dayPeriods).length;
  if (TEACHER_MAX_PER_DAY > 0 && dayCnt + 1 > TEACHER_MAX_PER_DAY) res.soft.push('គ្រូមានម៉ោងលើស ' + TEACHER_MAX_PER_DAY + '/ថ្ងៃ');
  var occ = [];
  for (var p = 1; p <= SCHED_PERIODS_PER_SESSION; p++) occ.push(false);
  tl.forEach(function (x) { if (x.day === day && x.session === session) occ[x.period - 1] = true; });
  function runMax(o) { var b = 0, c = 0; o.forEach(function (v) { c = v ? c + 1 : 0; if (c > b) b = c; }); return b; }
  function gaps(o) { var f = -1, l = -1; o.forEach(function (v, i) { if (v) { if (f < 0) f = i; l = i; } }); if (f < 0) return 0; var g = 0; for (var i = f; i <= l; i++) if (!o[i]) g++; return g; }
  var occ2 = occ.slice(); occ2[period - 1] = true;
  if (TEACHER_MAX_CONSECUTIVE > 0 && TEACHER_MAX_CONSECUTIVE < SCHED_PERIODS_PER_SESSION && runMax(occ2) > TEACHER_MAX_CONSECUTIVE) res.soft.push('គ្រូបង្រៀនជាប់គ្នាលើស ' + TEACHER_MAX_CONSECUTIVE + ' ម៉ោង');
  var gDelta = gaps(occ2) - gaps(occ);
  if (gDelta > 0) res.soft.push('បង្កើតម៉ោងទំនេរកណ្តាលថ្ងៃ +' + gDelta);
  res.score = gDelta * TEACHER_GAP_WEIGHT + dayCnt;

  // 🏠 班主任
  if (G.home[L.className] && G.home[L.className] === L.teacherName) {
    if (day === 0 && (period === 3 || period === 4)) res.soft.push('班主任 បង្រៀនថ្នាក់ខ្លួនឯង ថ្ងៃចន្ទ ម៉ោងទី ៣-៤');
    var own = 0; tl.forEach(function (x) { if (x.day === day && x.className === L.className) own++; });
    if (own + 1 > MAX_HOMEROOM_OWN_CLASS_PER_DAY_SRV) res.soft.push('班主任 បង្រៀនថ្នាក់ខ្លួនលើស ' + MAX_HOMEROOM_OWN_CLASS_PER_DAY_SRV + ' ម៉ោង/ថ្ងៃ');
  }
  return res;
}
var MAX_HOMEROOM_OWN_CLASS_PER_DAY_SRV = 2;

function ttFindLesson_(ctx, f) {
  for (var i = 0; i < ctx.lessons.length; i++) {
    var x = ctx.lessons[i];
    if (x.teacherName === String(f.teacherName).trim() && x.className === String(f.className).trim() && x.day === Number(f.day) &&
        x.session === f.session && x.period === Number(f.period) && (!f.subject || x.subject === String(f.subject))) return x;
  }
  return null;
}

function ttLessonBrief_(x) { return { teacherName: x.teacherName, className: x.className, subject: x.subject, day: x.day, session: x.session, period: x.period, locked: x.locked }; }

/** ម៉ោងដែលមិនទាន់ដាក់ក្នុង 已排课表 (តម្រូវការក្នុង 课程安排 − ម៉ោងដែលមានក្នុងតារាង) */
function getUnplacedLessons() {
  requireAccess_();
  var ctx = ttLoad_();
  var cnt = {};
  ctx.lessons.forEach(function (x) { var k = x.teacherName + '|' + x.subject + '|' + x.className; cnt[k] = (cnt[k] || 0) + 1; });
  var out = [], total = 0;
  ctx.reqs.forEach(function (q) {
    var k = q.teacherName + '|' + q.subject + '|' + q.className;
    var have = cnt[k] || 0;
    var need = Math.ceil((Number(q.hours) || 0) - 1e-9);
    var miss = need - have;
    if (miss > 0) {
      var take = Math.min(miss, have === 0 ? miss : miss);
      cnt[k] = have + take;   // កុំរាប់ស្ទួន ពេលមានតម្រូវការដូចគ្នាច្រើនជួរ
      out.push({ teacherName: q.teacherName, subject: q.subject, className: q.className, missing: miss, special: ttSpecialSubject_(q.subject, q.className) });
      total += miss;
    }
  });
  return { items: out, total: total, hasTimetable: ctx.lessons.length > 0 };
}

/** p = { teacherName, subject, className, from?: {day,session,period} } */
function getFreeSlotsForLesson(p) {
  requireAccess_();
  if (!p || !p.teacherName || !p.className || !p.subject) return { success: false, message: 'ទិន្នន័យមិនគ្រប់' };
  var special = ttSpecialSubject_(p.subject, p.className);
  if (special) return { success: false, special: true, message: 'មុខវិជ្ជានេះមានក្បួនពិសេស៖ ' + special + ' — សូមប្រើ 排任课表 ឬដាក់ដោយដៃក្នុងតារាង ដាក់ម៉ោងដោយដៃ។' };
  var ctx = ttLoad_();
  var L = { teacherName: String(p.teacherName).trim(), className: String(p.className).trim(), subject: String(p.subject) };
  var fromL = p.from ? ttFindLesson_(ctx, { teacherName: L.teacherName, className: L.className, subject: L.subject, day: p.from.day, session: p.from.session, period: p.from.period }) : null;
  if (p.from && !fromL) return { success: false, message: 'រកមិនឃើញម៉ោងដែលត្រូវរើក្នុង 已排课表 ទេ (ប្រហែលបានប្តូររួច) សូមផ្ទុកឡើងវិញ។' };
  var G = ttGroup_(ctx, ctx.lessons);
  var sessions = ttSessionsOf_(ctx, L.className);
  var ignoreMain = fromL ? [fromL] : [];
  var cells = [], bestScore = Infinity;

  for (var si = 0; si < sessions.length; si++) for (var d = 0; d < SCHED_DAYS.length; d++) for (var pe = 1; pe <= SCHED_PERIODS_PER_SESSION; pe++) {
    var sess = sessions[si];
    var cell = { day: d, session: sess, period: pe, status: 'blocked', reasons: [], notes: [] };
    if (fromL && fromL.day === d && fromL.session === sess && fromL.period === pe) { cell.status = 'current'; cells.push(cell); continue; }
    var ev = ttEval_(ctx, G, L, d, sess, pe, ignoreMain, null);
    cell.reasons = ev.hard.map(function (h) { return h.text; });
    cell.notes = ev.soft;
    cell.score = ev.score;
    if (!ev.hard.length) { cell.status = ev.soft.length ? 'warn' : 'free'; if (cell.status === 'free' && ev.score < bestScore) bestScore = ev.score; }
    else {
      // 🔁 ស្នើ៖ រើមេរៀនដែលរារាំង (១ មេរៀន) ទៅម៉ោងទំនេរផ្សេង
      var onlyBusy = ev.hard.every(function (h) { return h.t === 'tbusy' || h.t === 'cbusy'; });
      var bl = [];
      if (ev.tB) bl.push(ev.tB);
      ev.cB.forEach(function (x) { if (bl.indexOf(x) === -1) bl.push(x); });
      if (onlyBusy && bl.length === 1) {
        var B = bl[0];
        if (!B.locked && B.subject !== '周会' && !ttSpecialSubject_(B.subject, B.className)) {
          var hyp = { teacherName: L.teacherName, className: L.className, subject: L.subject, day: d, session: sess, period: pe };
          var bSess = ttSessionsOf_(ctx, B.className), bestTo = null, bestSc = Infinity;
          for (var bi = 0; bi < bSess.length; bi++) for (var bd = 0; bd < SCHED_DAYS.length; bd++) for (var bp = 1; bp <= SCHED_PERIODS_PER_SESSION; bp++) {
            if (bd === d && bp === pe) continue;
            if (bd === B.day && bSess[bi] === B.session && bp === B.period) continue;
            var ev2 = ttEval_(ctx, G, B, bd, bSess[bi], bp, ignoreMain.concat([B]), [hyp]);
            if (!ev2.hard.length && !ev2.soft.length && ev2.score < bestSc) { bestSc = ev2.score; bestTo = { day: bd, session: bSess[bi], period: bp }; }
          }
          if (bestTo) cell.swap = { blocker: ttLessonBrief_(B), to: bestTo };
        }
      }
    }
    cells.push(cell);
  }
  cells.forEach(function (c) { if (c.status === 'free' && c.score === bestScore) c.best = true; });
  var nFree = cells.filter(function (c) { return c.status === 'free' || c.status === 'warn'; }).length;
  var nSwap = cells.filter(function (c) { return !!c.swap; }).length;
  return { success: true, sessions: sessions, cells: cells, nFree: nFree, nSwap: nSwap, teacherName: L.teacherName, className: L.className, subject: L.subject, from: p.from || null };
}

/** p = { ops:[ {type:'move', from:{teacherName,className,subject,day,session,period}, to:{day,session,period}} | {type:'add', teacherName, subject, className, to:{...}} ] } */
function applyLessonOps_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: 'មានអ្នកផ្សេងកំពុងកែកាលវិភាគ សូមព្យាយាមម្តងទៀត។' };
  try {
    if (!p || !p.ops || !p.ops.length) return { success: false, message: 'គ្មានសកម្មភាពត្រូវអនុវត្តទេ។' };
    var ctx = ttLoad_();
    var lessons = ctx.lessons;
    var writes = [], appends = [], msgs = [];
    for (var oi = 0; oi < p.ops.length; oi++) {
      var op = p.ops[oi], to = op.to || {};
      var day = Number(to.day), session = to.session, period = Number(to.period);
      if (!isValidSlot_(day, session, period)) return { success: false, message: 'ម៉ោងគោលដៅមិនត្រឹមត្រូវ។' };
      var G = ttGroup_(ctx, lessons);
      if (op.type === 'move') {
        var src = ttFindLesson_({ lessons: lessons }, op.from || {});
        if (!src) return { success: false, message: 'រកមិនឃើញម៉ោងដែលត្រូវរើ (ប្រហែលមានគេកែរួច) សូមផ្ទុកឡើងវិញ រួចព្យាយាមម្តងទៀត។' };
        if (ttSpecialSubject_(src.subject, src.className)) return { success: false, message: 'មិនអាចរើ ' + src.subject + ' តែម្នាក់ឯងបានទេ (មានក្បួនពិសេស)។' };
        var ev = ttEval_(ctx, G, src, day, session, period, [src], null);
        if (ev.hard.length) return { success: false, message: 'មិនអាចរើ ' + src.subject + ' (' + src.className + ') ទៅ' + SCHED_DAYS[day] + ' ម៉ោងទី ' + period + '៖ ' + ev.hard[0].text + ' — មិនមានអ្វីត្រូវបានកែទេ។' };
        msgs.push(src.subject + ' (' + src.className + ') → ' + SCHED_DAYS[day] + ' ' + (session === 'AM' ? 'ព្រឹក' : 'រសៀល') + ' ម៉ោងទី ' + period);
        src.day = day; src.session = session; src.period = period; src.locked = true;
        if (src.row) writes.push(src); else { /* ជួរថ្មីពី add ក្នុងសំណុំនេះ */ }
      } else if (op.type === 'add') {
        var L = { teacherName: String(op.teacherName || '').trim(), className: String(op.className || '').trim(), subject: String(op.subject || '') };
        if (!L.teacherName || !L.className || !L.subject) return { success: false, message: 'ទិន្នន័យ add មិនគ្រប់។' };
        if (ttSpecialSubject_(L.subject, L.className)) return { success: false, message: L.subject + ' មានក្បួនពិសេស — សូមប្រើ 排任课表។' };
        var ev3 = ttEval_(ctx, G, L, day, session, period, null, null);
        if (ev3.hard.length) return { success: false, message: 'មិនអាចដាក់ ' + L.subject + ' (' + L.className + ') ទៅ' + SCHED_DAYS[day] + ' ម៉ោងទី ' + period + '៖ ' + ev3.hard[0].text + ' — មិនមានអ្វីត្រូវបានកែទេ។' };
        var tid = '';
        ctx.reqs.forEach(function (q) { if (q.teacherName === L.teacherName && q.teacherId) tid = q.teacherId; });
        var nl = { row: 0, teacherName: L.teacherName, teacherId: tid, subject: L.subject, className: L.className, day: day, session: session, period: period, locked: true };
        lessons.push(nl); appends.push(nl);
        msgs.push('ដាក់ ' + L.subject + ' (' + L.className + ') → ' + SCHED_DAYS[day] + ' ' + (session === 'AM' ? 'ព្រឹក' : 'រសៀល') + ' ម៉ោងទី ' + period);
      } else return { success: false, message: 'ប្រភេទសកម្មភាពមិនស្គាល់។' };
    }
    // ✍️ សរសេរចូល Sheet (បន្ទាប់ពីផ្ទៀងផ្ទាត់ទាំងអស់ត្រឹមត្រូវ)
    var seen = {};
    writes.forEach(function (x) { if (seen[x.row]) return; seen[x.row] = true; ctx.sheet.getRange(x.row, 5, 1, 4).setValues([[x.day, x.session, x.period, 1]]); });
    if (appends.length) {
      var rows = appends.map(function (x) { return [x.teacherName, x.teacherId, x.subject, x.className, x.day, x.session, x.period, 1]; });
      ctx.sheet.getRange(ctx.sheet.getLastRow() + 1, 1, rows.length, 8).setValues(rows);
    }
    return { success: true, message: '✅ ' + msgs.join(' · ') + ' 🔒 (ចាក់សោ រក្សាពេល 排任课表 ថ្មី)', count: msgs.length };
  } finally {
    lock.releaseLock();
  }
}

/** ដោះស្រាយ \"ថ្នាក់+មុខវិជ្ជា មានគ្រូលើស ១ នាក់\" ក្នុង 课程安排៖ ដកមុខវិជ្ជា/ថ្នាក់/ម៉ោង ចេញពីគ្រូផ្សេង
 *  p = { clears:[ {r: ជួរ (១-based), c: ជួរចាប់ផ្តើម (០-based), subject, cls, teacher} ] } */
function resolveCourseConflict_impl_(p) {
  requireAccess_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { success: false, message: 'មានអ្នកផ្សេងកំពុងកែទិន្នន័យ សូមព្យាយាមម្តងទៀត។' };
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("课程安排");
    if (!sheet) return { success: false, message: 'រកមិនឃើញ Sheet 课程安排' };
    if (!scheduleLayoutOk_(sheet)) return { success: false, message: LAYOUT_ERROR_MSG };
    var cl = (p && p.clears) || [];
    if (!cl.length) return { success: false, message: 'គ្មានអ្វីត្រូវដកទេ។' };
    // ផ្ទៀងផ្ទាត់ទាំងអស់មុន (ការពារករណីជួរបានប្តូរទីតាំង)
    for (var i = 0; i < cl.length; i++) {
      var o = cl[i], r = Number(o.r), c = Number(o.c);
      if (!(r >= 3 && r <= sheet.getLastRow()) || !(c >= 4)) return { success: false, message: 'ជួរមិនត្រឹមត្រូវ សូមផ្ទុកទិន្នន័យឡើងវិញ។' };
      var v = sheet.getRange(r, c + 1, 1, 3).getValues()[0];
      if (String(v[0]).trim() !== String(o.subject).trim() || String(v[1]).trim() !== String(o.cls).trim())
        return { success: false, message: 'ទិន្នន័យក្នុង Sheet បានប្តូរហើយ (ជួរ ' + r + ') សូមចុច \"ផ្ទុកទិន្នន័យឡើងវិញ\" រួចព្យាយាមម្តងទៀត។' };
    }
    cl.forEach(function (o) { sheet.getRange(Number(o.r), Number(o.c) + 1, 1, 3).setValues([['', '', 0]]); });
    return { success: true, message: 'បានដក ' + cl.length + ' មុខវិជ្ជា/ថ្នាក់ ចេញពីគ្រូដែលជាន់គ្នា។ សូមចុច 排任课表 ម្តងទៀតដើម្បីឲ្យកាលវិភាគតាមទិន្នន័យថ្មី។' };
  } finally {
    lock.releaseLock();
  }
}

function applyLessonOps(p) {
  var r = applyLessonOps_impl_(p);
  logAction_('ប្តូរ/ដាក់ម៉ោង (ស្វែងរកម៉ោងទំនេរ)', logJson_(p), r);
  return r;
}
function resolveCourseConflict(p) {
  var r = resolveCourseConflict_impl_(p);
  logAction_('ដោះស្រាយជាន់ក្នុង 课程安排', logJson_(p), r);
  return r;
}

/* ---- Wrappers: អនុគមន៍ដែលទំព័រហៅ (ឈ្មោះដដែល) ហៅអនុគមន៍ដើម រួចកត់ត្រា ---- */
function saveScheduleData(formData) {
  var r = saveScheduleData_impl_(formData);
  logAction_('រក្សាទុកទិន្នន័យគ្រូ', ((formData && Number(formData.editIndex) > 0) ? 'កែ ' : 'បន្ថែម ') + (formData && formData.name || '') + (formData && formData.editIndex ? ' (ជួរ ' + formData.editIndex + ')' : ''), r);
  return r;
}

function deleteScheduleRow(rowIndex, expectedNo) {
  var r = deleteScheduleRow_impl_(rowIndex, expectedNo);
  logAction_('លុបជួរក្នុង 课程安排', 'ជួរ ' + rowIndex + ' (លរ ' + expectedNo + ')', r);
  return r;
}

function clearAllSchedule(p) {
  var r = clearAllSchedule_impl_(p);
  logAction_('សម្អាតទាំងអស់ (清空)', 'plan=' + !!(p && p.plan) + ' · timetable=' + !!(p && p.timetable), r);
  return r;
}

function generateMasterTimetable() {
  var r = generateMasterTimetable_impl_();
  logAction_('បង្កើតកាលវិភាគ (排任课表)', (r && r.message) || '', r);
  return r;
}

function restoreTimetableBackup(backupName) {
  var r = restoreTimetableBackup_impl_(backupName);
  logAction_('ស្ដារកាលវិភាគពីការបម្រុងទុក', backupName, r);
  return r;
}

function moveLesson(p) {
  var r = moveLesson_impl_(p);
  if (r && r.success) logAction_('អូស-ដាក់រើមេរៀន', r.detail || logJson_(p), r, r.undo ? JSON.stringify(r.undo) : '');
  return r;
}

function assignManualLessons(p) {
  var r = assignManualLessons_impl_(p);
  logAction_('ដាក់ម៉ោងដោយដៃ', logJson_(p) + ' → ' + ((r && r.added) || 0) + ' ម៉ោង', r);
  return r;
}

function removeLesson(p) {
  var r = removeLesson_impl_(p);
  logAction_('លុបម៉ោងមួយ', logJson_(p), r);
  return r;
}

function saveSubstitutions(p) {
  var r = saveSubstitutions_impl_(p);
  logAction_('រក្សាទុកគ្រូជំនួស', logJson_(p), r);
  return r;
}

function saveTeacherUnavailable(p) {
  var r = saveTeacherUnavailable_impl_(p);
  logAction_('កំណត់ម៉ោងគ្រូមិនទំនេរ', logJson_(p), r);
  return r;
}

function setLessonLock(p) {
  var r = setLessonLock_impl_(p);
  logAction_('ចាក់សោ/ដោះសោម៉ោង', logJson_(p), r);
  return r;
}

function setTeacherLessonsLock(teacherName, locked) {
  var r = setTeacherLessonsLock_impl_(teacherName, locked);
  logAction_('ចាក់សោ/ដោះសោម៉ោងរបស់គ្រូ', teacherName + ' → ' + (locked ? 'ចាក់សោ' : 'ដោះសោ'), r);
  return r;
}

/**
 * 🔧 កែ Sheet 课程安排 ក្រោយ upgradeSheetTo10Slots
 *    1) ជួរក្បាល T2 "科目" => "科目6" (បើនៅមិនទាន់មានលេខ)
 *    2) ម៉ោង (节数) របស់មុខវិជ្ជាទី ៧ ដែលធ្លាក់ទៅជួរ 节数 របស់មុខវិជ្ជាទី ៨-១០ (ឧ. AH)
 *       => ផ្លាស់ទៅជួរ 节数 ត្រឹមត្រូវរបស់មុខវិជ្ជាទី ៧ (ជួរ Y)
 *    - បម្រុងទុក Sheet ជាមុន (លាក់) ឈ្មោះ "课程安排_备份_..."
 *    - មិនប៉ះពាល់ 合计
 *    របៀបប្រើ៖ ដាក់កូដនេះក្នុង Code.gs > ជ្រើស fixSheetHours > Run (តែម្តង)
 */
function fixSheetHours() {
  requireAccess_();
  if (SCHED_SLOT_COUNT !== 10) { try { SpreadsheetApp.getUi().alert('អនុគមន៍នេះសម្រាប់ទម្រង់ ១០ មុខវិជ្ជាចាស់ — សូមប្រើ fixScheduleHeaders ជំនួស។'); } catch (e) {} return; }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('课程安排');
  if (!sheet) { SpreadsheetApp.getUi().alert('រកមិនឃើញ Sheet 课程安排'); return; }
  if (!scheduleLayoutOk_(sheet)) { SpreadsheetApp.getUi().alert(LAYOUT_ERROR_MSG); return; }

  var lastRow = sheet.getLastRow();
  var W = totalCol_() + 1; // 35
  var stamp = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'yyyyMMdd_HHmmss');
  sheet.copyTo(ss).setName('课程安排_备份_' + stamp).hideSheet();

  // 1) ជួរក្បាល
  var headerFixed = 0;
  for (var k = 1; k <= SCHED_SLOT_COUNT; k++) {
    var c = slotCol_(k);            // index នៃ 科目k
    var cell = sheet.getRange(2, c + 1);
    if (String(cell.getValue()).trim() === '科目') { cell.setValue('科目' + k); headerFixed++; }
  }

  // 2) ម៉ោងដែលដាក់ខុសកន្លែង
  var moved = 0, unresolved = [];
  if (lastRow >= 3) {
    var rng = sheet.getRange(3, 1, lastRow - 2, W);
    var data = rng.getValues();
    var s7 = slotCol_(7);
    for (var i = 0; i < data.length; i++) {
      var row = data[i];
      var has = function (x) { return x !== '' && x !== null && x !== undefined; };
      // រកម៉ោងកំព្រា (មុខវិជ្ជាទី ៨-១០ គ្មានមុខវិជ្ជា/ថ្នាក់ តែមានម៉ោង)
      for (var s = 8; s <= SCHED_SLOT_COUNT; s++) {
        var cc = slotCol_(s);
        if (!has(row[cc]) && !has(row[cc + 1]) && has(row[cc + 2])) {
          if (has(row[s7]) && has(row[s7 + 1]) && !has(row[s7 + 2])) {
            row[s7 + 2] = row[cc + 2];
            row[cc + 2] = '';
            moved++;
          } else {
            unresolved.push('ជួរ ' + (i + 3));
          }
        }
      }
    }
    rng.setValues(data);
  }
  SpreadsheetApp.flush();
  var msg = 'រួចរាល់! កែក្បាល: ' + headerFixed + ' | ផ្លាស់ម៉ោង: ' + moved +
    (unresolved.length ? '\nត្រូវពិនិត្យដោយដៃ: ' + unresolved.join(', ') : '') +
    '\nបម្រុងទុក: 课程安排_备份_' + stamp;
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
  return msg;
}


/**
 * 🔧 ដាក់ក្បាលជួរទី ២ ក្នុង Sheet 课程安排 ឲ្យត្រឹមត្រូវគ្រប់ ១៥ មុខវិជ្ជា (科目1/班级1/节数 ... 科目15/班级15/节数 + 合计)
 *    - រត់ម្តងបាន៖ Apps Script > ជ្រើស fixScheduleHeaders > Run  (កែ \"科目\" ដែលខ្វះលេខ ដូចជួរ T)
 *    - កែតែក្បាលជួរទី ២ ប៉ុណ្ណោះ មិនប៉ះទិន្នន័យ
 */
function fixScheduleHeaders() {
  requireAccess_();
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('课程安排');
  var msg;
  if (!sheet) msg = 'រកមិនឃើញ Sheet 课程安排';
  else if (!scheduleLayoutOk_(sheet)) msg = LAYOUT_ERROR_MSG;
  else {
    var w = totalCol_() + 1, hdr = ['序号', '姓名', '班主任或科任老师', '周会'];
    for (var k = 1; k <= SCHED_SLOT_COUNT; k++) hdr.push('科目' + k, '班级' + k, '节数');
    hdr.push('合计');
    var cur = sheet.getRange(2, 1, 1, w).getValues()[0], changed = 0;
    for (var i = 0; i < w; i++) {
      if (i === 2 || i === 0 || i === 1) continue;   // រក្សាក្បាល ៣ ជួរដំបូងតាមដែលមាន
      if (String(cur[i]).trim() !== hdr[i]) { cur[i] = hdr[i]; changed++; }
    }
    sheet.getRange(2, 1, 1, w).setValues([cur]);
    SpreadsheetApp.flush();
    msg = 'បានកែក្បាលជួរ ' + changed + ' ក្រឡា។';
  }
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
  return msg;
}


/* =====================================================================
 * 📝 任务书 (សំបុត្រកិច្ចការបង្រៀន / 教学任务书) — សម្រាប់គ្រូម្នាក់ៗ
 * ទាញទិន្នន័យពី Sheet "课程安排" (ដូចគ្នានឹង 排任课表) រួចបញ្ជូនទៅ Index.html
 * ដើម្បីបង្ហាញ/បោះពុម្ពជាសំបុត្រ ១ សន្លឹក/គ្រូ៖
 *   - ឈ្មោះ + ID គ្រូ
 *   - ថ្នាក់ដែលជា 班主任 (បើមាន)
 *   - បញ្ជី (ថ្នាក់ · មុខវិជ្ជា · ចំនួនម៉ោង/សប្តាហ៍) រួមទាំង 周会 របស់ 班主任
 *   - ម៉ោងសរុប (合计) ដែលត្រូវនឹង 课程安排
 * ===================================================================== */
function getAssignmentLetterData() {
  requireAccess_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("课程安排");
  if (!sheet) return { teachers: [] };
  var data = sheet.getDataRange().getValues();

  var order = [], map = {};
  for (var i = 2; i < data.length; i++) {
    var r = data[i];
    if (!r || !r[1]) continue;
    var full = r[1].toString();
    var name = full, id = '';
    if (full.indexOf('(ID:') !== -1) {
      var parts = full.split('(ID:');
      name = parts[0].trim();
      id = parts[1].replace(')', '').trim();
    }
    var role = r[2] ? r[2].toString().trim() : '';
    if (!map[name]) {
      map[name] = { name: name, id: id, homeroomClass: '', items: [], total: 0 };
      order.push(name);
    }
    var t = map[name];
    if (!t.id && id) t.id = id;
    if (role && role !== '科任老师' && !t.homeroomClass) t.homeroomClass = role;
  }

  // ម៉ោងបង្រៀនទាំងអស់ (រួមទាំង 周会) — លំដាប់ដូចក្នុង 课程安排
  var reqs = buildLessonRequirements(data);
  reqs.forEach(function (req) {
    var t = map[req.teacherName];
    if (!t) return;
    var hrs = Number(req.hours) || 0;
    t.items.push({ subject: req.subject, className: req.className, hours: hrs });
    t.total += hrs;
  });

  // បើ 课程安排 គ្មាន ID → ស្វែងរកពី Sheet 全教师
  try {
    var needId = order.some(function (n) { return !map[n].id; });
    if (needId) {
      var idByName = {};
      getFullTeacherList().forEach(function (x) {
        if (x.name && x.id) idByName[x.name.toString().trim()] = x.id.toString().trim();
      });
      order.forEach(function (n) { if (!map[n].id && idByName[n]) map[n].id = idByName[n]; });
    }
  } catch (e) { /* មិនបាច់ឈប់ បើទាញ ID បន្ថែមមិនបាន */ }

  // 💾 អក្សរដែលវាយដោយដៃក្នុងប្រអប់ទទេ (主任 / 兼 / 兼) — ទុកក្នុង Script Properties មួយគ្រូមួយ key
  try {
    var allProps = PropertiesService.getScriptProperties().getProperties();
    order.forEach(function (n) {
      var t = map[n], raw = allProps[LETTER_BLANKS_PREFIX + (t.id || t.name)];
      if (raw) { try { var a = JSON.parse(raw); if (Array.isArray(a)) t.blanks = a.slice(0, 3).map(function (x) { return String(x || ''); }); } catch (e2) {} }
    });
  } catch (e) {}

  return { teachers: order.map(function (n) { return map[n]; }) };
}

var LETTER_BLANKS_PREFIX = 'TT_LTB_';
/** 💾 រក្សាទុកអក្សរក្នុងប្រអប់ទទេនៃ 教学任务书 របស់គ្រូម្នាក់ — p = { key: id ឬ name, vals: [3 string] } */
function saveLetterBlanks(p) {
  requireAccess_();
  p = p || {};
  var key = String(p.key || '').trim().substring(0, 120);
  if (!key) throw new Error('គ្មាន key គ្រូ');
  var vals = [0, 1, 2].map(function (i) { return String((p.vals && p.vals[i]) || '').replace(/\s+/g, ' ').trim().substring(0, 60); });
  var props = PropertiesService.getScriptProperties();
  if (vals.every(function (v) { return !v; })) props.deleteProperty(LETTER_BLANKS_PREFIX + key);
  else props.setProperty(LETTER_BLANKS_PREFIX + key, JSON.stringify(vals));
  return { ok: true };
}


/* =====================================================================
 * 🛠️ ដោះស្រាយការព្រមាន (全教师 / 班级与班主任) ដោយស្វ័យប្រវត្តិ
 *   - គ្រូមិនទាន់មានក្នុង 全教师      → បន្ថែមជួរថ្មីចូល 全教师
 *   - ថ្នាក់មិនទាន់មានក្នុង 班级与班主任 → បន្ថែមជួរថ្មីចូល 班级与班主任 (បំពេញ 班主任 បើដឹង)
 *   - ថ្នាក់វាយខុសទម្រង់ (ដកឃ្លា/លេខពេញទទឹង) → កែក្នុង 课程安排 ឲ្យដូច Sheet មេ
 *   - ថ្នាក់ចម្រុះ (មាន "、" ឧ. 一上1、幼一4) → រំលងជាលំនាំដើម លុះត្រាតែអ្នកជ្រើសបន្ថែម
 *   opts = { apply: false|true, includeCombined: false|true }
 *   apply=false → បង្ហាញផែនការប៉ុណ្ណោះ (មិនសរសេរអ្វីទាំងអស់)
 * ===================================================================== */
function isCombinedClass_(c) { return /[、，,；;\/]/.test(String(c)); }

function fixScheduleWarnings(opts) {
  requireAccess_();
  opts = opts || {};
  var apply = !!opts.apply, includeCombined = !!opts.includeCombined;
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("课程安排");
    if (!sheet) return { success: false, message: "រកមិនឃើញ Sheet 课程安排" };
    if (!scheduleLayoutOk_(sheet)) return { success: false, message: LAYOUT_ERROR_MSG };
    var data = sheet.getDataRange().getValues();

    // ---- ១) ប្រមូលគ្រូ + ថ្នាក់ ដែលប្រើក្នុង 课程安排 ----
    var teachers = {}, tOrder = [], classes = {}, cOrder = [];
    var addCls = function (c, homeroom) {
      if (!c) return;
      if (!classes[c]) { classes[c] = { homeroom: '' }; cOrder.push(c); }
      if (homeroom && !classes[c].homeroom) classes[c].homeroom = homeroom;
    };
    for (var i = 2; i < data.length; i++) {
      var r = data[i];
      if (!r || !r[1]) continue;
      var t = splitTeacherFull_(r[1]), tk = normKey_(t.name);
      if (!teachers[tk]) { teachers[tk] = { name: t.name, id: t.id }; tOrder.push(tk); }
      else if (!teachers[tk].id && t.id) teachers[tk].id = t.id;
      var roleType = r[2] ? r[2].toString().trim() : '';
      if (roleType && roleType !== '科任老师') splitHomeroom_(roleType).forEach(function (hc) { addCls(hc, t.name); });
      for (var k = 1; k <= SCHED_SLOT_COUNT; k++) {
        var cc = slotCol_(k);
        var cls = r[cc + 1] ? r[cc + 1].toString().trim() : '';
        if (cls) addCls(cls, '');
      }
    }

    // ---- ២) គ្រូខ្វះក្នុង 全教师 ----
    var teacherSheet = ss.getSheetByName("全教师");
    var addTeachers = [];
    var tPlan = { rows: [] };
    if (teacherSheet) {
      var td = teacherSheet.getDataRange().getValues();
      var have = {}, lastRowIdx = 1, maxNo = 0;
      for (var a = 2; a < td.length; a++) {
        if (td[a][2]) { have[normKey_(td[a][2])] = true; lastRowIdx = a; }
        var nn = Number(td[a][0]); if (nn > maxNo) maxNo = nn;
      }
      if (Object.keys(have).length > 0) {
        tOrder.forEach(function (key) {
          if (have[key]) return;
          var tt = teachers[key];
          addTeachers.push(tt.name);
          tPlan.rows.push([maxNo + tPlan.rows.length + 1, tt.id || '', tt.name, '', '', '']);
        });
        tPlan.startRow = lastRowIdx + 2;   // ជួរ (1-based) បន្ទាប់ពីជួរគ្រូចុងក្រោយ
        tPlan.formatRow = lastRowIdx + 1;
      }
    }

    // ---- ៣) ថ្នាក់ខ្វះ / វាយខុសទម្រង់ ក្នុង 班级与班主任 ----
    var classSheet = ss.getSheetByName("班级与班主任");
    var addClasses = [], combined = [], renames = [];
    var cPlan = { rows: [] };
    if (classSheet) {
      var cd = classSheet.getDataRange().getValues();
      var classCol = -1, hdrRow = -1, hrCol = -1, noCol = -1;
      for (var x = 0; x < cd.length && classCol === -1; x++) {
        for (var y = 0; y < cd[x].length; y++) {
          if (cd[x][y] && cd[x][y].toString().trim() === "班级") { classCol = y; hdrRow = x; break; }
        }
      }
      if (classCol === -1) { classCol = 1; hdrRow = 0; }
      for (var y2 = 0; y2 < cd[hdrRow].length; y2++) {
        var hv = cd[hdrRow][y2] ? cd[hdrRow][y2].toString().trim() : '';
        if (hv === "班主任") hrCol = y2;
        if (hv === "序号") noCol = y2;
      }
      var masterExact = {}, masterKey = {}, lastClsIdx = hdrRow, maxNo2 = 0;
      for (var z = hdrRow + 1; z < cd.length; z++) {
        var v = cd[z][classCol];
        if (v && typeof v === 'string' && v.trim()) { masterExact[v.trim()] = true; masterKey[normKey_(v)] = v.trim(); lastClsIdx = z; }
        if (noCol >= 0) { var n2 = Number(cd[z][noCol]); if (n2 > maxNo2) maxNo2 = n2; }
      }
      if (Object.keys(masterExact).length > 0) {
        var width = Math.max(classCol, hrCol, noCol) + 1;
        cOrder.forEach(function (c) {
          if (masterExact[c]) return;
          var near = masterKey[normKey_(c)];
          if (near) { renames.push({ from: c, to: near }); return; }
          if (isCombinedClass_(c)) { combined.push(c); if (!includeCombined) return; }
          addClasses.push(c);
          var row = []; for (var q = 0; q < width; q++) row.push('');
          if (noCol >= 0) row[noCol] = maxNo2 + addClasses.length;
          row[classCol] = c;
          if (hrCol >= 0 && classes[c].homeroom) row[hrCol] = classes[c].homeroom;
          cPlan.rows.push(row);
        });
        cPlan.startRow = lastClsIdx + 2;
        cPlan.formatRow = lastClsIdx + 1;
      }
    }

    var plan = { addTeachers: addTeachers, addClasses: addClasses, renames: renames, combined: combined };
    if (!apply) return { success: true, applied: false, plan: plan };

    // ---- ៤) សរសេរពិតចូល Sheet ----
    if (tPlan.rows.length) {
      var tr = teacherSheet.getRange(tPlan.startRow, 1, tPlan.rows.length, 6);
      try { teacherSheet.getRange(tPlan.formatRow, 1, 1, 6).copyTo(tr, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false); } catch (e1) {}
      tr.setValues(tPlan.rows);
    }
    if (cPlan.rows.length) {
      var w = cPlan.rows[0].length;
      var cr = classSheet.getRange(cPlan.startRow, 1, cPlan.rows.length, w);
      try { classSheet.getRange(cPlan.formatRow, 1, 1, w).copyTo(cr, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false); } catch (e2) {}
      cr.setValues(cPlan.rows);
    }
    if (renames.length) {
      var map = {}; renames.forEach(function (rn) { map[rn.from] = rn.to; });
      for (var i2 = 2; i2 < data.length; i2++) {
        var r2 = data[i2];
        if (!r2 || !r2[1]) continue;
        var rt = r2[2] ? r2[2].toString().trim() : '';
        if (map[rt]) sheet.getRange(i2 + 1, 3).setValue(map[rt]);
        for (var k2 = 1; k2 <= SCHED_SLOT_COUNT; k2++) {
          var c2 = slotCol_(k2) + 1;
          var cv = r2[c2] ? r2[c2].toString().trim() : '';
          if (cv && map[cv]) sheet.getRange(i2 + 1, c2 + 1).setValue(map[cv]);
        }
      }
    }
    SpreadsheetApp.flush();
    return { success: true, applied: true, plan: plan };
  } finally {
    lock.releaseLock();
  }
}

/** បំបែកឈ្មោះថ្នាក់ 班主任 ដែលមានច្រើនថ្នាក់ក្នុងក្រឡាតែមួយ ជាបញ្ជីថ្នាក់នីមួយៗ
 *  "一上1、幼一4" → [一上1, 幼一4]    "二下1、4" → [二下1, 二下4] (លេខទទេ យកបុព្វបទពីថ្នាក់ទី១) */
function splitHomeroom_(roleType) {
  var parts = String(roleType == null ? '' : roleType).split(/[、，,；;\/]/).map(function (x) { return x.trim(); }).filter(function (x) { return x; });
  if (parts.length > 1) {
    var m = parts[0].match(/^(.*?)\d+$/);
    var prefix = m ? m[1] : '';
    if (prefix) parts = parts.map(function (x, idx) { return (idx > 0 && /^\d+$/.test(x)) ? prefix + x : x; });
  }
  return parts;
}


/* =====================================================================
 * 🔐 ប្រព័ន្ធ LOGIN (Username + Password)  —  ឯកសារថ្មី៖ Auth.gs
 * ---------------------------------------------------------------------
 *  ជំហានតម្លើង (ធ្វើតែម្ដង)៖
 *   1) បន្ថែមឯកសារនេះក្នុង Apps Script (ឈ្មោះ Auth.gs)
 *   2) ជ្រើស function  setupAuth  ក្នុង Editor រួចចុច ▶ Run (អនុញ្ញាតសិទ្ធិ)
 *   3) មើលឈ្មោះ និង លេខសម្ងាត់ admin ក្នុង View ▸ Logs (ឬប្រអប់ alert)
 *   4) Deploy ▸ Manage deployments ▸ Edit ▸ New version
 *        - Execute as : Me (ខ្ញុំ)
 *        - Who has access : Anyone (អ្នកណាក៏បាន — Login ការពារដោយលេខសម្ងាត់)
 *
 *  តួនាទី (Role)៖
 *    admin  = ធ្វើបានគ្រប់យ៉ាង + គ្រប់គ្រងអ្នកប្រើ
 *    editor = មើល/កែ/បង្កើតកាលវិភាគ (លើកលែងមុខងារដែលនៅក្នុង AUTH_ADMIN_ONLY)
 *    viewer = មើលតែប៉ុណ្ណោះ (មិនអាចកែ)
 * ===================================================================== */

var AUTH_ENABLED = true;                 // false = បិទ Login (ត្រឡប់ទៅប្រើអ៊ីមែល Google ដូចមុន)
var AUTH_USERS_SHEET = "用户账号";
var AUTH_SESSION_SECONDS = 21600;        // 6 ម៉ោង (អតិបរមារបស់ CacheService) — បន្តស្វ័យប្រវត្តិរាល់ពេលប្រើ
var AUTH_MAX_FAILS = 5;                  // ខុសលេខសម្ងាត់ច្រើនជាងនេះ => ចាក់សោបណ្ដោះអាសន្ន
var AUTH_LOCK_SECONDS = 600;             // ចាក់សោ 10 នាទី
var AUTH_REMEMBER_DAYS = 0;              // "ចងចាំខ្ញុំ" — 0 = ចងចាំរហូត (រហូតដល់ Logout/Reset) · ឬដាក់ចំនួនថ្ងៃ ឧ. 30
var AUTH_REMEMBER_MAX_DEVICES = 5;       // ឧបករណ៍ "ចងចាំ" អតិបរមាក្នុងមួយគណនី (ថ្មីជំនួសចាស់បំផុត)
var AUTH_HASH_ROUNDS = 1000;
var AUTH_MIN_PASSWORD = 6;
var AUTH_ADMIN_MANAGES_PW = true;       // true = admin ជាអ្នកកំណត់លេខសម្ងាត់ឲ្យអ្នកប្រើផ្សេង (មើលបានជានិច្ចក្នុង «គ្រប់គ្រងអ្នកប្រើ») · អ្នកប្រើផ្សេងមិនអាចប្តូរខ្លួនឯងបាន · false = ត្រឡប់ទៅបែបចាស់ (hash តែប៉ុណ្ណោះ)
var AUTH_USERS_HEADER = ["Username", "ឈ្មោះ (Name)", "តួនាទី (Role)", "PasswordHash", "Salt", "សកម្ម (Active)", "ត្រូវប្តូរលេខសម្ងាត់ (MustChange)", "ចូលចុងក្រោយ (LastLogin)", "ទំព័រដែលអនុញ្ញាត (Pages)", "លេខសម្ងាត់ដែល admin កំណត់ (TempPassword)"];
// 📄 ទំព័រដែល admin អាចកំណត់សិទ្ធិឲ្យអ្នកប្រើម្នាក់ៗ (users/settings = admin ប៉ុណ្ណោះ, about = ទាំងអស់គ្នា)
var AUTH_PAGES = ['dashboard', 'stats', 'schedule', 'autoScheduler', 'viewTimetable', 'substitute', 'report', 'assignment'];
// មុខងារ Server ដែលប្រើតែក្នុងទំព័រជាក់លាក់ → ត្រូវបានរារាំងពេលអ្នកប្រើគ្មានសិទ្ធិទំព័រនោះ
var AUTH_FN_PAGE = { getSubstituteOptions: 'substitute', getSubstituteRecords: 'substitute', saveSubstitutions: 'substitute', getAssignmentLetterData: 'assignment', saveLetterBlanks: 'assignment', generateMasterTimetable: 'autoScheduler', restoreTimetableBackup: 'autoScheduler', saveTeacher: 'stats', deleteTeacher: 'stats' };
function authParsePages_(v) {
  var arr = Array.isArray(v) ? v : String(v || '').split(',');
  arr = arr.map(function (x) { return String(x).trim(); }).filter(function (x) { return AUTH_PAGES.indexOf(x) !== -1; });
  if (!arr.length || arr.length >= AUTH_PAGES.length) return null;   // null = គ្រប់ទំព័រ
  return arr;
}

// មុខងារដែលតែ admin ប្រើបាន
var AUTH_ADMIN_ONLY = ['resetTeacherViewLinks', 'restoreTimetableBackup', 'clearAllSchedule', 'undoLogEntry', 'getAuditLog', 'saveSystemSettings', 'resetSystemSettings'];
// មុខងារអាន ដែល viewer មិនត្រូវប្រើ (ព្រោះមានទិន្នន័យរសើប)
var AUTH_VIEWER_BLOCKED = ['getTeacherViewLinks', 'getAuditLog'];
// បញ្ជីមុខងារ Server ដែលទំព័រអាចហៅបាន (មុខងារផ្សេងត្រូវបានបដិសេធ)
var AUTH_ALLOWED_FUNCTIONS = [
  'applyLessonOps', 'assignManualLessons', 'deleteScheduleRow', 'diffTimetableBackup', 'fixScheduleWarnings',
  'generateMasterTimetable', 'getAllSchedules', 'getAllTimetablesForExport', 'getAssignmentLetterData', 'getAuditLog',
  'getClassList', 'getFreeSlotsForLesson', 'getFreeTeachersAt', 'getFullTeacherList', 'getGeneratedTimetableByClass',
  'getGeneratedTimetableByTeacher', 'getLastInsertedSchedule', 'getMoveMap', 'getScheduleConflictGroups',
  'getSchedulingOptions', 'getSubstituteOptions', 'getSubstituteRecords', 'getTeacherSoftAll', 'getTeacherUnavailableAll',
  'getTeacherViewLinks', 'getUnplacedLessons', 'getWorkloadReport', 'listTimetableBackups', 'moveLesson',
  'notifySubstitutes', 'notifyTimetableChanges', 'precheckScheduleSave', 'prepareTeacherContacts', 'removeLesson',
  'resetTeacherViewLinks', 'resolveCourseConflict', 'restoreTimetableBackup', 'saveScheduleData', 'saveSubstitutions',
  'saveTeacherUnavailable', 'setLessonLock', 'setTeacherLessonsLock', 'undoLogEntry', 'validateScheduleData',
  'saveLetterBlanks', 'getSystemSettings', 'saveSystemSettings', 'resetSystemSettings', 'getAboutInfo', 'saveTeacher', 'deleteTeacher', 'clearAllSchedule'
];

var __SESSION_USER_ = null;   // ត្រូវកំណត់ដោយ apiCall ក្នុងរាល់ការហៅ (មិនរក្សាទុករវាងការហៅ)

/* ------------------------- Helpers ------------------------- */
function authHex_(bytes) {
  return bytes.map(function (b) { var v = (b < 0 ? b + 256 : b).toString(16); return v.length === 1 ? '0' + v : v; }).join('');
}
function authSha256_(str) {
  return authHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str, Utilities.Charset.UTF_8));
}
function authHash_(password, salt) {
  var h = salt + '|' + password;
  for (var i = 0; i < AUTH_HASH_ROUNDS; i++) h = authSha256_(h + salt);
  return h;
}
function authNewSalt_() { return Utilities.getUuid().replace(/-/g, ''); }
function authNewToken_() { return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); }
function authNorm_(u) { return String(u || '').trim().toLowerCase(); }
function authRandomPassword_() {
  var chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
  for (var i = 0; i < 10; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return s;
}
function authValidRole_(r) { return ['admin', 'editor', 'viewer'].indexOf(r) !== -1; }

function authGetSheet_(create) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(AUTH_USERS_SHEET);
  if (!sh && create) {
    sh = ss.insertSheet(AUTH_USERS_SHEET);
    sh.getRange(1, 1, 1, AUTH_USERS_HEADER.length).setValues([AUTH_USERS_HEADER]).setFontWeight('bold').setBackground('#e0f2fe');
    sh.setFrozenRows(1);
    try { sh.hideSheet(); } catch (e) {}
  }
  return sh;
}

/** អានអ្នកប្រើទាំងអស់ => [{row, username, name, role, hash, salt, active, mustChange, lastLogin}] */
function authReadUsers_() {
  var sh = authGetSheet_(false);
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, Math.min(AUTH_USERS_HEADER.length, sh.getMaxColumns())).getValues();
  var out = [];
  v.forEach(function (r, i) {
    var u = authNorm_(r[0]);
    if (!u) return;
    out.push({
      row: i + 2, username: u, name: String(r[1] || '').trim() || u, role: String(r[2] || 'viewer').trim().toLowerCase(),
      hash: String(r[3] || ''), salt: String(r[4] || ''),
      active: !(r[5] === false || String(r[5]).toLowerCase() === 'false' || String(r[5]).toLowerCase() === 'no' || String(r[5]) === '0'),
      mustChange: AUTH_ADMIN_MANAGES_PW ? false : (r[6] === true || String(r[6]).toLowerCase() === 'true'),
      lastLogin: r[7] instanceof Date ? Utilities.formatDate(r[7], Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm') : String(r[7] || ''),
      pages: authParsePages_(r[8]),
      tempPw: String(r[9] || '')
    });
  });
  return out;
}
/** 🔑 ថ្ពក់ទី ១០ — លេខសម្ងាត់ដែល admin បានកំណត់/Reset (សម្រាប់ឲ្យ admin មើល ដើម្បីប្រគល់ឲ្យអ្នកប្រើ) · លុបចោលពេលអ្នកប្រើប្តូរលេខសម្ងាត់ខ្លួនឯង */
function authEnsureTempCol_(sh) {
  var n = AUTH_USERS_HEADER.length;
  if (sh.getMaxColumns() < n) sh.insertColumnsAfter(sh.getMaxColumns(), n - sh.getMaxColumns());
  try { if (!sh.getRange(1, n).getValue()) sh.getRange(1, n).setValue(AUTH_USERS_HEADER[n - 1]).setFontWeight('bold').setBackground('#e0f2fe'); } catch (e) {}
}
function authSetTemp_(sh, row, pw) {
  authEnsureTempCol_(sh);
  sh.getRange(row, AUTH_USERS_HEADER.length).setValue(pw || '');
}
function authFindUser_(username) {
  var u = authNorm_(username);
  var all = authReadUsers_();
  for (var i = 0; i < all.length; i++) if (all[i].username === u) return all[i];
  return null;
}
function authPublic_(u) { return { username: u.username, name: u.name, role: u.role, active: u.active, mustChange: u.mustChange, lastLogin: u.lastLogin, pages: u.pages || null }; }

/* ------------------------- Setup (run once from Editor) ------------------------- */
function setupAuth() {
  var sh = authGetSheet_(true);
  var users = authReadUsers_();
  if (users.length > 0) {
    var msg0 = 'មានគណនីរួចហើយ (' + users.length + '). បើភ្លេចលេខសម្ងាត់ admin សូមរត់ resetAdminPassword()';
    Logger.log(msg0); try { SpreadsheetApp.getUi().alert(msg0); } catch (e) {}
    return msg0;
  }
  var pw = authRandomPassword_(), salt = authNewSalt_();
  sh.appendRow(['admin', '何万祥', 'admin', authHash_(pw, salt), salt, true, true, '']);
  var msg = '✅ បានបង្កើតគណនី admin\nUsername: admin\nPassword: ' + pw + '\n(ប្រព័ន្ធនឹងបង្ខំឲ្យប្តូរលេខសម្ងាត់ពេលចូលលើកដំបូង)';
  Logger.log(msg); try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
  return msg;
}

/** បើភ្លេចលេខសម្ងាត់ admin — រត់ពី Editor (មានតែម្ចាស់/Editor របស់ Script ប៉ុណ្ណោះធ្វើបាន) */
function resetAdminPassword() {
  var sh = authGetSheet_(true);
  var pw = authRandomPassword_(), salt = authNewSalt_();
  var u = authFindUser_('admin');
  if (u) {
    sh.getRange(u.row, 3, 1, 5).setValues([['admin', authHash_(pw, salt), salt, true, true]]);
  } else {
    sh.appendRow(['admin', '何万祥', 'admin', authHash_(pw, salt), salt, true, true, '']);
  }
  CacheService.getScriptCache().remove('fail_admin');
  var msg = '🔑 លេខសម្ងាត់ admin ថ្មី៖ ' + pw;
  Logger.log(msg); try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
  return msg;
}

/* ------------------------- Remember Me (PropertiesService) ------------------------- */
function authRememberKey_(token) { return 'rm_' + authSha256_(String(token || '')); }

function authRememberSave_(token, username) {
  var props = PropertiesService.getScriptProperties(), now = Date.now(), mine = [];
  try {   // សម្អាតរបស់ផុតកំណត់ និងរក្សាតែ ឧបករណ៍ថ្មីៗរបស់អ្នកប្រើនេះ
    var all = props.getProperties();
    Object.keys(all).forEach(function (k) {
      if (k.indexOf('rm_') !== 0) return;
      var o = null; try { o = JSON.parse(all[k]); } catch (e) {}
      if (!o || (o.exp && o.exp < now)) { props.deleteProperty(k); return; }
      if (o.u === username) mine.push({ k: k, c: o.c || 0 });
    });
    mine.sort(function (a, b) { return b.c - a.c; });
    mine.slice(Math.max(AUTH_REMEMBER_MAX_DEVICES - 1, 0)).forEach(function (x) { props.deleteProperty(x.k); });
  } catch (e) {}
  props.setProperty(authRememberKey_(token), JSON.stringify({ u: username, c: now, exp: AUTH_REMEMBER_DAYS > 0 ? now + AUTH_REMEMBER_DAYS * 86400000 : 0 }));
}

/** លុបតូខឹន "ចងចាំខ្ញុំ" ទាំងអស់របស់អ្នកប្រើម្នាក់ (ពេល Reset លេខសម្ងាត់ / លុបគណនី) */
function authRememberRevokeUser_(username) {
  try {
    var props = PropertiesService.getScriptProperties(), all = props.getProperties();
    Object.keys(all).forEach(function (k) {
      if (k.indexOf('rm_') !== 0) return;
      var o = null; try { o = JSON.parse(all[k]); } catch (e) {}
      if (!o || o.u === username) props.deleteProperty(k);
    });
  } catch (e) {}
}

/* ------------------------- Session ------------------------- */
function authSessionKey_(token) { return 'sess_' + authSha256_(String(token || '')); }

function authCreateSession_(u) {
  var token = authNewToken_();
  CacheService.getScriptCache().put(authSessionKey_(token),
    JSON.stringify({ username: u.username, name: u.name, role: u.role, mc: !!u.mustChange, pages: u.pages || null, t: Date.now() }), AUTH_SESSION_SECONDS);
  return token;
}

/** ត្រឡប់ព័ត៌មានអ្នកប្រើ បើ token ត្រឹមត្រូវ (ហើយបន្តអាយុ session)
 *  ពិនិត្យ Sheet ឡើងវិញរាល់ ៦០ វិនាទី (ដើម្បីឲ្យការបិទគណនី/ប្តូរតួនាទីមានអានុភាពលឿន តែមិនធ្វើឲ្យយឺត) */
function authGetSession_(token) {
  if (!token) return null;
  var cache = CacheService.getScriptCache(), key = authSessionKey_(token);
  var raw = cache.get(key);
  if (!raw) {   // Cache ផុត => ព្យាយាមស្ដារពី "ចងចាំខ្ញុំ"
    var props = PropertiesService.getScriptProperties(), rk = authRememberKey_(token);
    var rm = props.getProperty(rk), o = null;
    if (!rm) return null;
    try { o = JSON.parse(rm); } catch (e) { o = null; }
    if (!o || (o.exp && o.exp < Date.now())) { props.deleteProperty(rk); return null; }
    var ru = authFindUser_(o.u);
    if (!ru || !ru.active) { props.deleteProperty(rk); return null; }
    raw = JSON.stringify({ username: ru.username, name: ru.name, role: ru.role, mc: !!ru.mustChange, pages: ru.pages || null, t: Date.now() });
  }
  var s; try { s = JSON.parse(raw); } catch (e) { return null; }
  var now = Date.now();
  if (!s.t || now - s.t > 60000) {
    var u = authFindUser_(s.username);
    if (!u || !u.active) { cache.remove(key); return null; }
    s = { username: u.username, name: u.name, role: u.role, mc: !!u.mustChange, pages: u.pages || null, t: now };
  }
  cache.put(key, JSON.stringify(s), AUTH_SESSION_SECONDS);
  return { username: s.username, name: s.name, role: s.role, mc: !!s.mc, pages: s.pages || null };
}

/* ------------------------- Public API (ហៅពីទំព័រ) ------------------------- */
function authLogin(username, password, remember) {
  if (!AUTH_ENABLED) return { ok: false, message: 'Login ត្រូវបានបិទ' };
  var uname = authNorm_(username);
  password = String(password || '');
  if (!uname || !password) return { ok: false, message: 'សូមបញ្ចូលឈ្មោះអ្នកប្រើ និងលេខសម្ងាត់' };
  var cache = CacheService.getScriptCache(), failKey = 'fail_' + uname;
  var fails = Number(cache.get(failKey) || 0);
  if (fails >= AUTH_MAX_FAILS) return { ok: false, message: 'ខុសច្រើនដងពេក — សូមរង់ចាំ ' + Math.round(AUTH_LOCK_SECONDS / 60) + ' នាទី ហើយសាកម្តងទៀត' };

  var u = authFindUser_(uname);
  var good = false;
  if (u && u.active && u.hash) good = (authHash_(password, u.salt) === u.hash);
  else authHash_(password, 'dummy');   // រក្សាពេលវេលាប្រហាក់ប្រហែល

  if (!good) {
    cache.put(failKey, String(fails + 1), AUTH_LOCK_SECONDS);
    Utilities.sleep(400);
    var left = AUTH_MAX_FAILS - (fails + 1);
    return { ok: false, message: 'ឈ្មោះអ្នកប្រើ ឬលេខសម្ងាត់មិនត្រឹមត្រូវ' + (left > 0 && left <= 2 ? ' (នៅសល់ ' + left + ' ដង)' : '') };
  }
  cache.remove(failKey);
  try {
    authGetSheet_(false).getRange(u.row, 8).setValue(Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss'));
  } catch (e) {}
  var token = authCreateSession_(u);
  if (remember) authRememberSave_(token, u.username);
  __SESSION_USER_ = { username: u.username, name: u.name, role: u.role, pages: u.pages || null };
  try { logAction_('Login', u.username + ' (' + u.role + ')', { success: true }); } catch (e) {}
  return { ok: true, token: token, user: { username: u.username, name: u.name, role: u.role, pages: u.pages || null }, mustChange: u.mustChange };
}

function authCheck(token) {
  var s = authGetSession_(token);
  if (!s) return { ok: false };
  var u = authFindUser_(s.username);
  return { ok: true, user: s, mustChange: !!(u && u.mustChange) };
}

function authLogout(token) {
  try { if (token) { CacheService.getScriptCache().remove(authSessionKey_(token)); PropertiesService.getScriptProperties().deleteProperty(authRememberKey_(token)); } } catch (e) {}
  return { ok: true };
}

function authChangePassword(token, oldPw, newPw) {
  var s = authGetSession_(token);
  if (!s) throw new Error('SESSION_EXPIRED');
  if (AUTH_ADMIN_MANAGES_PW && s.role !== 'admin') return { ok: false, message: 'លេខសម្ងាត់ត្រូវបាន admin កំណត់ឲ្យ — សូមទាក់ទង admin បើចង់ប្តូរ' };
  newPw = String(newPw || '');
  if (newPw.length < AUTH_MIN_PASSWORD) return { ok: false, message: 'លេខសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ' + AUTH_MIN_PASSWORD + ' តួ' };
  if (newPw === String(oldPw || '')) return { ok: false, message: 'លេខសម្ងាត់ថ្មីត្រូវខុសពីលេខចាស់' };
  var u = authFindUser_(s.username);
  if (!u || authHash_(String(oldPw || ''), u.salt) !== u.hash) return { ok: false, message: 'លេខសម្ងាត់ចាស់មិនត្រឹមត្រូវ' };
  var salt = authNewSalt_();
  authGetSheet_(false).getRange(u.row, 4, 1, 4).setValues([[authHash_(newPw, salt), salt, u.active, false]]);
  authSetTemp_(authGetSheet_(false), u.row, '');   // អ្នកប្រើប្តូរខ្លួនឯងហើយ → លេខដែល admin កត់ទុកលែងត្រឹមត្រូវ
  CacheService.getScriptCache().put(authSessionKey_(token), JSON.stringify({ username: u.username, name: u.name, role: u.role, mc: false, t: Date.now() }), AUTH_SESSION_SECONDS);
  try { logAction_('ប្តូរលេខសម្ងាត់', u.username, { success: true }); } catch (e) {}
  return { ok: true };
}

/* ------------------------- Gateway: រាល់ការហៅទិន្នន័យឆ្លងកាត់ទីនេះ ------------------------- */
function apiCall(token, fnName, args) {
  var s = authGetSession_(token);
  if (!s) throw new Error('SESSION_EXPIRED');
  if (s.mc) throw new Error('ត្រូវប្តូរលេខសម្ងាត់ជាមុនសិន (MUST_CHANGE_PASSWORD)');
  fnName = String(fnName || '');
  if (AUTH_ALLOWED_FUNCTIONS.indexOf(fnName) === -1) throw new Error('មុខងារមិនត្រូវបានអនុញ្ញាត: ' + fnName);
  if (s.role !== 'admin' && AUTH_ADMIN_ONLY.indexOf(fnName) !== -1) throw new Error('គ្មានសិទ្ធិ៖ ត្រូវការតួនាទី admin');
  if (s.role !== 'admin' && s.pages && AUTH_FN_PAGE[fnName] && s.pages.indexOf(AUTH_FN_PAGE[fnName]) === -1) throw new Error('គ្មានសិទ្ធិចូលប្រើទំព័រនេះ');
  if (s.role === 'viewer') {
    var isRead = /^(get|list|diff|precheck|validate)/.test(fnName) && AUTH_VIEWER_BLOCKED.indexOf(fnName) === -1;
    if (!isRead) throw new Error('គ្មានសិទ្ធិ៖ គណនីនេះអាចមើលបានតែប៉ុណ្ណោះ (viewer)');
  }
  var fn = globalThis[fnName];
  if (typeof fn !== 'function') throw new Error('រកមិនឃើញមុខងារ: ' + fnName);
  __SESSION_USER_ = s;
  try { sysApplySettings_(); } catch (e) {}   // ⚙️ អនុវត្តការកំណត់ប្រព័ន្ធដែលបានរក្សាទុក
  return fn.apply(null, Array.isArray(args) ? args : []);
}

/* ------------------------- គ្រប់គ្រងអ្នកប្រើ (admin ប៉ុណ្ណោះ) ------------------------- */
function authRequireAdmin_(token) {
  var s = authGetSession_(token);
  if (!s) throw new Error('SESSION_EXPIRED');
  if (s.role !== 'admin') throw new Error('គ្មានសិទ្ធិ៖ ត្រូវការតួនាទី admin');
  return s;
}
function authCountActiveAdmins_(exceptUsername) {
  return authReadUsers_().filter(function (u) { return u.role === 'admin' && u.active && u.username !== exceptUsername; }).length;
}

function authListUsers(token) {
  authRequireAdmin_(token);
  return authReadUsers_().map(function (u) { var o = authPublic_(u); o.tempPw = u.tempPw || ''; return o; });
}

/** p = {username, name, role, password?(ទទេ=មិនប្តូរ), active} */
function authSaveUser(token, p) {
  var me = authRequireAdmin_(token);
  p = p || {};
  var uname = authNorm_(p.username);
  if (!/^\S{2,30}$/.test(uname)) return { ok: false, message: 'Username ត្រូវមាន ២-៣០ តួ ហើយមិនមានចន្លោះ (អក្សរ ខ្មែរ/中文/English លេខ ឬសញ្ញា ប្រើបានទាំងអស់)' };
  var role = String(p.role || 'viewer').toLowerCase();
  if (!authValidRole_(role)) return { ok: false, message: 'តួនាទីមិនត្រឹមត្រូវ' };
  var name = String(p.name || '').trim();   // ទទេ = អ្នកប្រើថ្មីប្រើ Username ជាឈ្មោះ · អ្នកប្រើចាស់រក្សាឈ្មោះដើម
  var active = p.active !== false;
  var pagesArr = (role === 'admin') ? null : authParsePages_(p.pages);
  if (role !== 'admin' && Array.isArray(p.pages) && p.pages.length === 0) return { ok: false, message: 'សូមជ្រើសទំព័រយ៉ាងតិច ១' };
  var pagesStr = pagesArr ? pagesArr.join(',') : '';
  var sh = authGetSheet_(true);
  try { if (!sh.getRange(1, 9).getValue()) sh.getRange(1, 9).setValue(AUTH_USERS_HEADER[8]).setFontWeight('bold').setBackground('#e0f2fe'); } catch (e) {}
  var ex = authFindUser_(uname);
  if (role === 'admin' && (!ex || ex.role !== 'admin')) return { ok: false, message: 'ប្រព័ន្ធមាន admin តែ ១ នាក់ប៉ុណ្ណោះ — មិនអាចបង្កើត ឬផ្តល់តួនាទី admin ឲ្យអ្នកផ្សេងបានទេ' };
  if (ex) {
    if (ex.role === 'admin' && (role !== 'admin' || !active) && authCountActiveAdmins_(uname) === 0)
      return { ok: false, message: 'ត្រូវមាន admin សកម្មយ៉ាងតិច ១ នាក់' };
    sh.getRange(ex.row, 2, 1, 3).setValues([[name || ex.name, role, ex.hash]]);
    sh.getRange(ex.row, 6).setValue(active);
    sh.getRange(ex.row, 9).setValue(pagesStr);
    if (p.password) {
      if (String(p.password).length < AUTH_MIN_PASSWORD) return { ok: false, message: 'លេខសម្ងាត់ត្រូវមានយ៉ាងតិច ' + AUTH_MIN_PASSWORD + ' តួ' };
      var salt = authNewSalt_();
      sh.getRange(ex.row, 4, 1, 4).setValues([[authHash_(String(p.password), salt), salt, active, !AUTH_ADMIN_MANAGES_PW]]);
      authSetTemp_(sh, ex.row, (AUTH_ADMIN_MANAGES_PW && role === 'admin') ? '' : String(p.password));   // លេខសម្ងាត់ admin មិនរក្សាទុកជាអក្សរធម្មតាទេ
    }
    try { logAction_('កែអ្នកប្រើ', me.username + ' → ' + uname + ' (' + role + ')', { success: true }); } catch (e) {}
    return { ok: true, message: 'បានកែ ' + uname };
  }
  var pw = String(p.password || '');
  if (pw.length < AUTH_MIN_PASSWORD) return { ok: false, message: 'លេខសម្ងាត់ត្រូវមានយ៉ាងតិច ' + AUTH_MIN_PASSWORD + ' តួ' };
  var s2 = authNewSalt_();
  authEnsureTempCol_(sh);
  sh.appendRow([uname, name || uname, role, authHash_(pw, s2), s2, active, !AUTH_ADMIN_MANAGES_PW, '', pagesStr, (AUTH_ADMIN_MANAGES_PW && role === 'admin') ? '' : pw]);
  try { logAction_('បន្ថែមអ្នកប្រើ', me.username + ' → ' + uname + ' (' + role + ')', { success: true }); } catch (e) {}
  return { ok: true, message: 'បានបង្កើត ' + uname };
}

function authResetPassword(token, username) {
  var me = authRequireAdmin_(token);
  var u = authFindUser_(username);
  if (!u) return { ok: false, message: 'រកមិនឃើញអ្នកប្រើ' };
  var pw = authRandomPassword_(), salt = authNewSalt_();
  authGetSheet_(false).getRange(u.row, 4, 1, 4).setValues([[authHash_(pw, salt), salt, u.active, !AUTH_ADMIN_MANAGES_PW]]);
  authSetTemp_(authGetSheet_(false), u.row, (AUTH_ADMIN_MANAGES_PW && u.role === 'admin') ? '' : pw);
  CacheService.getScriptCache().remove('fail_' + u.username);
  authRememberRevokeUser_(u.username);
  try { logAction_('Reset លេខសម្ងាត់', me.username + ' → ' + u.username, { success: true }); } catch (e) {}
  return { ok: true, password: pw, message: 'លេខសម្ងាត់ថ្មីរបស់ ' + u.username };
}

function authDeleteUser(token, username) {
  var me = authRequireAdmin_(token);
  var u = authFindUser_(username);
  if (!u) return { ok: false, message: 'រកមិនឃើញអ្នកប្រើ' };
  if (u.username === me.username) return { ok: false, message: 'មិនអាចលុបគណនីខ្លួនឯងបានទេ' };
  if (u.role === 'admin' && authCountActiveAdmins_(u.username) === 0) return { ok: false, message: 'ត្រូវមាន admin សកម្មយ៉ាងតិច ១ នាក់' };
  authGetSheet_(false).deleteRow(u.row);
  authRememberRevokeUser_(u.username);
  try { logAction_('លុបអ្នកប្រើ', me.username + ' → ' + u.username, { success: true }); } catch (e) {}
  return { ok: true, message: 'បានលុប ' + u.username };
}


/** 🔑 កំណត់លេខសម្ងាត់ admin ជាតម្លៃដែលអ្នកដឹង (រត់ពី Editor ម្តងរួចប្តូរតាមក្រោយ) */
function setAdminTempPassword() {
  var NEW_PASSWORD = 'admin2026';   // ← អាចកែជាលេខសម្ងាត់ផ្សេងបាន (យ៉ាងតិច ៦ តួ)
  var sh = authGetSheet_(true);
  var salt = authNewSalt_();
  var u = authFindUser_('admin');
  if (u) sh.getRange(u.row, 2, 1, 6).setValues([['何万祥', 'admin', authHash_(NEW_PASSWORD, salt), salt, true, true]]);
  else sh.appendRow(['admin', '何万祥', 'admin', authHash_(NEW_PASSWORD, salt), salt, true, true, '']);
  CacheService.getScriptCache().remove('fail_admin');
  Logger.log('✅ admin / ' + NEW_PASSWORD);
  return 'OK';
}

/** 👤 ប្តូរឈ្មោះបង្ហាញរបស់គណនី admin ជា 何万祥 (រត់ម្តងពី Editor ក្នុង Apps Script) */
function setAdminDisplayName() {
  var NEW_NAME = '何万祥';
  var u = authFindUser_('admin');
  if (!u) { Logger.log('រកមិនឃើញគណនី admin'); return 'NOT_FOUND'; }
  authGetSheet_(false).getRange(u.row, 2).setValue(NEW_NAME);
  Logger.log('✅ ឈ្មោះ admin ត្រូវបានប្តូរជា ' + NEW_NAME);
  return 'OK';
}

/* =====================================================================
 * ⚙️ ការកំណត់ប្រព័ន្ធ (System Settings) & ℹ️ អំពីប្រព័ន្ធ (About) — Version 1.1
 *    - ការកំណត់ត្រូវបានរក្សាទុកក្នុង Script Properties (មិនចាំបាច់កែកូដ)
 *    - តម្លៃដែលរក្សាទុក ត្រូវបានអនុវត្តជំនួសតម្លៃលំនាំដើមខាងលើ ក្នុងរាល់ការហៅ apiCall
 *    - មានតែ admin ទេដែលរក្សាទុក/កំណត់ឡើងវិញបាន
 * ===================================================================== */
var APP_NAME = 'ប្រព័ន្ធរៀបចំ និងគ្រប់គ្រងកាលវិភាគ';
var APP_VERSION = '1.1';
var APP_RELEASE_DATE = '2026-12-03';
var SYS_SETTINGS_KEY = 'SYSTEM_SETTINGS_V1';
var SYS_BRAND_DEFAULT = { nameKm: 'សាលារៀនទួនហ្វា II', nameEn: 'DUAN HUA SCHOOL II', nameZh: '公立 · 端华分校 - 1914' };
var SYS_FIELDS = [
  { k: "TEACHER_MAX_PER_DAY", g: "ច្បាប់បន្ទុកគ្រូ", t: "int", label: "ម៉ោងអតិបរមាក្នុង ១ ថ្ងៃ (ព្រឹក+រសៀល)", hint: "0 = មិនកំណត់", min: 0, max: 12 },
  { k: "TEACHER_MAX_PER_DAY_HARD", g: "ច្បាប់បន្ទុកគ្រូ", t: "bool", label: "ហាមដាច់ខាតលើសម៉ោង/ថ្ងៃ", hint: "បិទ = លើសបានតែពេលចាំបាច់ (គ្រាន់តែព្រមាន) · បើក = ហាមដាច់ខាត (អាចខ្វះម៉ោង)" },
  { k: "TEACHER_MAX_CONSECUTIVE", g: "ច្បាប់បន្ទុកគ្រូ", t: "int", label: "ម៉ោងជាប់គ្នាអតិបរមាក្នុង ១ វេន", hint: "១ វេន = ៤ ម៉ោង ដូច្នេះ ៤ = មិនកំណត់ · ដាក់ ៣ ដើម្បីបង្ខំឲ្យមានម៉ោងសម្រាក", min: 1, max: 8 },
  { k: "TEACHER_GAP_WEIGHT", g: "ច្បាប់បន្ទុកគ្រូ", t: "int", label: "ទម្ងន់ទណ្ឌកម្មម៉ោងទំនេរកណ្តាលថ្ងៃរបស់គ្រូ", hint: "ធំ = ព្យាយាមបង្រួមខ្លាំង · 0 = មិនគិត", min: 0, max: 100 },
  { k: "SHIFT_CAPACITY_WARN", g: "ច្បាប់បន្ទុកគ្រូ", t: "bool", label: "ព្រមានគ្រូដែលម៉ោងក្នុងវេនតែមួយលើស ២៤", hint: "បើក = បង្ហាញការព្រមាន" },
  { k: "SCHED_MAX_TRIES", g: "ការបង្កើតកាលវិភាគស្វ័យប្រវត្តិ", t: "int", label: "ចំនួនដងអតិបរមាក្នុងការសាកល្បង", hint: "ច្រើន = លទ្ធផលល្អជាង តែយឺតជាង (កុំលើស ៦០)", min: 1, max: 60 },
  { k: "SCHED_QUALITY_TRIES", g: "ការបង្កើតកាលវិភាគស្វ័យប្រវត្តិ", t: "int", label: "ចំនួនដងសាកល្បងបន្ថែមដើម្បីកាត់បន្ថយម៉ោងទំនេរ", hint: "0 = មិនសាកល្បងបន្ថែម", min: 0, max: 20 },
  { k: "COMPACT_CLASS_GAPS", g: "ការបង្កើតកាលវិភាគស្វ័យប្រវត្តិ", t: "bool", label: "រុញមេរៀនបំពេញក្រឡាទំនេរកណ្តាលថ្ងៃរបស់ថ្នាក់", hint: "បើក = ឲ្យក្រឡាទំនេរនៅម៉ោងចុងថ្ងៃ" },
  { k: "REPAIR_ENABLED", g: "ការបង្កើតកាលវិភាគស្វ័យប្រវត្តិ", t: "bool", label: "បើកមុខងារដោះស្រាយ Conflict ដោយរើមេរៀន (Repair)", hint: "បិទ = ដំណើរការលឿនជាង តែអាចមាន Conflict ច្រើន" },
  { k: "REPAIR_DEPTH", g: "ការបង្កើតកាលវិភាគស្វ័យប្រវត្តិ", t: "int", label: "ជម្រៅ Repair", hint: "១ = រើ ១ មេរៀន · ២ = ល្អជាង តែយឺតជាងបន្តិច", min: 1, max: 3 },
  { k: "TIMETABLE_BACKUP_KEEP", g: "ការបម្រុងទុក", t: "int", label: "ចំនួនកំណែបម្រុងទុកកាលវិភាគដែលរក្សា", hint: "កំណែចាស់ជាងនេះត្រូវបានលុបដោយស្វ័យប្រវត្តិ", min: 1, max: 30 },
  { k: "SCHED_ODD_CLASS_SESSION", g: "វេន និងបន្ទប់កុំព្យូទ័រ", t: "enum", label: "វេនរបស់ថ្នាក់លេខសេស (1,3,5)", hint: "AM = ព្រឹក · PM = រសៀល", opts: ['AM', 'PM'] },
  { k: "SCHED_EVEN_CLASS_SESSION", g: "វេន និងបន្ទប់កុំព្យូទ័រ", t: "enum", label: "វេនរបស់ថ្នាក់លេខគូ (2,4,6)", hint: "AM = ព្រឹក · PM = រសៀល", opts: ['AM', 'PM'] },
  { k: "COMPUTER_ROOM_COUNT", g: "វេន និងបន្ទប់កុំព្យូទ័រ", t: "int", label: "ចំនួនបន្ទប់កុំព្យូទ័រលំនាំដើម", hint: "កំណត់ចំនួនថ្នាក់ដែលរៀន 电脑 ព្រមគ្នាបាន", min: 1, max: 10 },
  { k: "COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY", g: "វេន និងបន្ទប់កុំព្យូទ័រ", t: "int", label: "ចំនួនថ្នាក់ 电脑 អតិបរមាក្នុង ១ ថ្ងៃ/គ្រូ", hint: "0 = មិនកំណត់", min: 0, max: 6 }
];

function sysGet_(k) {
  switch (k) {
    case 'TEACHER_MAX_PER_DAY': return TEACHER_MAX_PER_DAY;
    case 'TEACHER_MAX_PER_DAY_HARD': return TEACHER_MAX_PER_DAY_HARD;
    case 'TEACHER_MAX_CONSECUTIVE': return TEACHER_MAX_CONSECUTIVE;
    case 'TEACHER_GAP_WEIGHT': return TEACHER_GAP_WEIGHT;
    case 'SHIFT_CAPACITY_WARN': return SHIFT_CAPACITY_WARN;
    case 'SCHED_MAX_TRIES': return SCHED_MAX_TRIES;
    case 'SCHED_QUALITY_TRIES': return SCHED_QUALITY_TRIES;
    case 'COMPACT_CLASS_GAPS': return COMPACT_CLASS_GAPS;
    case 'REPAIR_ENABLED': return REPAIR_ENABLED;
    case 'REPAIR_DEPTH': return REPAIR_DEPTH;
    case 'TIMETABLE_BACKUP_KEEP': return TIMETABLE_BACKUP_KEEP;
    case 'SCHED_ODD_CLASS_SESSION': return SCHED_ODD_CLASS_SESSION;
    case 'SCHED_EVEN_CLASS_SESSION': return SCHED_EVEN_CLASS_SESSION;
    case 'COMPUTER_ROOM_COUNT': return COMPUTER_ROOM_COUNT;
    case 'COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY': return COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY;
  }
  return undefined;
}
function sysSet_(k, v) {
  switch (k) {
    case 'TEACHER_MAX_PER_DAY': TEACHER_MAX_PER_DAY = v; break;
    case 'TEACHER_MAX_PER_DAY_HARD': TEACHER_MAX_PER_DAY_HARD = v; break;
    case 'TEACHER_MAX_CONSECUTIVE': TEACHER_MAX_CONSECUTIVE = v; break;
    case 'TEACHER_GAP_WEIGHT': TEACHER_GAP_WEIGHT = v; break;
    case 'SHIFT_CAPACITY_WARN': SHIFT_CAPACITY_WARN = v; break;
    case 'SCHED_MAX_TRIES': SCHED_MAX_TRIES = v; break;
    case 'SCHED_QUALITY_TRIES': SCHED_QUALITY_TRIES = v; break;
    case 'COMPACT_CLASS_GAPS': COMPACT_CLASS_GAPS = v; break;
    case 'REPAIR_ENABLED': REPAIR_ENABLED = v; break;
    case 'REPAIR_DEPTH': REPAIR_DEPTH = v; break;
    case 'TIMETABLE_BACKUP_KEEP': TIMETABLE_BACKUP_KEEP = v; break;
    case 'SCHED_ODD_CLASS_SESSION': SCHED_ODD_CLASS_SESSION = v; break;
    case 'SCHED_EVEN_CLASS_SESSION': SCHED_EVEN_CLASS_SESSION = v; break;
    case 'COMPUTER_ROOM_COUNT': COMPUTER_ROOM_COUNT = v; break;
    case 'COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY': COMPUTER_MAX_BLOCKS_PER_TEACHER_DAY = v; break;
  }
}
// តម្លៃលំនាំដើម (ពីកូដខាងលើ) — ចាប់យកមុនពេលមានការអនុវត្តតម្លៃរក្សាទុក
var SYS_DEFAULTS_ = (function () { var d = {}; SYS_FIELDS.forEach(function (f) { d[f.k] = sysGet_(f.k); }); return d; })();

function sysClean_(f, v) {
  if (f.t === 'int') {
    var n = Math.round(Number(v));
    if (isNaN(n)) return undefined;
    return Math.max(f.min, Math.min(f.max, n));
  }
  if (f.t === 'bool') return (v === true || v === 'true');
  if (f.t === 'enum') return (f.opts.indexOf(String(v)) !== -1) ? String(v) : undefined;
  return undefined;
}
function sysLoad_() {
  var out = { values: {}, brand: {} };
  try {
    var raw = PropertiesService.getScriptProperties().getProperty(SYS_SETTINGS_KEY);
    if (raw) { var o = JSON.parse(raw); out.values = o.values || {}; out.brand = o.brand || {}; }
  } catch (e) {}
  return out;
}
function sysBrandMerged_(b) {
  return {
    nameKm: String(b.nameKm || SYS_BRAND_DEFAULT.nameKm),
    nameEn: String(b.nameEn || SYS_BRAND_DEFAULT.nameEn),
    nameZh: String(b.nameZh || SYS_BRAND_DEFAULT.nameZh)
  };
}
/** អនុវត្តការកំណត់ដែលបានរក្សាទុក (ហៅដោយ apiCall ក្នុងរាល់ការហៅ) */
function sysApplySettings_() {
  var st = sysLoad_();
  SYS_FIELDS.forEach(function (f) {
    if (st.values[f.k] === undefined) return;
    var v = sysClean_(f, st.values[f.k]);
    if (v !== undefined) sysSet_(f.k, v);
  });
}

/** 📖 អានការកំណត់បច្ចុប្បន្ន (គ្រប់តួនាទី) */
function getSystemSettings() {
  var st = sysLoad_();
  var fields = SYS_FIELDS.map(function (f) {
    var v = (st.values[f.k] !== undefined) ? sysClean_(f, st.values[f.k]) : undefined;
    var o = { k: f.k, g: f.g, t: f.t, label: f.label, hint: f.hint, def: SYS_DEFAULTS_[f.k], value: (v === undefined ? SYS_DEFAULTS_[f.k] : v) };
    if (f.min !== undefined) { o.min = f.min; o.max = f.max; }
    if (f.opts) o.opts = f.opts;
    return o;
  });
  return { fields: fields, brand: sysBrandMerged_(st.brand), brandDefault: SYS_BRAND_DEFAULT };
}

/** 💾 រក្សាទុកការកំណត់ (admin ប៉ុណ្ណោះ) — p = { values: {KEY: value}, brand: {nameKm, nameEn, nameZh} } */
function saveSystemSettings(p) {
  p = p || {};
  var vals = {}, brand = {};
  SYS_FIELDS.forEach(function (f) {
    if (!p.values || p.values[f.k] === undefined) return;
    var v = sysClean_(f, p.values[f.k]);
    if (v !== undefined) vals[f.k] = v;
  });
  ['nameKm', 'nameEn', 'nameZh'].forEach(function (k) {
    var s = String((p.brand && p.brand[k]) || '').trim().substring(0, 80);
    if (s && s !== SYS_BRAND_DEFAULT[k]) brand[k] = s;
  });
  PropertiesService.getScriptProperties().setProperty(SYS_SETTINGS_KEY, JSON.stringify({ values: vals, brand: brand }));
  try { logAction_('កែការកំណត់ប្រព័ន្ធ', (__SESSION_USER_ ? __SESSION_USER_.username : '') + ' · ' + Object.keys(vals).length + ' ធាតុ', { success: true }); } catch (e) {}
  return { ok: true, message: 'បានរក្សាទុកការកំណត់ប្រព័ន្ធ', brand: sysBrandMerged_(brand) };
}

/** ↩️ កំណត់ឡើងវិញជាតម្លៃលំនាំដើម (admin ប៉ុណ្ណោះ) */
function resetSystemSettings() {
  PropertiesService.getScriptProperties().deleteProperty(SYS_SETTINGS_KEY);
  try { logAction_('កំណត់ប្រព័ន្ធឡើងវិញ', __SESSION_USER_ ? __SESSION_USER_.username : '', { success: true }); } catch (e) {}
  return { ok: true, message: 'បានកំណត់ឡើងវិញជាតម្លៃលំនាំដើម' };
}

/** ℹ️ ព័ត៌មានអំពីប្រព័ន្ធ (គ្រប់តួនាទី) */
function getAboutInfo() {
  var ss = '';
  try { ss = SpreadsheetApp.getActiveSpreadsheet().getName(); } catch (e) {}
  var tz = '';
  try { tz = Session.getScriptTimeZone(); } catch (e) {}
  return {
    name: APP_NAME, version: APP_VERSION, releaseDate: APP_RELEASE_DATE,
    spreadsheet: ss, timezone: tz,
    user: __SESSION_USER_ ? { name: __SESSION_USER_.name, username: __SESSION_USER_.username, role: __SESSION_USER_.role } : null
  };
}

/* =====================================================================
 * 🌐 doPost — ទ្វារសម្រាប់ app នៅលើ GitHub Pages (PWA)
 *    បិទភ្ជាប់នៅ "ចុងបំផុត" នៃ Code.gs (មិនត្រូវលុបអ្វីដែលមានស្រាប់ទេ) រួច Deploy កំណែថ្មី
 *    ការពារដោយ Login/Token ដែលមានស្រាប់ (apiCall + auth*) — មុខងារក្រៅបញ្ជីនេះត្រូវបានបដិសេធ
 * ===================================================================== */
/** 🖼️ ប្តូរ USERNAME និង REPO ជាឈ្មោះ GitHub និងឈ្មោះ repo របស់អ្នក (ទុកដដែលបើមិនចង់ប្រើ) */
var WEB_FAVICON_URL_ = 'https://vanda2030.github.io/dh-timetable-app/icon-192.png';

var WEB_PUBLIC_FUNCTIONS_ = [
  'apiCall', 'authLogin', 'authCheck', 'authLogout',
  'authChangePassword', 'authListUsers', 'authSaveUser', 'authResetPassword', 'authDeleteUser',
  'getAboutInfo', 'getSystemSettings'
];

function doPost(e) {
  var out;
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var fn = String(req.fn || '');
    if (WEB_PUBLIC_FUNCTIONS_.indexOf(fn) === -1) throw new Error('មុខងារមិនត្រូវបានអនុញ្ញាត: ' + fn);
    var f = globalThis[fn];
    if (typeof f !== 'function') throw new Error('រកមិនឃើញមុខងារ: ' + fn);
    var args = Array.isArray(req.args) ? req.args : [];
    var result = f.apply(null, args);
    out = { ok: true, result: (result === undefined ? null : result) };
  } catch (err) {
    out = { ok: false, error: (err && err.message) ? String(err.message) : String(err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}