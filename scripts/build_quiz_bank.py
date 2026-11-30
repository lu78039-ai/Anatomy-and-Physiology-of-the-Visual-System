# -*- coding: utf-8 -*-
"""
驗光師《眼球解剖生理學與倫理法規》＆驗光生《眼球構造與倫理法規概要》
官方 PDF 題庫批次抽取、標準／更正答案對齊、雙層分類與 L1–L3 QA 稽核腳本。
"""
import json
import os
import re
import sys
import hashlib
import unicodedata
from datetime import datetime
import pymupdf

SOURCES = [
    {
        "role": "optometrist",
        "roleLabel": "驗光師",
        "subject": "眼球解剖生理學與倫理法規",
        "dir": r"C:\Users\lu780\Downloads\視光光學題庫\驗光師 眼球解剖生理學與倫理法規",
    },
    {
        "role": "technician",
        "roleLabel": "驗光生",
        "subject": "眼球構造與倫理法規概要",
        "dir": r"C:\Users\lu780\Downloads\視光光學題庫\驗光生 眼球構造與倫理法規概要",
    },
]

OUT_DIR = r"C:\Users\lu780\OneDrive\桌面\視光資料\眼球解剖生理學"
IMG_DIR = os.path.join(OUT_DIR, "quiz_images")
OUT_JS = os.path.join(OUT_DIR, "quiz_bank.js")
OUT_QA = os.path.join(OUT_DIR, "quiz_qa_report.json")

# 考選部舊版 PDF 私用字元區（PUA）對應表
PUA_MAP = {
    "\ue18c": " (A) ",
    "\ue18d": " (B) ",
    "\ue18e": " (C) ",
    "\ue18f": " (D) ",
    "\ue190": " (E) ",
    "\ue129": "（一）",
    "\ue12a": "（二）",
    "\ue12b": "（三）",
    "\ue12c": "（四）",
}

FW_TO_HW = str.maketrans({
    "Ａ": "A", "Ｂ": "B", "Ｃ": "C", "Ｄ": "D", "Ｅ": "E",
    "０": "0", "１": "1", "２": "2", "３": "3", "４": "4",
    "５": "5", "６": "6", "７": "7", "８": "8", "９": "9",
    "＃": "#", "　": " ",
})

LETTER_TO_IDX = {"A": 0, "B": 1, "C": 2, "D": 3}


def sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def normalize_cjk_compat(s: str) -> str:
    """僅正規化 CJK 相容表意文字（如 年→年、理→理、不→不、列→列），保留 ①②③ 與 ⅠⅡⅢ。"""
    return "".join(
        unicodedata.normalize("NFC", ch) if 0xF900 <= ord(ch) <= 0xFAFF else ch
        for ch in s
    )


def parse_answer_pdf(pdf_path: str, is_modified: bool):
    """使用座標配對法抽取考選部 S.pdf 與 M.pdf（100% 防文字順序錯亂）。"""
    doc = pymupdf.open(pdf_path)
    full_text = normalize_cjk_compat("\n".join(page.get_text("text") for page in doc).translate(FW_TO_HW))

    # 取得表頭年度與類科供 QA 核校
    m_year = re.search(r"(10\d|11\d)\s*年", full_text)
    header_year = m_year.group(1) if m_year else ""
    header_role = "驗光師" if "驗光師" in full_text else ("驗光生" if "驗光生" in full_text else "")

    answers = {}  # qno(int) -> raw token ('A'/'B'/'C'/'D'/'#')

    # 使用頁面內文字方塊之幾何中心 (cx, cy) 配對題號列與答案列
    for page in doc:
        words = page.get_text("words")  # (x0, y0, x1, y1, text, block, line, word)
        q_tokens = []
        a_tokens = []
        for x0, y0, x1, y1, txt, *_ in words:
            t = normalize_cjk_compat(txt.translate(FW_TO_HW)).strip()
            cx = (x0 + x1) * 0.5
            cy = (y0 + y1) * 0.5
            # 題號可能為 "第1題"、"第12題"、"題號01" 或 "01".."50"
            m_q1 = re.fullmatch(r"第(\d{1,3})題", t)
            m_q2 = re.fullmatch(r"0?(\d{1,2})", t)
            m_ans_pref = re.fullmatch(r"答案([A-D#]+)", t)
            if m_q1:
                qno = int(m_q1.group(1))
                if 1 <= qno <= 50:
                    q_tokens.append((qno, cx, cy))
            elif m_q2 and 180 < y0 < 660:
                qno = int(m_q2.group(1))
                if 1 <= qno <= 50:
                    q_tokens.append((qno, cx, cy))
            elif m_ans_pref and 180 < y0 < 720:
                # 115 S.pdf 首欄 "答案Ｃ" 黏合：字母位於詞塊右端，對齊第 01/21/41 題
                a_tokens.append((m_ans_pref.group(1), x1 - 6.0, cy))
            elif re.fullmatch(r"[A-D#]+", t) and 180 < y0 < 720:
                a_tokens.append((t, cx, cy))

        # 針對 S.pdf 首欄（題號 01/21/41）若 '答案C' 與 '01' 水平微偏，放寬 dx 至 28
        for qno, qx, qy in q_tokens:
            candidates = []
            for at, ax, ay in a_tokens:
                dx = abs(ax - qx)
                dy = ay - qy
                if dx < 28 and 6 < dy < 44:
                    candidates.append((dx + dy * 0.25, at))
            if candidates:
                candidates.sort(key=lambda x: x[0])
                answers[qno] = candidates[0][1]

    # 擷取備註列（處理 M.pdf 的 # 更正答案）
    note_text = ""
    m_note = re.search(r"備\s*註\s*[:：]([\s\S]*)$", full_text)
    if m_note:
        note_text = re.sub(r"\s+", " ", m_note.group(1)).strip()
        # 移除尾端固定提示文字（若有）
        note_text = re.sub(r"標準答案[:：].*$", "", note_text).strip()

    # 解析每一題的最終給分規則
    parsed_answers = {}
    corrections = {}
    for qno in range(1, 51):
        raw = answers.get(qno, "")
        entry = {
            "raw": raw,
            "acceptedAnswers": [],
            "allCredit": False,
            "correctionNote": "",
        }
        if raw in LETTER_TO_IDX:
            entry["acceptedAnswers"] = [LETTER_TO_IDX[raw]]
        elif raw and all(ch in LETTER_TO_IDX for ch in raw):
            entry["acceptedAnswers"] = sorted({LETTER_TO_IDX[ch] for ch in raw})
        elif raw == "#":
            # 從備註解析第 qno 題之更正規則
            seg_m = re.search(rf"第\s*{qno}\s*題([^，,。;；]+)", note_text)
            seg = seg_m.group(0).strip() if seg_m else note_text
            entry["correctionNote"] = seg
            if "一律給分" in seg or "均予給分" in seg or "皆給分" in seg:
                entry["allCredit"] = True
                entry["acceptedAnswers"] = [0, 1, 2, 3]
            else:
                letters = sorted({LETTER_TO_IDX[ch] for ch in re.findall(r"[A-D]", seg)})
                entry["acceptedAnswers"] = letters
            corrections[qno] = {
                "raw": raw,
                "note": seg,
                "allCredit": entry["allCredit"],
                "acceptedAnswers": entry["acceptedAnswers"],
            }
        parsed_answers[qno] = entry

    doc.close()
    return {
        "headerYear": header_year,
        "headerRole": header_role,
        "answers": parsed_answers,
        "noteText": note_text,
        "corrections": corrections,
        "isModified": is_modified,
    }


def clean_line_joins(s: str) -> str:
    """合併跨行斷句，保留英文單字間距，還原常見上標格式。"""
    s = s.replace("\r\n", "\n").replace("\r", "\n")
    # 處理常見單位上標斷行：mm\n2 -> mm²
    s = re.sub(r"(mm|cm|m)\s*\n\s*2\b", r"\1²", s)
    s = re.sub(r"(mm|cm|m)\s*\n\s*3\b", r"\1³", s)
    lines = [ln.strip() for ln in s.split("\n") if ln.strip()]
    if not lines:
        return ""
    out = lines[0]
    for nxt in lines[1:]:
        # 若前一行尾端與下一行開頭皆為 ASCII 英數，以半形空白連接；否則直接無縫接續
        if re.search(r"[A-Za-z0-9,;:]$", out) and re.match(r"^[A-Za-z0-9(]", nxt):
            out += " " + nxt
        else:
            out += nxt
    out = re.sub(r"[ \t]{2,}", " ", out).strip()
    return out


def extract_page_visual_lines(page) -> str:
    """依視覺座標 (y 分群, x 由左至右) 重建行文字，徹底修正 107/108 年考卷  選項符號排在選項文字之後的 PDF 順序錯亂。"""
    spans = []
    d = page.get_text("dict")
    for blk in d.get("blocks", []):
        if blk.get("type") != 0:
            continue
        for ln in blk.get("lines", []):
            for sp in ln.get("spans", []):
                txt = sp.get("text", "")
                if not txt.strip():
                    continue
                x0, y0, x1, y1 = sp["bbox"]
                cy = (y0 + y1) * 0.5
                spans.append((cy, x0, x1, txt))
    if not spans:
        return ""
    spans.sort(key=lambda s: (s[0], s[1]))

    # 將 y 中心差距在 6 pt 內之 span 歸入同一視覺列，再按 x0 由左到右排序
    rows = []
    cur_row = [spans[0]]
    cur_y = spans[0][0]
    for sp in spans[1:]:
        if abs(sp[0] - cur_y) <= 6.5:
            cur_row.append(sp)
            cur_y = sum(r[0] for r in cur_row) / len(cur_row)
        else:
            rows.append(cur_row)
            cur_row = [sp]
            cur_y = sp[0]
    rows.append(cur_row)

    out_lines = []
    for row in rows:
        row.sort(key=lambda s: s[1])
        line_str = ""
        prev_x1 = None
        for _, x0, x1, txt in row:
            if prev_x1 is not None and (x0 - prev_x1) > 4.0 and not line_str.endswith(" ") and not txt.startswith(" "):
                line_str += " "
            line_str += txt
            prev_x1 = x1
        out_lines.append(line_str)
    return "\n".join(out_lines)


def parse_question_pdf(pdf_path: str, exam_key: str):
    """解析考選部 Q.pdf（同時支援 106–114 PUA 舊排版與 115 新排版），並掃描嵌入圖片。"""
    doc = pymupdf.open(pdf_path)
    page_texts = []
    images_found = []

    for p_idx, page in enumerate(doc):
        imgs = page.get_images(full=True)
        for img_i, img in enumerate(imgs):
            xref = img[0]
            base = doc.extract_image(xref)
            w, h = base.get("width", 0), base.get("height", 0)
            # 忽略極小裝飾線條或印章雜訊
            if w >= 60 and h >= 60:
                os.makedirs(IMG_DIR, exist_ok=True)
                ext = base.get("ext", "png")
                fname = f"{exam_key}_p{p_idx + 1}_img{img_i + 1}.{ext}"
                fpath = os.path.join(IMG_DIR, fname)
                with open(fpath, "wb") as f:
                    f.write(base["image"])
                images_found.append({"page": p_idx + 1, "file": f"quiz_images/{fname}", "w": w, "h": h})

        txt = normalize_cjk_compat(extract_page_visual_lines(page))
        for k, v in PUA_MAP.items():
            txt = txt.replace(k, v)
        txt = txt.replace("\u00a0", " ")
        # 逐頁移除頁首「代號：...」「頁次：...」
        cleaned_lines = []
        for ln in txt.split("\n"):
            st = ln.strip()
            if re.fullmatch(r"代\s*號\s*[:：]\s*\d+", st):
                continue
            if re.fullmatch(r"頁\s*次\s*[:：]\s*\d+\s*[－\-]\s*\d+", st):
                continue
            cleaned_lines.append(ln)
        page_texts.append("\n".join(cleaned_lines))

    raw_full = "\n".join(page_texts)
    m_year = re.search(r"(10\d|11\d)\s*年", raw_full[:400])
    header_year = m_year.group(1) if m_year else ""
    header_role = "驗光師" if "驗光師" in raw_full[:600] else ("驗光生" if "驗光生" in raw_full[:600] else "")
    m_code = re.search(r"代\s*號\s*[:：]\s*(\d+)", normalize_cjk_compat(doc[0].get_text("text")))
    exam_code = m_code.group(1) if m_code else ""
    doc.close()

    # 定位題目區起點（在「※注意」或「本試題為單一選擇題」之後的第一個 "1." 或 "1 "）
    body = raw_full
    start_anchor = 0
    for kw in ["禁止使用電子計算器", "請選出一個正確或最適當答案", "不予計分"]:
        pos = body.find(kw)
        if pos != -1:
            start_anchor = max(start_anchor, pos + len(kw))
    body = body[start_anchor:]

    # 依序鎖定第 1 題至第 50 題的精準字元位置（嚴格遞增，避免誤切題幹內數字）
    positions = {}
    search_from = 0
    for qno in range(1, 51):
        # 允許 "1."、"1 ."、"1 " 開頭（位於行首，且後方接中文、引號、括號、數字或英文）
        pat = re.compile(rf"(?:^|\n)\s*{qno}(?:\s*\.|\s+)(?=[「『“\"(（\u4e00-\u9fffA-Za-z0-9])")
        m = pat.search(body, search_from)
        if m:
            # 紀錄題號文字實際起點（跳過前導換行）
            actual_start = m.start() + (1 if body[m.start()] == "\n" else 0)
            positions[qno] = (actual_start, m.end())
            search_from = m.end()

    questions = {}
    parse_issues = []

    for qno in range(1, 51):
        if qno not in positions:
            parse_issues.append(f"Q{qno}: 找不到題號起點")
            continue
        _, content_start = positions[qno]
        # 尋找下一個存在之題號作為終點
        content_end = len(body)
        for nxt in range(qno + 1, 51):
            if nxt in positions:
                content_end = positions[nxt][0]
                break
        chunk = body[content_start:content_end].strip()

        # 拆出題幹與 A/B/C/D 四個選項
        # 情況 1：舊版 PUA 轉成的 (A) (B) (C) (D)
        if " (A) " in f" {chunk} " and " (B) " in f" {chunk} " and " (C) " in f" {chunk} " and " (D) " in f" {chunk} ":
            m_opt = re.search(
                r"\(A\)\s*([\s\S]*?)\(B\)\s*([\s\S]*?)\(C\)\s*([\s\S]*?)\(D\)\s*([\s\S]*)$",
                chunk,
            )
            if m_opt:
                stem = clean_line_joins(chunk[: m_opt.start()])
                opts = [
                    "A. " + clean_line_joins(m_opt.group(1)),
                    "B. " + clean_line_joins(m_opt.group(2)),
                    "C. " + clean_line_joins(m_opt.group(3)),
                    "D. " + clean_line_joins(m_opt.group(4)),
                ]
            else:
                parse_issues.append(f"Q{qno}: (A)-(D) 選項切分失敗")
                continue
        else:
            # 情況 2：新版行首 A. / B. / C. / D.
            m_opt = re.search(
                r"(?:^|\n)\s*A\s*\.\s*([\s\S]*?)(?:\n\s*|\s+)B\s*\.\s*([\s\S]*?)(?:\n\s*|\s+)C\s*\.\s*([\s\S]*?)(?:\n\s*|\s+)D\s*\.\s*([\s\S]*)$",
                chunk,
            )
            if m_opt:
                stem = clean_line_joins(chunk[: m_opt.start()])
                opts = [
                    "A. " + clean_line_joins(m_opt.group(1)),
                    "B. " + clean_line_joins(m_opt.group(2)),
                    "C. " + clean_line_joins(m_opt.group(3)),
                    "D. " + clean_line_joins(m_opt.group(4)),
                ]
            else:
                parse_issues.append(f"Q{qno}: A.-D. 選項切分失敗")
                continue

        if not stem or any(len(o) <= 3 for o in opts):
            parse_issues.append(f"Q{qno}: 題幹或選項空白")

        questions[qno] = {
            "qno": qno,
            "question": stem,
            "options": opts,
        }

    return {
        "headerYear": header_year,
        "headerRole": header_role,
        "examCode": exam_code,
        "questions": questions,
        "images": images_found,
        "issues": parse_issues,
    }


# 雙層分類器：區分 倫理法規(law) / 臨床眼疾與藥理(clinical) / 眼球解剖生理(anatomy)，並對應 3D 系統 12 章
LAW_KEYWORDS = [
    "驗光人員法", "驗光所", "驗光師公會", "驗光生公會", "執業執照", "開業執照",
    "停業", "歇業", "繼續教育", "罰鍰", "醫療法", "醫療器材", "醫療廣告", "廣告",
    "業務範圍", "執行業務紀錄", "照會單", "醫囑單", "倫理", "自主原則", "行善原則",
    "不傷害原則", "公平原則", "公平正義", "競業禁止", "勞動基準法", "衛生福利部",
    "主管機關", "全國聯合會", "六歲", "十五歲", "假性近視", "轉介", "證書",
    "得充中華民國", "應驗光", "廢止", "懲戒", "低視力輔具", "低視力者", "身心障礙",
    "販賣隱形眼鏡", "保存三年", "保存七年", "備查", "隱私保護", "受雇", "雇主",
    "專任藥師", "藥事法", "驗光業務", "密醫", "擅自執行", "收費標準", "收據",
]

CLINICAL_KEYWORDS = [
    "治療", "藥物", "類固醇", "抗生素", "點眼", "手術", "白內障", "青光眼", "乾眼症",
    "乾燥性角結膜炎", "視網膜剝離", "視網膜分裂", "黃斑部病變", "弱視", "斜視",
    "老花眼", "近視手術", "雷射", "巨細胞病毒", "威爾森", "失養症", "過敏", "結膜炎",
    "葡萄膜炎", "針眼", "麥粒腫", "霰粒腫", "砂眼", "翼狀贅片", "圓錐角膜", "糖尿病視網膜",
    "高血壓視網膜", "pilocarpine", "atropine", "縮瞳劑", "散瞳劑", "利尿劑", "螢光染色",
    "淚管塞", "感染", "腫瘤", "外傷", "骨折", "麻痺", "Horner", "RAPD", "偏盲",
]

CHAPTER_RULES = [
    ("ch01", "emb_neuroectoderm", ["胚胎", "發育", "視泡", "視杯", "視溝", "視柄", "外胚層", "中胚層", "神經脊", "神經嵴", "間質", "胎齡", "新生兒", "出生前", "玻璃體動脈", "coloboma", "缺損"]),
    ("ch02", "orb_seven_bones", ["眼眶", "眼窩", "眶壁", "眶頂", "眶底", "內壁", "外壁", "額骨", "蝶骨", "篩骨", "淚骨", "顴骨", "上頷骨", "上頜骨", "腭骨", "顎骨", "總腱環", "Zinn", "眶上裂", "眶下裂", "視神經管", "爆裂性骨折", "篩竇", "上頷竇", "骨膜", "periorbita"]),
    ("ch03", "adx_lacrimal_gland", ["眼瞼", "眼皮", "淚腺", "淚液", "淚膜", "淚囊", "鼻淚管", "Hasner", "淚小管", "淚點", "瞼板", "麥氏腺", "Meibomian", "蔡氏腺", "Zeis", "Moll", "Riolan", "杯狀細胞", "結膜", "乾眼", "溢淚", "兔眼", "眼輪匝肌", "眉部", "皺眉肌", "眨眼", "眼瞼裂"]),
    ("ch04", "eom_recti", ["眼外肌", "直肌", "斜肌", "滑車", "眼球運動", "掃視", "追視", "saccad", "pursuit", "PPRF", "MLF", "Hering", "Sherrington", "共軛", "yoke", "內轉", "外展", "內旋", "外旋", "斜視", "複視", "Tillaux", "螺旋"]),
    ("ch05", "cor_stroma", ["角膜", "鞏膜", "Bowman", "鮑曼", "Descemet", "德氏膜", "德士密", "內皮細胞", "輪部", "limbus", "篩板", "篩狀板", "篩版", "lamina cribrosa", "角膜水腫", "角膜弧度", "角膜失養症", "Kayser", "表淺上鞏膜", "角膜排水"]),
    ("ch06", "uve_iris", ["葡萄膜", "虹膜", "瞳孔", "括約肌", "環狀肌", "放射肌", "擴張肌", "開大肌", "睫狀體", "睫狀肌", "脈絡膜", "Bruch", "布魯赫", "Stiles-Crawford", "景深", "球面像差", "繞射", "Haller", "Sattler", "choriocapillar"]),
    ("ch07", "ret_rpe_pr", ["視網膜", "感光細胞", "桿狀", "錐狀", "視桿", "視錐", "色素上皮", "RPE", "中央凹", "中心凹", "中心小凹", "fovea", "黃斑", "穆勒", "Müller", "神經節細胞", "雙極細胞", "無軸突", "無長突", "水平細胞", "ERG", "VEP", "cGMP", "視紫質", "視光素", "對比視力", "色覺", "夜盲", "維生素 A", "玉米黃質", "葉黃素", "盲點", "視神經盤", "視神經頭", "杯盤比"]),
    ("ch08", "len_accommodation", ["水晶體", "晶狀體", "晶核", "懸韌帶", "zonul", "調節", "老花", "白內障", "Hofstetter", "屈光", "折射", "近視", "遠視", "散光", "弱視", "前囊", "後囊", "赤道部", "載色體", "chromophore"]),
    ("ch09", "aq_pathway", ["房水", "前房", "後房", "小樑網", "小梁網", "Schlemm", "許萊姆", "眼壓", "眼內壓", "IOP", "Goldmann", "玻璃體", "鋸齒緣", "ora serrata", "對流", "青光眼", "pilocarpine", "飛蚊"]),
    ("ch10", "vas_arteries", ["眼動脈", "中央視網膜動脈", "中心網膜動脈", "中心視網膜", "睫狀動脈", "後睫狀", "睫狀後短", "睫狀後長", "前睫狀", "睫狀前", "睫狀視網膜", "渦靜脈", "渦狀靜脈", "上眼靜脈", "下眼靜脈", "海綿竇", "海綿靜脈竇", "內頸動脈", "頸動脈", "眶上動脈", "眶下動脈", "淚腺動脈", "血循環", "眼循環", "血液供應", "血管", "靜脈竇栓塞"]),
    ("ch11", "ner_motor_sensory", ["腦神經", "動眼神經", "滑車神經", "三叉神經", "外展神經", "外旋神經", "顏面神經", "面神經", "神經支配", "副交感", "交感神經", "自律神經", "自主神經", "睫狀神經節", "翼腭神經節", "頸上神經節", "短睫狀神經", "長睫狀神經", "Edinger-Westphal", "EW 核", "光反射", "對光反射", "瞳孔反射", "Horner", "RAPD", "額神經", "鼻睫神經", "淚腺神經", "顴顳神經"]),
    ("ch12", "vp_chiasm_tract", ["視覺路徑", "視覺傳導", "視交叉", "視束", "視徑", "外側膝狀", "LGN", "視放射", "視輻射", "Meyer", "枕葉", "視覺皮質", "距狀溝", "V1", "偏盲", "象限盲", "視野", "黃斑保留", "黃斑豁免", "大腦後動脈", "大腦中動脈"]),
]


def classify_question(stem: str, options: list):
    text = stem + " " + " ".join(options)
    low = text.lower()

    # 1. 法規與倫理優先判定
    law_hits = sum(1 for kw in LAW_KEYWORDS if kw.lower() in low)
    if law_hits >= 1 and not any(k in text for k in ["視網膜", "角膜", "眼動脈", "睫狀", "虹膜", "瞳孔", "眼外肌", "視交叉", "眼眶骨", "眼窩"]):
        return "law", None, None
    if law_hits >= 2:
        return "law", None, None

    # 2. 對應 12 章評分
    best_ch, best_st, best_score = "ch05", "cor_stroma", 0
    for ch_id, st_id, kws in CHAPTER_RULES:
        sc = sum(1 for kw in kws if kw.lower() in low)
        if sc > best_score:
            best_ch, best_st, best_score = ch_id, st_id, sc

    # 3. 判斷是否偏向臨床眼疾／藥理
    clin_hits = sum(1 for kw in CLINICAL_KEYWORDS if kw.lower() in low)
    if clin_hits >= 2 or (clin_hits >= 1 and best_score <= 1):
        domain = "clinical"
    else:
        domain = "anatomy"

    return domain, best_ch, best_st


def main():
    all_questions = []
    exams_meta = []
    qa_report = {
        "generatedAt": datetime.now().isoformat(timespec="seconds"),
        "duplicateFileWarnings": [],
        "headerMismatchWarnings": [],
        "parseIssues": [],
        "correctionItems": [],
        "embeddedImages": [],
        "exams": [],
        "stats": {},
    }

    seen_hashes = {}

    for src in SOURCES:
        folder = src["dir"]
        files = sorted(os.listdir(folder))
        q_files = [f for f in files if re.search(r"\sQ\.pdf$", f, re.IGNORECASE)]

        for qf in q_files:
            prefix = re.sub(r"\sQ\.pdf$", "", qf, flags=re.IGNORECASE).strip()
            q_path = os.path.join(folder, qf)

            # 找對應 M.pdf（優先，修正後正確答案）或 S.pdf
            m_cand = os.path.join(folder, f"{prefix} M.pdf")
            s_cand = os.path.join(folder, f"{prefix} S.pdf")
            if os.path.exists(m_cand):
                ans_path, is_mod = m_cand, True
            elif os.path.exists(s_cand):
                ans_path, is_mod = s_cand, False
            else:
                qa_report["parseIssues"].append(f"{src['roleLabel']} {prefix}: 缺少答案檔 S/M.pdf")
                continue

            # 檢查重複檔案（SHA-256）
            qh = sha256_file(q_path)
            if qh in seen_hashes:
                qa_report["duplicateFileWarnings"].append(
                    f"重複 Q.pdf：{src['roleLabel']} {prefix} 與 {seen_hashes[qh]} 檔案內容完全一致！"
                )
            else:
                seen_hashes[qh] = f"{src['roleLabel']} {prefix}"

            exam_key = f"{src['role']}_{prefix.replace('-', '_')}"
            q_res = parse_question_pdf(q_path, exam_key)
            a_res = parse_answer_pdf(ans_path, is_mod)

            # 表頭年度與類科核校：若 Q.pdf 或答案檔內文年度／類科與資料夾設定不符，立即隔離不匯入以防錯配答案！
            file_year = prefix.split("-")[0]
            quarantined = False
            if q_res["headerYear"] and q_res["headerYear"] != file_year:
                qa_report["headerMismatchWarnings"].append(
                    f"已隔離：{src['roleLabel']} {prefix} Q.pdf 表頭年度為 {q_res['headerYear']}（與檔名 {file_year} 不符，避免錯配 {file_year} 年答案檔）"
                )
                quarantined = True
            if q_res["headerRole"] and q_res["headerRole"] != src["roleLabel"]:
                qa_report["headerMismatchWarnings"].append(
                    f"已隔離：{src['roleLabel']} {prefix} Q.pdf 表頭類科為「{q_res['headerRole']}」（與資料夾「{src['roleLabel']}」不符，避免錯配答案檔）"
                )
                quarantined = True
            if a_res["headerYear"] and a_res["headerYear"] != file_year:
                qa_report["headerMismatchWarnings"].append(
                    f"已隔離：{src['roleLabel']} {prefix} {'M' if is_mod else 'S'}.pdf 表頭年度為 {a_res['headerYear']}（與檔名 {file_year} 不符）"
                )
                quarantined = True
            if a_res["headerRole"] and a_res["headerRole"] != src["roleLabel"]:
                qa_report["headerMismatchWarnings"].append(
                    f"已隔離：{src['roleLabel']} {prefix} {'M' if is_mod else 'S'}.pdf 表頭類科為「{a_res['headerRole']}」（與資料夾「{src['roleLabel']}」不符）"
                )
                quarantined = True
            if quarantined:
                continue

            if q_res["issues"]:
                for iss in q_res["issues"]:
                    qa_report["parseIssues"].append(f"{src['roleLabel']} {prefix}: {iss}")

            if q_res["images"]:
                qa_report["embeddedImages"].append({
                    "exam": f"{src['roleLabel']} {prefix}",
                    "images": q_res["images"],
                })

            if a_res["corrections"]:
                qa_report["correctionItems"].append({
                    "exam": f"{src['roleLabel']} {prefix}",
                    "noteText": a_res["noteText"],
                    "corrections": a_res["corrections"],
                })

            exam_ok_count = 0
            missing_ans = []
            for qno in range(1, 51):
                q_obj = q_res["questions"].get(qno)
                a_obj = a_res["answers"].get(qno)
                if not q_obj:
                    continue
                if not a_obj or (not a_obj["acceptedAnswers"] and not a_obj["allCredit"]):
                    missing_ans.append(qno)
                    continue
                exam_ok_count += 1
                domain, ch_id, st_id = classify_question(q_obj["question"], q_obj["options"])
                qid = f"{src['role'][:3]}_{prefix.replace('-', '_')}_{qno:02d}"
                all_questions.append({
                    "id": qid,
                    "role": src["role"],
                    "roleLabel": src["roleLabel"],
                    "year": file_year,
                    "session": prefix,
                    "qno": qno,
                    "code": f"{prefix} {src['roleLabel']}-{qno}",
                    "domain": domain,
                    "chapterId": ch_id,
                    "structureId": st_id,
                    "question": q_obj["question"],
                    "options": q_obj["options"],
                    "acceptedAnswers": a_obj["acceptedAnswers"],
                    "allCredit": a_obj["allCredit"],
                    "correctionNote": a_obj["correctionNote"],
                    "ansSource": "M" if is_mod else "S",
                })

            if missing_ans:
                qa_report["parseIssues"].append(f"{src['roleLabel']} {prefix}: 缺少答案題號 {missing_ans}")

            exams_meta.append({
                "key": exam_key,
                "role": src["role"],
                "roleLabel": src["roleLabel"],
                "year": file_year,
                "session": prefix,
                "subject": src["subject"],
                "ansType": "M" if is_mod else "S",
                "count": exam_ok_count,
                "hasImages": len(q_res["images"]) > 0,
                "headerYear": q_res["headerYear"],
            })
            qa_report["exams"].append(exams_meta[-1])

    # 依年度降冪（115 -> 106）、類科（驗光師優先）、題號升冪排序
    all_questions.sort(key=lambda x: (-int(x["year"]), x["role"] != "optometrist", x["session"], x["qno"]))

    # 統計彙總
    by_role = {}
    by_domain = {}
    by_chapter = {}
    for q in all_questions:
        by_role[q["roleLabel"]] = by_role.get(q["roleLabel"], 0) + 1
        by_domain[q["domain"]] = by_domain.get(q["domain"], 0) + 1
        if q["chapterId"]:
            by_chapter[q["chapterId"]] = by_chapter.get(q["chapterId"], 0) + 1

    qa_report["stats"] = {
        "totalExams": len(exams_meta),
        "totalQuestions": len(all_questions),
        "byRole": by_role,
        "byDomain": by_domain,
        "byChapter": dict(sorted(by_chapter.items())),
        "totalParseIssues": len(qa_report["parseIssues"]),
        "totalDuplicateFiles": len(qa_report["duplicateFileWarnings"]),
        "totalHeaderMismatches": len(qa_report["headerMismatchWarnings"]),
        "totalModifiedExams": len(qa_report["correctionItems"]),
        "totalImageExams": len(qa_report["embeddedImages"]),
    }

    payload = {
        "generatedAt": qa_report["generatedAt"],
        "stats": qa_report["stats"],
        "exams": exams_meta,
        "questions": all_questions,
    }

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// 自動產生之驗光師＆驗光生歷屆國考官方題庫（含 S 標準答案與 M 更正答案）\n")
        f.write("// 重新產生請執行：python scripts/build_quiz_bank.py\n")
        f.write("window.OPTOMETRY_QUIZ_BANK = ")
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    with open(OUT_QA, "w", encoding="utf-8") as f:
        json.dump(qa_report, f, ensure_ascii=False, indent=2)

    print(json.dumps(qa_report["stats"], ensure_ascii=False, indent=2))
    if qa_report["duplicateFileWarnings"]:
        print("\n[DUPLICATE WARNINGS]")
        for w in qa_report["duplicateFileWarnings"]:
            print(" -", w)
    if qa_report["headerMismatchWarnings"]:
        print("\n[HEADER MISMATCHES]")
        for w in qa_report["headerMismatchWarnings"]:
            print(" -", w)
    if qa_report["parseIssues"]:
        print("\n[PARSE ISSUES]")
        for w in qa_report["parseIssues"]:
            print(" -", w)
    if qa_report["embeddedImages"]:
        print("\n[EMBEDDED IMAGES]")
        print(json.dumps(qa_report["embeddedImages"], ensure_ascii=False, indent=2))
    print("\n[M.PDF CORRECTIONS]")
    print(json.dumps(qa_report["correctionItems"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
