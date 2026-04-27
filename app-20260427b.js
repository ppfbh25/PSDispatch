const RESULT_SELECTION_STORAGE_KEY = "selectedResultIds";
const WORK_HISTORY_MAX_ITEMS = 5;

const ACTIVE_FORM_FIELDS = [
  { id: "name", label: "Name / 氏名", type: "text" },
  { id: "age", label: "Age / 年齢", type: "number" },
  { id: "height", label: "Height / 身長", type: "select" },
  { id: "weight", label: "Weight / 重さ", type: "select" },
  { id: "nationality", label: "Nationality / 国籍", type: "text" },
  { id: "visaType", label: "Visa Type / ビザの種類", type: "select" },
  { id: "prefecture", label: "Prefecture / 都道府県", type: "select" },
  { id: "city", label: "City / 市区町村", type: "text" },
  { id: "interviewDate", label: "Interview Date / 面接日", type: "date" },
  { id: "interviewer", label: "Interviewer / 面接担当者", type: "text" },
  { id: "applicationReason", label: "Application Reason / 応募理由", type: "textarea" },
  { id: "preferences", label: "Preferences / 希望条件", type: "textarea" },
  { id: "preferredWorkTime", label: "Preferred work time / 希望勤務時間", type: "select" },
  { id: "licenses", label: "Licenses / 免許・資格", type: "textarea" },
  { id: "skills", label: "Skills / スキル", type: "textarea" },
  { id: "japaneseConversationalLevel", label: "Japanese conversational level / 日本語会話レベル", type: "select" },
  { id: "japaneseReadingLevel", label: "Japanese reading level / 日本語の読解レベル", type: "select" },
  { id: "japaneseWritingLevel", label: "Japanese writing level / 日本語ライティングレベル", type: "select" },
  { id: "hiraganaLevel", label: "Hiragana level / ひらがなレベル", type: "select" },
  { id: "katakanaLevel", label: "Katakana level / カタカナレベル", type: "select" },
  { id: "kanjiLevel", label: "Kanji level / 漢字レベル", type: "select" },
  { id: "workConditions", label: "Work Conditions / 就労条件", type: "textarea" },
  { id: "workHistory", label: "Work History / 就業記録", type: "workHistoryList" },
  { id: "evaluation", label: "Evaluation / 評価", type: "select" },
  { id: "notes", label: "Notes / 備考", type: "textarea" },
  { id: "leadSource", label: "Lead Source / 応募経路", type: "select" },
  { id: "handledBy", label: "Handled By / 担当者", type: "select" },
  { id: "processStatus", label: "Process Status / 進捗状況", type: "select" },
  { id: "lastUpdate", label: "Last Update / 更新日", type: "date" },
  { id: "phoneNumber", label: "Phone Number / 電話番号", type: "text" },
  { id: "emailAddress", label: "Email Address / 電子メール", type: "text" },
  { id: "internalNotes", label: "Internal Notes / 社内メモ", type: "textarea" }
];

const HEIGHT_OPTIONS = [
  "145 - 155 cm",
  "156 - 165 cm",
  "166 - 175 cm",
  "176 - or more / 以上"
];

const WEIGHT_OPTIONS = [
  "Underweight / 低体重",
  "Normal weight / 普通体重",
  "Overweight / 過体重",
  "Obesity / 肥満"
];

const VISA_TYPE_OPTIONS = [
  "Engineer / Specialist in Humanities / International Services / 技術・人文知識・国際業務",
  "Highly Skilled Professional (i) / 高度専門職 (i)",
  "Intra-company Transferee / 企業内転勤",
  "Business Manager / 経営・管理",
  "Skilled Labor / 技能",
  "Specified Skilled Worker (i) / 特定技能 (i)",
  "Specified Skilled Worker (ii) / 特定技能 (ii)",
  "Entertainer / 興行",
  "Journalist / 報道",
  "Legal / Accounting Services / 法律・会計業務",
  "Medical Services / 医療",
  "Researcher / 研究",
  "Instructor / 教育",
  "Professor / 教授",
  "Artist / 芸術",
  "Religious Activities / 宗教",
  "Diplomat / 外交",
  "Official / 公用",
  "Student / 留学",
  "Trainee / 研修",
  "Technical Intern Training / 技能実習",
  "Dependent / 家族滞在",
  "Spouse or Child of Japanese National / 日本人の配偶者等",
  "Spouse or Child of Permanent Resident / 永住者の配偶者等",
  "Long-Term Resident / 定住者",
  "Permanent Resident / 永住者",
  "Highly Skilled Professional (ii) / 高度専門職 (ii)",
  "Designated Activities / 特定活動"
];

const JAPANESE_LEVEL_OPTIONS = [
  "Beginner / 初級",
  "Basic / 基本",
  "Intermediate / 中級",
  "Advanced / 上級",
  "Fluent/Native level / 流暢・ネイティブレベル"
];

const YES_NO_LITTLE_OPTIONS = [
  "Yes / はい",
  "No / いいえ",
  "A little / 少し"
];

const EVALUATION_OPTIONS = [
  "4 - Excellent / 優秀",
  "3 - Good / 良い",
  "2 - Average / 普通",
  "1 - Poor / 悪い"
];

const LEAD_SOURCE_OPTIONS = [
  "Facebook",
  "Instagram",
  "TikTok",
  "Referral / 紹介",
  "Website",
  "Walk-in",
  "Other / その他"
];

const HANDLER_OPTIONS = ["Bang", "Shanu", "Noriko", "Betsy"];

const PROCESS_STATUS_OPTIONS = [
  "New",
  "Interviewed",
  "In Process",
  "Hired",
  "Rejected",
  "On Hold"
];

const PREFERRED_WORK_TIME_OPTIONS = [
  "Morning shift / 朝勤",
  "Night shift / 夜勤",
  "Both / 共"
];

const WORK_HISTORY_FIELD_DEFINITIONS = [
  { id: "companyName", label: "Company Name / 会社名", type: "text" },
  { id: "prefecture", label: "Prefecture / 都道府県", type: "select" },
  { id: "city", label: "City / 市区町村", type: "text" },
  { id: "companyField", label: "Company Field / 企業分野", type: "text" },
  { id: "periodTime", label: "Period time of working / 労働時間の期間", type: "text" },
  { id: "comment", label: "Comment / コメント", type: "textarea" }
];

let currentResults = [];
let previewCandidate = null;
let previewPhotoFile = null;

function getById(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTextValue(id) {
  return (getById(id)?.value || "").trim();
}

function getNumberValue(id) {
  const value = getById(id)?.value;
  return value ? Number(value) : null;
}

function fillSelectOptions(select, values, placeholder = "Select") {
  if (!select) return;
  select.innerHTML = "";
  const option = document.createElement("option");
  option.value = "";
  option.textContent = placeholder;
  select.appendChild(option);
  values.forEach(function (value) {
    const item = document.createElement("option");
    item.value = value;
    item.textContent = value;
    select.appendChild(item);
  });
}

function getPrefectureList() {
  return [
    "Hokkaido", "Aomori", "Iwate", "Miyagi", "Akita", "Yamagata", "Fukushima",
    "Ibaraki", "Tochigi", "Gunma", "Saitama", "Chiba", "Tokyo", "Kanagawa",
    "Niigata", "Toyama", "Ishikawa", "Fukui", "Yamanashi", "Nagano",
    "Gifu", "Shizuoka", "Aichi", "Mie",
    "Shiga", "Kyoto", "Osaka", "Hyogo", "Nara", "Wakayama",
    "Tottori", "Shimane", "Okayama", "Hiroshima", "Yamaguchi",
    "Tokushima", "Kagawa", "Ehime", "Kochi",
    "Fukuoka", "Saga", "Nagasaki", "Kumamoto", "Oita", "Miyazaki", "Kagoshima", "Okinawa"
  ];
}

function getFormSelectOptions(fieldId) {
  if (fieldId === "prefecture") return getPrefectureList();
  if (fieldId === "height") return HEIGHT_OPTIONS;
  if (fieldId === "weight") return WEIGHT_OPTIONS;
  if (fieldId === "visaType") return VISA_TYPE_OPTIONS;
  if (fieldId === "evaluation") return EVALUATION_OPTIONS;
  if (fieldId === "leadSource") return LEAD_SOURCE_OPTIONS;
  if (fieldId === "handledBy") return HANDLER_OPTIONS;
  if (fieldId === "processStatus") return PROCESS_STATUS_OPTIONS;
  if (fieldId === "preferredWorkTime") return PREFERRED_WORK_TIME_OPTIONS;
  if (["japaneseConversationalLevel", "japaneseReadingLevel", "japaneseWritingLevel"].includes(fieldId)) {
    return JAPANESE_LEVEL_OPTIONS;
  }
  if (["hiraganaLevel", "katakanaLevel", "kanjiLevel"].includes(fieldId)) {
    return YES_NO_LITTLE_OPTIONS;
  }
  return [];
}

function getEmptyWorkHistoryEntry() {
  return {
    experienceOrder: 1,
    companyName: "",
    prefecture: "",
    city: "",
    companyField: "",
    periodTime: "",
    comment: ""
  };
}

function parseWorkHistoryEntries(rawValue) {
  if (!rawValue) return [];
  if (Array.isArray(rawValue)) {
    return rawValue.map(function (entry, index) {
      return {
        experienceOrder: entry.experienceOrder || index + 1,
        companyName: entry.companyName || "",
        prefecture: entry.prefecture || "",
        city: entry.city || "",
        companyField: entry.companyField || "",
        periodTime: entry.periodTime || "",
        comment: entry.comment || ""
      };
    });
  }
  try {
    return parseWorkHistoryEntries(JSON.parse(rawValue));
  } catch (error) {
    return [];
  }
}

function formatWorkHistoryEntries(rawValue) {
  const entries = parseWorkHistoryEntries(rawValue);
  if (!entries.length) return "";
  return entries.map(function (entry, index) {
    const order = entry.experienceOrder || index + 1;
    return [
      `Experience ${order} / 経験 ${order}`,
      `Company Name: ${entry.companyName || "-"}`,
      `Prefecture: ${entry.prefecture || "-"}`,
      `City: ${entry.city || "-"}`,
      `Company Field: ${entry.companyField || "-"}`,
      `Period time of working: ${entry.periodTime || "-"}`,
      `Comment: ${entry.comment || "-"}`
    ].join("\n");
  }).join("\n\n");
}

function renumberWorkHistoryEntries(root = document) {
  root.querySelectorAll(".work-history-entry").forEach(function (entryNode, index) {
    const title = entryNode.querySelector(".work-history-entry-title");
    const orderInput = entryNode.querySelector('[data-work-history-field="experienceOrder"]');
    if (title) title.textContent = `Experience ${index + 1} / 経験 ${index + 1}`;
    if (orderInput) orderInput.value = String(index + 1);
  });
}

function updateWorkHistoryAddButton(root = document) {
  const addButton = root.querySelector(".work-history-add-button");
  const entriesCount = root.querySelectorAll(".work-history-entry").length;
  if (!addButton) return;
  addButton.disabled = entriesCount >= WORK_HISTORY_MAX_ITEMS;
  addButton.textContent = entriesCount >= WORK_HISTORY_MAX_ITEMS
    ? "Maximum 5 experiences / 最大5件"
    : "Add Experience / 経験追加";
}

function removeWorkHistoryEntry(entryNode, root = document) {
  const entries = root.querySelectorAll(".work-history-entry");
  if (entries.length <= 1) {
    entryNode.querySelectorAll("input, textarea, select").forEach(function (element) {
      if (element.type !== "hidden") element.value = "";
    });
    renumberWorkHistoryEntries(root);
    return;
  }
  entryNode.remove();
  renumberWorkHistoryEntries(root);
  updateWorkHistoryAddButton(root);
}

function createWorkHistoryEntry(initialData = {}, root = document) {
  const wrapper = document.createElement("div");
  wrapper.className = "work-history-entry";
  wrapper.style.border = "1px solid #dbe2ea";
  wrapper.style.borderRadius = "12px";
  wrapper.style.padding = "16px";
  wrapper.style.marginBottom = "16px";
  wrapper.style.background = "#f8fafc";

  const titleRow = document.createElement("div");
  titleRow.style.display = "flex";
  titleRow.style.justifyContent = "space-between";
  titleRow.style.alignItems = "center";
  titleRow.style.marginBottom = "12px";

  const title = document.createElement("div");
  title.className = "work-history-entry-title";
  title.style.fontWeight = "bold";
  title.style.color = "#0f172a";
  title.textContent = "Experience / 経験";
  titleRow.appendChild(title);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Remove / 削除";
  removeButton.style.maxWidth = "180px";
  removeButton.style.backgroundColor = "#b91c1c";
  removeButton.onclick = function () {
    removeWorkHistoryEntry(wrapper, root);
  };
  titleRow.appendChild(removeButton);
  wrapper.appendChild(titleRow);

  const orderInput = document.createElement("input");
  orderInput.type = "hidden";
  orderInput.setAttribute("data-work-history-field", "experienceOrder");
  orderInput.value = String(initialData.experienceOrder || 1);
  wrapper.appendChild(orderInput);

  WORK_HISTORY_FIELD_DEFINITIONS.forEach(function (field) {
    const label = document.createElement("label");
    label.textContent = field.label;
    wrapper.appendChild(label);

    let input;
    if (field.type === "textarea") {
      input = document.createElement("textarea");
    } else if (field.type === "select") {
      input = document.createElement("select");
      fillSelectOptions(input, getPrefectureList());
    } else {
      input = document.createElement("input");
      input.type = "text";
    }

    input.setAttribute("data-work-history-field", field.id);
    input.value = initialData[field.id] || "";
    wrapper.appendChild(input);
  });

  return wrapper;
}

function addWorkHistoryEntry(initialData = {}, root = document) {
  const list = root.querySelector(".work-history-entries");
  if (!list) return;
  if (list.querySelectorAll(".work-history-entry").length >= WORK_HISTORY_MAX_ITEMS) return;
  list.appendChild(createWorkHistoryEntry(initialData, root));
  renumberWorkHistoryEntries(root);
  updateWorkHistoryAddButton(root);
}

function resetWorkHistoryEntries(rawValue = "", root = document) {
  const list = root.querySelector(".work-history-entries");
  if (!list) return;
  list.innerHTML = "";
  const entries = parseWorkHistoryEntries(rawValue);
  if (entries.length) {
    entries.slice(0, WORK_HISTORY_MAX_ITEMS).forEach(function (entry) {
      addWorkHistoryEntry(entry, root);
    });
  } else {
    addWorkHistoryEntry(getEmptyWorkHistoryEntry(), root);
  }
  renumberWorkHistoryEntries(root);
  updateWorkHistoryAddButton(root);
}

function serializeWorkHistoryEntries(root = document) {
  return Array.from(root.querySelectorAll(".work-history-entry"))
    .map(function (entryNode, index) {
      return {
        experienceOrder: index + 1,
        companyName: entryNode.querySelector('[data-work-history-field="companyName"]')?.value.trim() || "",
        prefecture: entryNode.querySelector('[data-work-history-field="prefecture"]')?.value || "",
        city: entryNode.querySelector('[data-work-history-field="city"]')?.value.trim() || "",
        companyField: entryNode.querySelector('[data-work-history-field="companyField"]')?.value.trim() || "",
        periodTime: entryNode.querySelector('[data-work-history-field="periodTime"]')?.value.trim() || "",
        comment: entryNode.querySelector('[data-work-history-field="comment"]')?.value.trim() || ""
      };
    })
    .filter(function (entry) {
      return Object.keys(entry).some(function (key) {
        return key !== "experienceOrder" && String(entry[key]).trim() !== "";
      });
    });
}

function generateDynamicForm(containerId, mode = "create") {
  const container = getById(containerId);
  if (!container) return;
  container.innerHTML = "";

  ACTIVE_FORM_FIELDS.forEach(function (field) {
    if (field.type === "workHistoryList") {
      const label = document.createElement("label");
      label.textContent = field.label;
      container.appendChild(label);

      const wrapper = document.createElement("div");
      wrapper.style.marginBottom = "16px";

      const entries = document.createElement("div");
      entries.className = "work-history-entries";
      wrapper.appendChild(entries);

      const helper = document.createElement("p");
      helper.textContent = "You can add up to 5 experiences / 最大5件まで追加できます";
      helper.style.marginTop = "0";
      helper.style.marginBottom = "12px";
      helper.style.color = "#64748b";
      helper.style.fontSize = "14px";
      wrapper.appendChild(helper);

      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.className = "work-history-add-button";
      addButton.textContent = "Add Experience / 経験追加";
      addButton.onclick = function () {
        addWorkHistoryEntry(getEmptyWorkHistoryEntry(), container);
      };
      wrapper.appendChild(addButton);

      container.appendChild(wrapper);
      resetWorkHistoryEntries("", container);
      return;
    }

    const label = document.createElement("label");
    label.textContent = field.label;
    label.setAttribute("for", `${mode}-${field.id}`);
    container.appendChild(label);

    let input;
    if (field.type === "textarea") {
      input = document.createElement("textarea");
    } else if (field.type === "select") {
      input = document.createElement("select");
      fillSelectOptions(input, getFormSelectOptions(field.id));
    } else {
      input = document.createElement("input");
      input.type = field.type;
    }
    input.id = `${mode}-${field.id}`;
    input.dataset.fieldId = field.id;
    container.appendChild(input);
  });
}

function generateForm() {
  generateDynamicForm("formContainer", "create");
}

function generateEditForm() {
  generateDynamicForm("editFormContainer", "edit");
}

function getSelectedResultIds() {
  try {
    return JSON.parse(localStorage.getItem(RESULT_SELECTION_STORAGE_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

function setSelectedResultIds(ids) {
  localStorage.setItem(RESULT_SELECTION_STORAGE_KEY, JSON.stringify(ids));
}

function toggleResultSelection(id, checked) {
  const ids = new Set(getSelectedResultIds());
  if (checked) ids.add(String(id));
  else ids.delete(String(id));
  setSelectedResultIds(Array.from(ids));
  updateSelectedCount();
}

function updateSelectedCount() {
  const counter = getById("selectedCount");
  if (!counter) return;
  const count = getSelectedResultIds().length;
  counter.textContent = `Selected: ${count} / 選択数: ${count}`;
}

function sanitizeFileName(value) {
  return String(value || "profile").replace(/[\\/:*?"<>|]+/g, "_").trim();
}

function readFileAsDataUrl(file) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onload = function () {
      resolve(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getJsPdfConstructor() {
  return window.jspdf && window.jspdf.jsPDF ? window.jspdf.jsPDF : null;
}

function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
}

function isLineInAppBrowser() {
  return /Line/i.test(navigator.userAgent || "");
}

function downloadPdfDocument(doc, filename) {
  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);

  if (isMobileDevice()) {
    const opened = window.open(url, "_blank");
    if (!opened) {
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.target = "_blank";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }
    if (isLineInAppBrowser()) {
      alert("LINE in-app browser may block direct downloads. If the PDF preview opens, use your browser menu to open it in Safari/Chrome for saving. / LINEのアプリ内ブラウザでは直接ダウンロードできない場合があります。PDFが開いたら、ブラウザメニューからSafariまたはChromeで開いて保存してください。");
    }
  } else {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.target = "_blank";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 60000);
}

function ensurePdfSpace(doc, y, neededHeight, topMargin, bottomMargin) {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + neededHeight > pageHeight - bottomMargin) {
    doc.addPage();
    return topMargin;
  }
  return y;
}

function addKeyValueLines(doc, items, startX, startY, labelWidth, lineHeight, valueWidth) {
  let y = startY;
  items.forEach(function (item) {
    const label = String(item[0] || "");
    const value = String(item[1] || "-");
    const wrappedValue = doc.splitTextToSize(value, valueWidth);
    doc.setFont("helvetica", "bold");
    doc.text(label, startX, y);
    doc.setFont("helvetica", "normal");
    doc.text(wrappedValue, startX + labelWidth, y);
    y += Math.max(lineHeight, wrappedValue.length * lineHeight);
  });
  return y;
}

function addSectionBlock(doc, title, content, margin, y, pageWidth, topMargin, bottomMargin) {
  const boxWidth = pageWidth - margin * 2;
  const titleLines = doc.splitTextToSize(String(title || ""), boxWidth - 10);
  const contentLines = doc.splitTextToSize(String(content || "-"), boxWidth - 10);
  const height = 10 + titleLines.length * 6 + contentLines.length * 6 + 10;
  y = ensurePdfSpace(doc, y, height, topMargin, bottomMargin);

  doc.setDrawColor(219, 226, 234);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, y, boxWidth, height, 4, 4, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(titleLines, margin + 5, y + 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(contentLines, margin + 5, y + 16);
  return y + height + 8;
}

async function exportResultsPdf(title, candidates, filename) {
  const JsPdf = getJsPdfConstructor();
  if (!JsPdf) {
    openPrintDialogWindow(title, buildResultsPrintHtml(title, candidates));
    return;
  }

  const doc = new JsPdf({ orientation: "portrait", unit: "mm", format: "a4" });
  const margin = 14;
  const topMargin = 16;
  const bottomMargin = 14;
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = topMargin;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(title, margin, y);
  y += 8;
  doc.setDrawColor(30, 136, 229);
  doc.setLineWidth(1.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  candidates.forEach(function (candidate, index) {
    const lines = [
      `Name / 氏名: ${candidate.name || "-"}`,
      `Prefecture / 都道府県: ${candidate.prefecture || "-"}`,
      `Age / 年齢: ${candidate.age || "-"}`,
      `Phone / 電話番号: ${candidate.phoneNumber || "-"}`,
      `Skills / スキル: ${candidate.skills || "-"}`
    ];
    const wrapped = lines.flatMap(function (line) {
      return doc.splitTextToSize(line, pageWidth - margin * 2 - 8);
    });
    const boxHeight = 10 + wrapped.length * 6 + 8;
    y = ensurePdfSpace(doc, y, boxHeight, topMargin, bottomMargin);

    doc.setDrawColor(219, 226, 234);
    doc.setFillColor(253, 254, 254);
    doc.roundedRect(margin, y, pageWidth - margin * 2, boxHeight, 4, 4, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(`Candidate ${index + 1}`, margin + 4, y + 7);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(wrapped, margin + 4, y + 14);
    y += boxHeight + 8;
  });

  downloadPdfDocument(doc, filename);
}

async function exportProfilePdf(candidate, photoDataUrl) {
  const JsPdf = getJsPdfConstructor();
  if (!JsPdf) {
    openPrintDialogWindow(`${sanitizeFileName(candidate.name) || "profile"}.pdf`, buildProfilePrintHtml(candidate, photoDataUrl));
    return;
  }

  const doc = new JsPdf({ orientation: "portrait", unit: "mm", format: "a4" });
  const margin = 12;
  const topMargin = 14;
  const bottomMargin = 14;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let y = topMargin;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Professional CV / プロフェッショナルCV", margin, y);
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Generated from Dispatch App Supabase", margin, y);
  y += 6;
  doc.setDrawColor(30, 136, 229);
  doc.setLineWidth(1.6);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  const heroX = margin;
  const heroY = y;
  const heroW = pageWidth - margin * 2;
  const heroH = 94;
  doc.setFillColor(237, 244, 255);
  doc.setDrawColor(185, 214, 255);
  doc.roundedRect(heroX, heroY, heroW, heroH, 4, 4, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(String(candidate.name || "No name"), heroX + 5, heroY + 10);

  const gridItems = [
    ["Name / 氏名", candidate.name],
    ["Age / 年齢", candidate.age],
    ["Height / 身長", candidate.height],
    ["Weight / 重さ", candidate.weight],
    ["Phone / 電話番号", candidate.phoneNumber],
    ["Email / メール", candidate.emailAddress],
    ["Nationality / 国籍", candidate.nationality],
    ["Visa Type / ビザの種類", candidate.visaType],
    ["Prefecture / 都道府県", candidate.prefecture],
    ["City / 市区町村", candidate.city],
    ["Interview Date / 面接日", candidate.interviewDate],
    ["Interviewer / 面接担当者", candidate.interviewer],
    ["Lead Source / 応募経路", candidate.leadSource],
    ["Handled By / 担当者", candidate.handledBy],
    ["Process Status / 進捗状況", candidate.processStatus],
    ["Evaluation / 評価", candidate.evaluation],
    ["Last Update / 更新日", candidate.lastUpdate]
  ];

  doc.setFontSize(10);
  const labelWidth = 48;
  const photoAreaW = 46;
  const leftAreaWidth = heroW - photoAreaW - 16;
  addKeyValueLines(doc, gridItems, heroX + 5, heroY + 18, labelWidth, 5.5, leftAreaWidth - labelWidth);

  const photoX = heroX + heroW - photoAreaW - 5;
  const photoY = heroY + 6;
  const photoW = photoAreaW;
  const photoH = heroH - 12;
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(photoX, photoY, photoW, photoH, 4, 4, "FD");

  if (photoDataUrl) {
    try {
      const image = new Image();
      await new Promise(function (resolve, reject) {
        image.onload = resolve;
        image.onerror = reject;
        image.src = photoDataUrl;
      });
      const ratio = Math.min(photoW / image.width, photoH / image.height);
      const drawW = image.width * ratio;
      const drawH = image.height * ratio;
      const drawX = photoX + (photoW - drawW) / 2;
      const drawY = photoY + (photoH - drawH) / 2;
      const format = photoDataUrl.includes("image/png") ? "PNG" : "JPEG";
      doc.addImage(photoDataUrl, format, drawX, drawY, drawW, drawH);
    } catch (error) {
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text("Photo unavailable", photoX + 7, photoY + photoH / 2);
      doc.setTextColor(15, 23, 42);
    }
  } else {
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text("No Photo / 写真なし", photoX + 7, photoY + photoH / 2);
    doc.setTextColor(15, 23, 42);
  }

  y = heroY + heroH + 8;

  const blockItems = [
    ["Application Reason / 応募理由", candidate.applicationReason],
    ["Preferences / 希望条件", candidate.preferences],
    ["Preferred work time / 希望勤務時間", candidate.preferredWorkTime],
    ["Licenses / 免許・資格", candidate.licenses],
    ["Skills / スキル", candidate.skills],
    ["Japanese conversational level / 日本語会話レベル", candidate.japaneseConversationalLevel],
    ["Japanese reading level / 日本語の読解レベル", candidate.japaneseReadingLevel],
    ["Japanese writing level / 日本語ライティングレベル", candidate.japaneseWritingLevel],
    ["Hiragana level / ひらがなレベル", candidate.hiraganaLevel],
    ["Katakana level / カタカナレベル", candidate.katakanaLevel],
    ["Kanji level / 漢字レベル", candidate.kanjiLevel],
    ["Work Conditions / 就労条件", candidate.workConditions],
    ["Work History / 就業記録", formatWorkHistoryEntries(candidate.workHistory)],
    ["Notes / 備考", candidate.notes],
    ["Internal Notes / 社内メモ", candidate.internalNotes]
  ];

  blockItems.forEach(function (item) {
    y = addSectionBlock(doc, item[0], item[1], margin, y, pageWidth, topMargin, bottomMargin);
  });

  if (y > pageHeight - bottomMargin) {
    doc.addPage();
  }

  downloadPdfDocument(doc, `${sanitizeFileName(candidate.name) || "profile"}.pdf`);
}

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    ...extra
  };
}

async function supabaseRequest(path, options = {}) {
  const requestOptions = {
    method: options.method || "GET",
    headers: supabaseHeaders(options.headers || {})
  };

  if (options.body !== undefined) {
    requestOptions.body = JSON.stringify(options.body);
    requestOptions.headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${SUPABASE_REST_URL}${path}`, requestOptions);
  const text = await response.text();
  if (!response.ok) {
    throw new Error(text || `HTTP ${response.status}`);
  }
  if (!text) return null;
  return JSON.parse(text);
}

function candidateFormToRow(data) {
  return {
    name: data.Name || null,
    age: data.Age ?? null,
    height: data.Height || null,
    weight: data.Weight || null,
    nationality: data.Nationality || null,
    visa_type: data.VisaType || null,
    prefecture: data.Prefecture || null,
    city: data.City || null,
    interview_date: data.InterviewDate || null,
    interviewer: data.Interviewer || null,
    application_reason: data.ApplicationReason || null,
    preferences: data.Preferences || null,
    preferred_work_time: data.PreferredWorkTime || null,
    licenses: data.Licenses || null,
    skills: data.Skills || null,
    japanese_conversational_level: data.JapaneseConversationalLevel || null,
    japanese_reading_level: data.JapaneseReadingLevel || null,
    japanese_writing_level: data.JapaneseWritingLevel || null,
    hiragana_level: data.HiraganaLevel || null,
    katakana_level: data.KatakanaLevel || null,
    kanji_level: data.KanjiLevel || null,
    work_conditions: data.WorkConditions || null,
    evaluation: data.Evaluation || null,
    notes: data.Notes || null,
    lead_source: data.LeadSource || null,
    handled_by: data.HandledBy || null,
    process_status: data.ProcessStatus || null,
    last_update: data.LastUpdate || null,
    phone_number: data.PhoneNumber || null,
    email_address: data.EmailAddress || null,
    internal_notes: data.InternalNotes || null
  };
}

function workHistoryToRows(candidateId, entries) {
  return entries.map(function (entry, index) {
    return {
      candidate_id: candidateId,
      experience_order: entry.experienceOrder || index + 1,
      company_name: entry.companyName || null,
      prefecture: entry.prefecture || null,
      city: entry.city || null,
      company_field: entry.companyField || null,
      period_time: entry.periodTime || null,
      comment: entry.comment || null
    };
  });
}

function mapCandidateRow(row, workHistoryRows = []) {
  return {
    id: row.id,
    name: row.name || "",
    age: row.age ?? "",
    height: row.height || "",
    weight: row.weight || "",
    nationality: row.nationality || "",
    visaType: row.visa_type || "",
    prefecture: row.prefecture || "",
    city: row.city || "",
    interviewDate: row.interview_date || "",
    interviewer: row.interviewer || "",
    applicationReason: row.application_reason || "",
    preferences: row.preferences || "",
    preferredWorkTime: row.preferred_work_time || "",
    licenses: row.licenses || "",
    skills: row.skills || "",
    japaneseConversationalLevel: row.japanese_conversational_level || "",
    japaneseReadingLevel: row.japanese_reading_level || "",
    japaneseWritingLevel: row.japanese_writing_level || "",
    hiraganaLevel: row.hiragana_level || "",
    katakanaLevel: row.katakana_level || "",
    kanjiLevel: row.kanji_level || "",
    workConditions: row.work_conditions || "",
    workHistory: workHistoryRows
      .sort(function (a, b) {
        return (a.experience_order || 0) - (b.experience_order || 0);
      })
      .map(function (entry) {
        return {
          experienceOrder: entry.experience_order || 1,
          companyName: entry.company_name || "",
          prefecture: entry.prefecture || "",
          city: entry.city || "",
          companyField: entry.company_field || "",
          periodTime: entry.period_time || "",
          comment: entry.comment || ""
        };
      }),
    evaluation: row.evaluation || "",
    notes: row.notes || "",
    leadSource: row.lead_source || "",
    handledBy: row.handled_by || "",
    processStatus: row.process_status || "",
    lastUpdate: row.last_update || "",
    phoneNumber: row.phone_number || "",
    emailAddress: row.email_address || "",
    internalNotes: row.internal_notes || ""
  };
}

async function fetchCandidatesWithWorkHistory() {
  const candidateRows = await supabaseRequest("/candidates?select=*&order=id.desc");
  if (!candidateRows || !candidateRows.length) return [];
  const ids = candidateRows.map(function (row) { return row.id; }).join(",");
  const historyRows = await supabaseRequest(`/candidate_work_history?select=*&candidate_id=in.(${ids})&order=experience_order.asc`);
  const grouped = new Map();
  (historyRows || []).forEach(function (row) {
    const list = grouped.get(row.candidate_id) || [];
    list.push(row);
    grouped.set(row.candidate_id, list);
  });
  return candidateRows.map(function (row) {
    return mapCandidateRow(row, grouped.get(row.id) || []);
  });
}

async function fetchCandidateById(id) {
  const rows = await supabaseRequest(`/candidates?select=*&id=eq.${id}&limit=1`);
  const row = rows && rows[0];
  if (!row) return null;
  const historyRows = await supabaseRequest(`/candidate_work_history?select=*&candidate_id=eq.${id}&order=experience_order.asc`);
  return mapCandidateRow(row, historyRows || []);
}

function buildCandidatePayloadFromContainer(root, prefix) {
  const data = {};
  ACTIVE_FORM_FIELDS.forEach(function (field) {
    if (field.type === "workHistoryList") {
      data.WorkHistory = JSON.stringify(serializeWorkHistoryEntries(root));
      return;
    }
    const element = root.querySelector(`#${prefix}-${field.id}`);
    const rawValue = element?.value || "";
    data[field.id.charAt(0).toUpperCase() + field.id.slice(1)] =
      field.type === "number" ? (rawValue ? Number(rawValue) : null) : rawValue;
  });
  return data;
}

function populateFormFromCandidate(root, prefix, candidate) {
  ACTIVE_FORM_FIELDS.forEach(function (field) {
    if (field.type === "workHistoryList") {
      resetWorkHistoryEntries(candidate.workHistory || [], root);
      return;
    }
    const element = root.querySelector(`#${prefix}-${field.id}`);
    if (element) {
      element.value = candidate[field.id] ?? "";
    }
  });
}

async function saveCandidate() {
  try {
    const formContainer = getById("formContainer");
    const payload = buildCandidatePayloadFromContainer(formContainer, "create");
    const candidateRow = candidateFormToRow(payload);
    candidateRow.last_update = candidateRow.last_update || new Date().toISOString().slice(0, 10);

    const created = await supabaseRequest("/candidates", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: candidateRow
    });

    const createdCandidate = Array.isArray(created) ? created[0] : created;
    const workHistoryEntries = parseWorkHistoryEntries(payload.WorkHistory);
    if (workHistoryEntries.length) {
      await supabaseRequest("/candidate_work_history", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: workHistoryToRows(createdCandidate.id, workHistoryEntries)
      });
    }

    alert("Saved / 保存");
    clearForm();
  } catch (error) {
    console.error(error);
    alert(`Error saving candidate / 保存エラー\n${error.message}`);
  }
}

function clearForm() {
  const root = getById("formContainer");
  if (!root) return;
  ACTIVE_FORM_FIELDS.forEach(function (field) {
    if (field.type === "workHistoryList") {
      resetWorkHistoryEntries("", root);
      return;
    }
    const element = root.querySelector(`#create-${field.id}`);
    if (element) element.value = "";
  });
}

async function search() {
  try {
    const candidates = await fetchCandidatesWithWorkHistory();
    const skill = getTextValue("skill").toLowerCase();
    const pref = getTextValue("pref").toLowerCase();
    const ageMin = getNumberValue("ageMin");
    const ageMax = getNumberValue("ageMax");

    const filtered = candidates.filter(function (candidate) {
      const matchesSkill = !skill || String(candidate.skills || "").toLowerCase().includes(skill);
      const matchesPref = !pref || String(candidate.prefecture || "").toLowerCase().includes(pref);
      const age = Number(candidate.age || 0);
      const matchesAgeMin = ageMin === null || age >= ageMin;
      const matchesAgeMax = ageMax === null || age <= ageMax;
      return matchesSkill && matchesPref && matchesAgeMin && matchesAgeMax;
    });

    localStorage.setItem("results", JSON.stringify(filtered));
    localStorage.removeItem(RESULT_SELECTION_STORAGE_KEY);
    window.location.href = "results.html";
  } catch (error) {
    console.error(error);
    alert(`Error searching candidates / 検索エラー\n${error.message}`);
  }
}

function renderResults() {
  const list = getById("list");
  if (!list) return;
  currentResults = JSON.parse(localStorage.getItem("results") || "[]");
  list.innerHTML = "";

  if (!currentResults.length) {
    list.innerHTML = '<div class="empty-message">No candidates found / 候補者が見つかりませんでした</div>';
    updateSelectedCount();
    return;
  }

  const selectedIds = new Set(getSelectedResultIds());
  currentResults.forEach(function (candidate) {
    const checked = selectedIds.has(String(candidate.id)) ? "checked" : "";
    const card = document.createElement("div");
    card.className = "result-card";
    card.onclick = function (event) {
      if (event.target.closest(".result-checkbox") || event.target.closest(".result-select-label")) return;
      selectCandidate(candidate.id);
    };
    card.innerHTML = `
      <div class="result-header">
        <label class="result-select-label" onclick="event.stopPropagation()">
          <input class="result-checkbox" type="checkbox" ${checked} onchange="toggleResultSelection('${candidate.id}', this.checked)">
          <span>Select / 選択</span>
        </label>
      </div>
      <div class="result-name">${escapeHtml(candidate.name || "No name")}</div>
      <div class="result-line">Prefecture: ${escapeHtml(candidate.prefecture || "-")}</div>
      <div class="result-line">Age: ${escapeHtml(candidate.age || "-")}</div>
      <div class="result-line">Phone: ${escapeHtml(candidate.phoneNumber || "-")}</div>
      <div class="result-line">Skills: ${escapeHtml(candidate.skills || "-")}</div>
    `;
    list.appendChild(card);
  });

  updateSelectedCount();
}

function selectCandidate(id) {
  localStorage.setItem("selectedID", String(id));
  window.location.href = "edit.html";
}

async function loadCandidate() {
  try {
    const id = localStorage.getItem("selectedID");
    if (!id) return;
    const candidate = await fetchCandidateById(id);
    if (!candidate) return;

    const info = getById("candidateInfo");
    if (info) {
      info.innerHTML = `
        <b>${escapeHtml(candidate.name)}</b><br>
        Prefecture: ${escapeHtml(candidate.prefecture || "")}<br>
        Phone: ${escapeHtml(candidate.phoneNumber || "")}
      `;
    }

    const root = getById("editFormContainer");
    if (root) populateFormFromCandidate(root, "edit", candidate);
  } catch (error) {
    console.error(error);
    alert(`Error loading candidate / 読み込みエラー\n${error.message}`);
  }
}

async function updateCandidate() {
  try {
    const id = localStorage.getItem("selectedID");
    if (!id) return;

    const root = getById("editFormContainer");
    const payload = buildCandidatePayloadFromContainer(root, "edit");
    const candidateRow = candidateFormToRow(payload);
    candidateRow.last_update = new Date().toISOString().slice(0, 10);

    await supabaseRequest(`/candidates?id=eq.${id}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: candidateRow
    });

    await supabaseRequest(`/candidate_work_history?candidate_id=eq.${id}`, {
      method: "DELETE",
      headers: { Prefer: "return=minimal" }
    });

    const workHistoryEntries = parseWorkHistoryEntries(payload.WorkHistory);
    if (workHistoryEntries.length) {
      await supabaseRequest("/candidate_work_history", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: workHistoryToRows(Number(id), workHistoryEntries)
      });
    }

    alert("Updated / 更新");
    await loadCandidate();
  } catch (error) {
    console.error(error);
    alert(`Error updating candidate / 更新エラー\n${error.message}`);
  }
}

async function deleteCandidate() {
  const id = localStorage.getItem("selectedID");
  if (!id) return;
  const confirmed = window.confirm("Are you sure you want to delete this profile? / このプロフィールを削除しますか？");
  if (!confirmed) return;

  try {
    await supabaseRequest(`/candidates?id=eq.${id}`, {
      method: "DELETE",
      headers: { Prefer: "return=minimal" }
    });
    alert("Deleted / 削除");
    localStorage.removeItem("selectedID");
    window.location.href = "results.html";
  } catch (error) {
    console.error(error);
    alert(`Error deleting candidate / 削除エラー\n${error.message}`);
  }
}

function buildResultsPrintHtml(title, candidates) {
  const cards = candidates.map(function (candidate) {
    return `
      <div class="result-card">
        <h2>${escapeHtml(candidate.name || "No name")}</h2>
        <p><strong>Prefecture:</strong> ${escapeHtml(candidate.prefecture || "-")}</p>
        <p><strong>Age:</strong> ${escapeHtml(candidate.age || "-")}</p>
        <p><strong>Phone:</strong> ${escapeHtml(candidate.phoneNumber || "-")}</p>
        <p><strong>Skills:</strong> ${escapeHtml(candidate.skills || "-")}</p>
      </div>
    `;
  }).join("");

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${escapeHtml(title)}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 32px; color: #1f2937; }
        h1 { margin: 0 0 20px; }
        .result-card { border: 1px solid #dbe2ea; border-radius: 12px; padding: 16px; margin-bottom: 16px; }
        p { margin: 6px 0; }
      </style>
    </head>
    <body>
      <h1>${escapeHtml(title)}</h1>
      ${cards}
    </body>
    </html>
  `;
}

function buildProfilePrintHtml(candidate, photoDataUrl) {
  const gridItems = [
    ["Name / 氏名", candidate.name],
    ["Age / 年齢", candidate.age],
    ["Height / 身長", candidate.height],
    ["Weight / 重さ", candidate.weight],
    ["Phone / 電話番号", candidate.phoneNumber],
    ["Email / メール", candidate.emailAddress],
    ["Nationality / 国籍", candidate.nationality],
    ["Visa Type / ビザの種類", candidate.visaType],
    ["Prefecture / 都道府県", candidate.prefecture],
    ["City / 市区町村", candidate.city],
    ["Interview Date / 面接日", candidate.interviewDate],
    ["Interviewer / 面接担当者", candidate.interviewer],
    ["Lead Source / 応募経路", candidate.leadSource],
    ["Handled By / 担当者", candidate.handledBy],
    ["Process Status / 進捗状況", candidate.processStatus],
    ["Evaluation / 評価", candidate.evaluation],
    ["Last Update / 更新日", candidate.lastUpdate]
  ];

  const blockItems = [
    ["Application Reason / 応募理由", candidate.applicationReason],
    ["Preferences / 希望条件", candidate.preferences],
    ["Preferred work time / 希望勤務時間", candidate.preferredWorkTime],
    ["Licenses / 免許・資格", candidate.licenses],
    ["Skills / スキル", candidate.skills],
    ["Japanese conversational level / 日本語会話レベル", candidate.japaneseConversationalLevel],
    ["Japanese reading level / 日本語の読解レベル", candidate.japaneseReadingLevel],
    ["Japanese writing level / 日本語ライティングレベル", candidate.japaneseWritingLevel],
    ["Hiragana level / ひらがなレベル", candidate.hiraganaLevel],
    ["Katakana level / カタカナレベル", candidate.katakanaLevel],
    ["Kanji level / 漢字レベル", candidate.kanjiLevel],
    ["Work Conditions / 就労条件", candidate.workConditions],
    ["Work History / 就業記録", formatWorkHistoryEntries(candidate.workHistory)],
    ["Notes / 備考", candidate.notes],
    ["Internal Notes / 社内メモ", candidate.internalNotes]
  ];

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Professional CV</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 32px; color: #0f172a; }
        .print-header { margin-bottom: 20px; border-bottom: 8px solid #1e88e5; padding-bottom: 12px; }
        .print-header h1 { margin: 0 0 4px; font-size: 32px; }
        .profile-hero { display: grid; grid-template-columns: 1.4fr 0.8fr; gap: 20px; background: #edf4ff; border: 1px solid #b9d6ff; border-radius: 12px; padding: 16px; }
        .summary-grid { display: grid; grid-template-columns: 220px 1fr; gap: 8px 12px; margin-top: 12px; }
        .summary-grid strong { color: #0f172a; }
        .photo-box { min-height: 280px; border-radius: 12px; overflow: hidden; background: #fff; display: flex; align-items: center; justify-content: center; border: 1px solid #cbd5e1; }
        .photo-box img { width: 100%; height: 100%; object-fit: contain; object-position: center; background: #fff; }
        .section-block { margin-top: 16px; padding: 14px 16px; border: 1px solid #dbe2ea; border-radius: 12px; background: #fff; page-break-inside: avoid; }
        .section-block h3 { margin: 0 0 8px; font-size: 16px; }
        .section-block p { margin: 0; white-space: pre-wrap; line-height: 1.55; }
        @media print { body { padding: 18px; } }
      </style>
    </head>
    <body>
      <div class="print-header">
        <h1>Professional CV / プロフェッショナルCV</h1>
        <div>Generated from Dispatch App Supabase</div>
      </div>
      <div class="profile-hero">
        <div>
          <h2>${escapeHtml(candidate.name || "No name")}</h2>
          <div class="summary-grid">
            ${gridItems.map(function (item) {
              return `<strong>${escapeHtml(item[0])}</strong><span>${escapeHtml(item[1] || "-")}</span>`;
            }).join("")}
          </div>
        </div>
        <div class="photo-box">
          ${photoDataUrl ? `<img src="${photoDataUrl}" alt="Profile photo">` : `<span>No Photo / 写真なし</span>`}
        </div>
      </div>
      ${blockItems.map(function (item) {
        return `
          <div class="section-block">
            <h3>${escapeHtml(item[0])}</h3>
            <p>${escapeHtml(item[1] || "-")}</p>
          </div>
        `;
      }).join("")}
    </body>
    </html>
  `;
}

function openPrintDialogWindow(title, html) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Pop-up blocked / ポップアップがブロックされました");
    return;
  }
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(function () {
    printWindow.print();
  }, 350);
}

function shareAllResults() {
  if (!currentResults.length) {
    alert("No results to share / 結果がありません");
    return;
  }
  exportResultsPdf("All Results", currentResults, "all-results.pdf");
}

function exportSelectedResults() {
  const selectedIds = new Set(getSelectedResultIds());
  const selectedResults = currentResults.filter(function (candidate) {
    return selectedIds.has(String(candidate.id));
  });
  if (!selectedResults.length) {
    alert("Select at least one candidate / 候補者を1人以上選択してください");
    return;
  }
  exportResultsPdf("Selected Results", selectedResults, "selected-results.pdf");
}

async function openProfilePreview() {
  const selectedIds = new Set(getSelectedResultIds());
  const selectedResults = currentResults.filter(function (candidate) {
    return selectedIds.has(String(candidate.id));
  });
  if (selectedResults.length !== 1) {
    alert("Select exactly one candidate / 候補者を1人だけ選択してください");
    return;
  }
  previewCandidate = selectedResults[0];
  previewPhotoFile = null;
  const photoInput = getById("profilePhotoInput");
  if (photoInput) photoInput.value = "";
  renderProfilePreview();
  const modal = getById("profilePreviewModal");
  if (modal) modal.classList.add("open");
}

function renderProfilePreview() {
  if (!previewCandidate) return;
  const previewGrid = getById("previewGrid");
  const previewBlocks = getById("previewBlocks");
  const photoPreview = getById("photoPreview");
  if (!previewGrid || !previewBlocks || !photoPreview) return;

  const gridItems = [
    ["Name / 氏名", previewCandidate.name],
    ["Age / 年齢", previewCandidate.age],
    ["Height / 身長", previewCandidate.height],
    ["Weight / 重さ", previewCandidate.weight],
    ["Phone Number / 電話番号", previewCandidate.phoneNumber],
    ["Email Address / 電子メール", previewCandidate.emailAddress],
    ["Nationality / 国籍", previewCandidate.nationality],
    ["Visa Type / ビザの種類", previewCandidate.visaType],
    ["Prefecture / 都道府県", previewCandidate.prefecture],
    ["City / 市区町村", previewCandidate.city],
    ["Interview Date / 面接日", previewCandidate.interviewDate],
    ["Interviewer / 面接担当者", previewCandidate.interviewer],
    ["Lead Source / 応募経路", previewCandidate.leadSource],
    ["Handled By / 担当者", previewCandidate.handledBy],
    ["Process Status / 進捗状況", previewCandidate.processStatus],
    ["Evaluation / 評価", previewCandidate.evaluation],
    ["Last Update / 更新日", previewCandidate.lastUpdate]
  ];

  previewGrid.innerHTML = gridItems.map(function (item) {
    return `<strong>${escapeHtml(item[0])}</strong><span>${escapeHtml(item[1] || "-")}</span>`;
  }).join("");

  const blockItems = [
    ["Application Reason / 応募理由", previewCandidate.applicationReason],
    ["Preferences / 希望条件", previewCandidate.preferences],
    ["Preferred work time / 希望勤務時間", previewCandidate.preferredWorkTime],
    ["Licenses / 免許・資格", previewCandidate.licenses],
    ["Skills / スキル", previewCandidate.skills],
    ["Japanese conversational level / 日本語会話レベル", previewCandidate.japaneseConversationalLevel],
    ["Japanese reading level / 日本語の読解レベル", previewCandidate.japaneseReadingLevel],
    ["Japanese writing level / 日本語ライティングレベル", previewCandidate.japaneseWritingLevel],
    ["Hiragana level / ひらがなレベル", previewCandidate.hiraganaLevel],
    ["Katakana level / カタカナレベル", previewCandidate.katakanaLevel],
    ["Kanji level / 漢字レベル", previewCandidate.kanjiLevel],
    ["Work Conditions / 就労条件", previewCandidate.workConditions],
    ["Work History / 就業記録", formatWorkHistoryEntries(previewCandidate.workHistory)],
    ["Notes / 備考", previewCandidate.notes],
    ["Internal Notes / 社内メモ", previewCandidate.internalNotes]
  ];

  previewBlocks.innerHTML = blockItems.map(function (item) {
    return `
      <div class="preview-block">
        <div class="preview-section-title">${escapeHtml(item[0])}</div>
        <p>${escapeHtml(item[1] || "-")}</p>
      </div>
    `;
  }).join("");

  if (previewPhotoFile) {
    const photoUrl = URL.createObjectURL(previewPhotoFile);
    photoPreview.innerHTML = `<img src="${photoUrl}" alt="Preview photo" style="width:100%;height:100%;object-fit:contain;object-position:center;background:#fff;">`;
  } else {
    photoPreview.textContent = "No photo selected / 写真未選択";
  }
}

function closeProfilePreview() {
  const modal = getById("profilePreviewModal");
  if (modal) modal.classList.remove("open");
}

function triggerPreviewPhotoInput() {
  const input = getById("profilePhotoInput");
  if (input) input.click();
}

function promptProfilePhoto() {
  openProfilePreview();
}

function handleProfilePhotoSelected(event) {
  const file = event.target?.files?.[0];
  if (!file) return;
  previewPhotoFile = file;
  renderProfilePreview();
}

async function confirmProfileExport() {
  if (!previewCandidate) {
    alert("Open preview first / 先にプレビューを開いてください");
    return;
  }
  if (!previewPhotoFile) {
    alert("Choose a photo before exporting / 写真を選択してください");
    return;
  }
  const photoDataUrl = await readFileAsDataUrl(previewPhotoFile);
  await exportProfilePdf(previewCandidate, photoDataUrl);
  closeProfilePreview();
}

function goHome() {
  window.location.href = "menu.html";
}

function goToResults() {
  window.location.href = "results.html";
}

function goToSearch() {
  window.location.href = "search.html";
}

function closeApp() {
  window.close();
  setTimeout(function () {
    window.location.href = "index.html";
  }, 200);
}

function loadPrefecturesSearch() {
  const select = getById("pref");
  if (!select) return;
  fillSelectOptions(select, getPrefectureList(), "All");
}

if (window.location.pathname.includes("form.html")) {
  generateForm();
}

if (window.location.pathname.includes("search.html")) {
  loadPrefecturesSearch();
}

if (window.location.pathname.includes("results.html")) {
  renderResults();
}

if (window.location.pathname.includes("edit.html")) {
  generateEditForm();
  loadCandidate();
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations()
    .then(function (registrations) {
      return Promise.all(registrations.map(function (registration) {
        return registration.unregister();
      }));
    })
    .catch(function (error) {
      console.log("SW error:", error);
    });
}
