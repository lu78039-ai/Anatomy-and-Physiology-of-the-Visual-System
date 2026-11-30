// 精編國考題詳解與 3D 動畫對照指引（外掛模組，與自動抽取之 quiz_bank.js 完全解耦）
// 批次 1 涵蓋：115 年驗光師全卷 50 題、115 年驗光生眼球構造前 25 題，以及 107 至 112 年影音精選高頻題。
window.OPTOMETRY_QUIZ_EXPLANATIONS = {
  // ===== 115 年驗光師（全卷 50 題） =====
  opt_115_01: {
    chapterId: 'ch01', structureId: 'emb_neural_crest',
    explain: '小梁網與前房角結構源於神經嵴與中胚層衍生之眼周間質組織（①②③）；表層外胚層（④）則分化為水晶體與角膜上皮，不形成小梁網。故選 C。',
    animGuide: '拖曳胎齡滑桿至第 7 週後，觀察淡綠色「神經脊與間葉組織」包覆視杯前緣分化出角膜實質、內皮與小梁網結構。',
    action: { ch01Week: 8.0, ch01Coloboma: false }
  },
  opt_115_02: {
    chapterId: 'ch01', structureId: 'emb_surface_ectoderm',
    explain: '胚胎上下眼瞼於第 8 至 9 週融合，並於胎齡約第 20 至 24 週（第 5 至 6 個月）重新分開，而非第 36 週；瞳孔對光反射則約於第 29 至 31 週後逐步出現。故選 C。',
    animGuide: '檢視 Scene 1 表層外胚層發育時序，並可切換至第參章觀察鼻淚管下端 Hasner 氏瓣膜開口位置。',
    action: { ch01Week: 7.0, ch01Coloboma: false }
  },
  opt_115_03: {
    chapterId: 'ch01', structureId: 'emb_neuroectoderm',
    explain: 'Bruch 氏膜係於視杯形成、視網膜色素上皮（RPE）與脈絡膜微血管層分化建立基底膜與膠原／彈性纖維層時才逐步發育成熟，並非在早期視泡階段即發育完成。故選 A。',
    animGuide: '拉動胎齡時間軸由第 3.5 週（視泡）至第 6 週（雙層視杯），對照外層 RPE 與脈絡膜間葉交界處之分化順序。',
    action: { ch01Week: 5.5, ch01Coloboma: false }
  },
  opt_115_04: {
    chapterId: 'ch02', structureId: 'orb_seven_bones',
    explain: '眼眶內壁（Medial wall）由前向後依序由上頷骨額突、淚骨、篩骨眶紙板（Ethmoid）與蝶骨體組成，不包含腭骨（腭骨僅參與下壁後內側一小三角）。故選 A。',
    animGuide: '旋轉觀察 Scene 2 眼眶內壁由前向後之四塊分色骨骼（上頷骨額突 → 淚骨 → 粉紅色篩骨眶紙板 → 蝶骨體），驗證腭骨位於下壁而非內壁。',
    action: { ch02Highlight: 'medial' }
  },
  opt_115_05: {
    chapterId: 'ch03', structureId: 'adx_eyelid',
    explain: 'Moll 氏腺為改良頂漿分泌汗腺，分布於眼瞼緣且以下眼瞼較多（B 正確）；Zeis 氏腺為睫毛毛囊旁之皮脂腺（非汗腺）；外分泌汗腺分布於上下眼瞼皮膚（非僅下眼瞼）；Meibomian 氏腺位於瞼板內不附著於睫毛毛囊。故選 B。',
    animGuide: '畫面已聚焦上下眼瞼腺體特寫：金黃垂直腺管為「麥氏腺（瞼板內，不附著睫毛）」、橘紅球囊為毛囊旁「蔡氏腺（皮脂腺）」、翠綠彎管為「Moll 氏腺（下眼瞼 9 條明顯多於上眼瞼 5 條）」、紫羅蘭捲球為「外分泌汗腺（上下眼瞼皆有）」；單擊任一腺體即可辨識名稱。',
    action: { ch03Mode: 'basal' },
    camera: { pos: [-30, 1.5, 9], target: [-12.5, 0, 0] }
  },
  opt_115_06: {
    chapterId: 'ch02', structureId: 'orb_seven_bones',
    explain: '構成眼眶之 7 塊骨骼中，位於顱面上方之額骨（Frontal bone）骨質緻密厚實，為最堅硬之保護結構；淚骨與篩骨眶紙板則極薄易骨折。故選 B。',
    animGuide: '點擊 Scene 2 上壁暖黃色「額骨眶板」與前上厚實「額骨上眶緣」，對照內壁薄如蛋殼之篩骨眶紙板。',
    action: { ch02Highlight: 'all' }
  },
  opt_115_07: {
    chapterId: 'ch03', structureId: 'adx_eyelid',
    explain: '③ 與 ④ 定義顛倒：閉眼時眼瞼無法完全覆蓋角膜稱為「兔眼（Lagophthalmos）」；睜眼平視時下眼瞼下方鞏膜外露稱為「鞏膜外露（Scleral show）」。故選 D。',
    animGuide: '檢視 Scene 3 上下眼瞼閉合覆蓋角膜之幾何關係，並可開啟瞬目淚泵動畫觀察眨眼潤滑機制。',
    action: { ch03Mode: 'pump' }
  },
  opt_115_08: {
    chapterId: 'ch05', structureId: 'cor_stroma',
    explain: '眼表赤道前血管系統由淺至深分為三層：結膜血管、表淺上鞏膜血管叢、深層上鞏膜血管叢（深層血管叢），不含「中層上鞏膜叢狀血管」。故選 C。',
    animGuide: '檢視 Scene 4 角膜與輪部組織層次，對照前段表層血管灌流與無血管角膜邊界。',
    action: { ch05Edema: 0 }
  },
  opt_115_09: {
    chapterId: 'ch05', structureId: 'cor_descemet_endo',
    explain: '年輕成人角膜內皮細胞密度約 3,000 至 3,500 cells/mm²（① 錯），且人類內皮細胞幾乎無法有絲分裂再生，缺損僅靠鄰近細胞擴大移行填補（② 錯）；每年減少約 0.3% 至 0.6%，低於 500 cells/mm² 即失代償水腫（③④ 正確）。故選 C。',
    animGuide: '觀察 Scene 4 底部六角形內皮層之藍色 Na+/K+-ATPase 主動脫水幫浦微粒，拉高水腫滑桿可見幫浦減速轉黃與基質混濁膨脹。',
    action: { ch05Edema: 65 }
  },
  opt_115_10: {
    chapterId: 'ch03', structureId: 'adx_lacrimal_gland',
    explain: '結膜杯狀細胞（Goblet cells）負責分泌淚膜最內層之黏液（Mucin）使疏水性角膜表面親水化；杯狀細胞最密集於鼻側半月皺襞與穹窿結膜，而非輪部。故選 A。',
    animGuide: '觀察 Scene 3 淚液循環動畫與眼表結膜覆蓋區域，理解黏液層穩定淚膜之角色。',
    action: { ch03Mode: 'basal' }
  },
  opt_115_11: {
    chapterId: 'ch08', structureId: 'len_accommodation',
    explain: '隨年齡增長水晶體載色體（Chromophores）累積，會吸收較短波長可見光（藍紫光）使晶核呈黃棕色（①③ 正確），並非反射短波光或黑色素沉積（②④ 錯）。故選 B。',
    animGuide: '調高第捌章年齡滑桿至 65 歲，觀察水晶體核硬化與 Hofstetter 調節幅度下降。',
    action: { ch08Age: 65, ch08Demand: 3.0 }
  },
  opt_115_12: {
    chapterId: 'ch09', structureId: 'aq_pathway',
    explain: '前房房水對流受溫差驅動：靠近外界空氣之角膜溫度較低，房水沿角膜內面往下沉降；靠近富含血管之虹膜溫度較高，房水沿虹膜前面往上升起。故選 A。',
    animGuide: '觀察 Scene 3 前房內 54 顆房水微粒自睫狀突經瞳孔進入前房並循環至前房角小梁網之動態軌跡。',
    action: { ch09C: 0.25, ch09Fu: 0.4 }
  },
  opt_115_13: {
    chapterId: 'ch08', structureId: 'len_accommodation',
    explain: '水晶體囊屬於透明彈性基底膜，其主要結構蛋白為第四型膠原蛋白（Type IV collagen），為全身最厚之基底膜之一。故選 D。',
    animGuide: '檢視 Scene 3 剖面之透明雙凸水晶體囊袋與赤道部雙層懸韌帶牽引關係。',
    action: { ch08Age: 25, ch08Demand: 4.0 }
  },
  opt_115_14: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '桿狀細胞負責昏暗視力（① 正確）；視網膜主要支持膠質細胞為穆勒細胞（Müller cells），具結構支撐與代謝滋養功能（③ 正確，② 錯）；RPE 除血視網膜障壁外尚負責吞噬外節膜盤與維生素 A 循環（④ 錯）。故選 B。',
    animGuide: '觀察 Scene 4 視網膜 10 層顯微方塊，直接點選藍色視桿細胞、紅／綠視錐細胞與底部 RPE 層。',
    action: { ch07LightState: 'dark' }
  },
  opt_115_15: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '視網膜分為最外層之「視網膜色素上皮層（RPE）」與內側 9 層之「感覺神經視網膜（Neurosensory retina）」，故 RPE 不屬於感覺視網膜層。故選 B。',
    animGuide: '展開 Scene 4 視網膜 10 層滑桿，清楚辨識第 1 層 RPE 與第 2 至 10 層感覺視網膜之間的潛在剝離界面。',
    action: { ch07LightState: 'light' }
  },
  opt_115_16: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '視網膜色素上皮（RPE）細胞間以「緊密連結（Tight junctions / Zonula occludens）」構成外血視網膜障壁，阻擋脈絡膜大分子自由滲漏入神經視網膜。故選 C。',
    animGuide: '點選 Scene 4 視網膜第 1 層「視網膜色素上皮 RPE（外血視網膜障壁）」與下方脈絡膜微血管層。',
    action: { ch07LightState: 'light' }
  },
  opt_115_17: {
    chapterId: 'ch12', structureId: 'vp_radiation_v1',
    explain: '視放射與枕葉視覺皮質由大腦中動脈（MCA）與大腦後動脈（PCA）共同灌流（A 正確）；黃斑豁免同側偏盲見於大腦後動脈（非中動脈）阻塞；眼內視神經主要由後睫狀動脈供應。故選 A。',
    animGuide: '切換至第拾貳章「右側枕葉 V1 病灶」，對照視覺路徑訊號停於枕葉距狀溝與左下角黃斑豁免視野圖。',
    action: { ch12Lesion: 'v1_r' }
  },
  opt_115_18: {
    chapterId: 'ch12', structureId: 'vp_chiasm_tract',
    explain: '完整視覺傳導順序依序為：視網膜神經節細胞 → 視神經 → 視交叉 → 視束（視徑）→ 外側膝狀體（LGN）→ 視放射 → 枕葉初級視覺皮質（V1）。故選 A。',
    animGuide: '觀察 Scene 2 視覺路徑訊號光點由雙眼沿視神經、視交叉、視束、LGN 與視放射連續傳遞至枕葉 V1。',
    action: { ch12Lesion: 'none' }
  },
  opt_115_19: {
    chapterId: 'ch07', structureId: 'ret_inner_layers',
    explain: '生理盲點對應的是「整個視神經盤（Optic disc）」缺乏感光細胞之區域，其面積取決於視盤總大小，而非僅凹陷之視杯（Cup）；故杯盤比變大不會直接放大正常生理盲點。故選 A。',
    animGuide: '可對照第玖章 Scene 3 視神經盤杯狀凹陷（Cupping）與第柒章視網膜神經纖維層匯聚結構。',
    action: { ch07LightState: 'light' }
  },
  opt_115_20: {
    chapterId: 'ch05', structureId: 'cor_stroma',
    explain: '考選部更正答案為 B 或 C 均給分：鞏膜含水量約 68%，低於角膜（約 78%），不透明主因為膠原纖維直徑不一且交錯排列（B 錯）；鞏膜篩板血供主要源自睫狀後短動脈形成之 Zinn-Haller 環而非中央視網膜動脈（C 錯）。故答 B 或 C 均給分。',
    animGuide: '對照 Scene 4 角膜規則層板膠原實質與第拾章睫狀後短動脈灌流視神經篩板區之血管路徑。',
    action: { ch05Edema: 0 }
  },
  opt_115_21: {
    chapterId: 'ch04', structureId: 'eom_laws',
    explain: '水平眼球運動由「同側」橋腦中央旁網狀結構（PPRF）驅動：向左看由左側 PPRF 控制，向右看（無論向右掃視或向右追視）應由「右側」PPRF 掌控，而非左側 PPRF。故選 D。',
    animGuide: '拖曳第肆章水平凝視滑桿向左（-30°）與向右（+30°），觀察外直肌與內直肌依共軛與交互抑制定律協同轉動。',
    action: { ch04Yaw: 25, ch04Pitch: 0, ch04Palsy: 'none' }
  },
  opt_115_22: {
    chapterId: 'ch04', structureId: 'eom_laws',
    explain: '單眼內主動肌收縮配對拮抗肌放鬆（如右眼上直肌收縮、右眼下直肌放鬆）屬於「Sherrington 氏交互神經支配定律」；Hering 氏定律則規範「雙眼共軛肌」同等且同時之神經支配。故選 B。',
    animGuide: '調整第肆章垂直凝視滑桿觀察單眼上直肌與下直肌拮抗變化（Sherrington 定律），並點選六條眼外肌確認各肌名稱。',
    action: { ch04Yaw: 0, ch04Pitch: 22, ch04Palsy: 'none' }
  },
  opt_115_23: {
    chapterId: 'ch10', structureId: 'vas_arteries', videoTag: true,
    explain: '眼動脈為內頸動脈出海綿竇後第一主要分支，緊貼視神經下外側伴隨穿過「視神經管（Optic canal）」進入眼眶，並非經由眶上裂（眶上裂通過 CN III、IV、V1、VI 與上眼靜脈）。渦靜脈壺腹確實位於赤道部附近（距鋸齒緣約 8 至 9 mm）。故選 C。',
    animGuide: '觀察紅色眼動脈血流穿過藍色圓環「視神經管」入眶（而非旁邊綠色圓環「眶上裂」）；眼球赤道後方藍色渦靜脈壺腹距離鋸齒緣約 8 至 9 mm。',
    action: { ch10VesselFilter: 'oa', ch10FlowMode: 'normal' },
    boneOpacity: 0.36,
    camera: { pos: [28, 22, 34], target: [11, 0, 2] }
  },
  opt_115_24: {
    chapterId: 'ch10', structureId: 'vas_arteries',
    explain: '脈絡膜血管由外向內（由鞏膜向視網膜）為「外粗內細」：最靠近鞏膜的外層是大口徑血管層（Haller 層），中層為 Sattler 層，最內層緊鄰 Bruch 氏膜與視網膜者方為脈絡膜微血管層（Choriocapillaris）。故選 B。',
    animGuide: '聚焦睫狀動脈群（SPCA、LPCA、ACA）灌流葡萄膜血流，對照外層 Haller 大血管至內層微血管網之供血方向。',
    action: { ch10VesselFilter: 'ciliary', ch10FlowMode: 'normal' },
    camera: { pos: [36, 14, 30], target: [14, 0, 11] }
  },
  opt_115_25: {
    chapterId: 'ch11', structureId: 'ner_autonomic_plr', videoTag: true,
    explain: '單眼照光引發雙眼同步縮瞳（直接＋間接反射），其雙側分流發生在「中腦頂蓋前核 → 雙側 Edinger-Westphal 副交感核」；分流後的傳出端（CN III → 睫狀神經節 → 短睫狀神經）左右各自支配同側瞳孔，並非單眼訊息直接傳至雙側睫狀神經。故選 B。',
    animGuide: '觀察僅照射右眼 OD 光束卻引發左右雙眼瞳孔同步縮小：雙側分流發生在後方「中腦」雙側神經核，而前方睫狀神經節與短睫狀神經各管同側傳出。',
    action: { ch11NerveFilter: 'all', ch11PlrMode: 'od' },
    camera: { pos: [0, 24, 52], target: [0, 0, 4] }
  },
  opt_115_26: {
    chapterId: 'ch11', structureId: 'ner_autonomic_plr',
    explain: '淚腺交感神經源自頸上神經節（SCG），其節後纖維經頸內動脈叢與深岩神經通過「翼腭神經節（不換元）」投射至淚腺（B 正確）；副交感分泌纖維同樣於翼腭神經節（非睫狀神經節）換元。故選 B。',
    animGuide: '聚焦紅色「頸上交感神經節（SCG）」交感傳出脈衝，並對照黃色「睫狀神經節」專司眼球內瞳孔與睫狀肌之分工。',
    action: { ch11NerveFilter: 'SYMP', ch11PlrMode: 'none' },
    camera: { pos: [34, 6, 32], target: [12, -3, 2] }
  },
  opt_115_27: {
    chapterId: 'ch06', structureId: 'uve_iris',
    explain: '強光照射時經副交感神經（CN III → 睫狀神經節 → 短睫狀神經）刺激虹膜環狀肌（瞳孔括約肌）收縮使瞳孔縮小；暗光時由交感神經刺激虹膜放射肌（瞳孔開大肌）收縮使瞳孔放大。故選 A。',
    animGuide: '拖曳第陸章環境照度滑桿由 0%（暗視散瞳）至 100%（強光縮瞳），即時觀察 3D 虹膜括約肌與瞳孔口徑變化。',
    action: { ch06Light: 92 }
  },
  opt_115_28: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '最高空間頻率（最高視力解析度）位於視錐細胞最密集且一對一傳導之視網膜中央凹（Fovea），而非視桿細胞密度最高處（距中心約 15° 至 20° 周邊，具高度匯聚性、空間解析度低）。故選 A。',
    animGuide: '觀察 Scene 4 視網膜光感受器層，點選視錐細胞（明視與高空間頻率解析）與視桿細胞（暗視高感度）對照差異。',
    action: { ch07LightState: 'light' }
  },
  opt_115_29: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '視桿系統時間解析度較慢，僅能跟隨約 20 Hz 以下閃爍；30 Hz 閃爍視網膜電圖（Flicker ERG）可消除視桿反應，專門隔離評估「視錐細胞系統」功能。故選 C。',
    animGuide: '於 Scene 4 視網膜切換「照光」狀態，觀察明視系統高頻訊號由感光細胞層向上傳至神經節細胞層。',
    action: { ch07LightState: 'light' }
  },
  opt_115_30: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '光轉換級聯反應依序為：② 視光素（Photopsin）吸收光子異構化並活化 G 蛋白（轉導素）→ ① 活化磷酸二酯酶（PDE）水解 cGMP → ③ 細胞膜 cGMP 依賴型鈉離子通道關閉（過極化）→ ④ 突觸區麩胺酸遞質釋放減少。故選 A。',
    animGuide: '於 Scene 4 切換「暗處（去極化暗電流）」與「照光（過極化反應）」，對照電訊號微粒顏色與傳導速率變化。',
    action: { ch07LightState: 'light' }
  },
  opt_115_31: {
    chapterId: 'ch11', structureId: 'ner_motor_sensory',
    explain: '三叉神經為最大對腦神經（①），分為眼支 V1、上頷支 V2、下頷支 V3（②），其中 V3 含咀嚼肌運動纖維（④）；唯上頷支 V2 係經「圓孔（Foramen rotundum）」與眶下裂，非眶上裂（③ 錯）。故選 C。',
    animGuide: '於第拾壹章比較粉紅 CN V1（經眶上裂）與桃紅 CN V2（經眼眶下壁眶下管）之不同解剖通道與逆向感覺衝動。',
    action: { ch11NerveFilter: 'CN5_2', ch11PlrMode: 'none' },
    camera: { pos: [36, -2, 34], target: [12, -3, 6] }
  },
  opt_115_32: {
    chapterId: 'ch04', structureId: 'eom_laws',
    explain: '動眼神經（CN III）上枝僅支配「提上眼瞼肌與上直肌」；「內直肌」、下直肌與下斜肌（及副交感支）皆屬於動眼神經「下枝」支配。故選 A。',
    animGuide: '切換至第肆章「CN III 麻痺」，觀察除上斜肌與外直肌外之多條眼外肌張力喪失與眼球外下偏斜。',
    action: { ch04Yaw: 0, ch04Pitch: 0, ch04Palsy: 'cn3' }
  },
  opt_115_33: {
    chapterId: 'ch11', structureId: 'ner_motor_sensory',
    explain: '閉眼動作由顏面神經（CN VII）支配之眼輪匝肌執行，故「眼睛閉不起來（兔眼）」為 CN VII 麻痺表現；CN III 麻痺表現為眼瞼下垂（睜不開）、瞳孔擴大與無法向上／向下／向內看。故選 C。',
    animGuide: '點選紫色「CN VII 顏面神經（支配眼輪匝肌閉眼）」與黃色「CN III 動眼神經（睜眼與縮瞳）」對照兩者功能分工。',
    action: { ch11NerveFilter: 'CN7', ch11PlrMode: 'none' }
  },
  opt_115_34: {
    chapterId: 'ch06', structureId: 'uve_iris',
    explain: '瞳孔直徑小於 2 mm 時繞射效應顯著增加反而降低視網膜成像解像度（B 正確）；瞳孔越小景深越長（A 錯）、球面像差越小（C 錯）；Stiles-Crawford 效應指中心入瞳光線視覺效率高於邊緣光線（D 錯）。故選 B。',
    animGuide: '將第陸章照度滑桿拉至 100%，觀察瞳孔收縮至 2 mm 繞射臨界點之即時動態說明。',
    action: { ch06Light: 100 }
  },
  opt_115_35: {
    chapterId: 'ch05', structureId: 'cor_descemet_endo',
    explain: '白內障超音波乳化手術若造成「角膜內皮層」細胞損傷，其 Na+/K+-ATPase 主動脫水幫浦功能不足，房水滲入角膜基質即導致術後角膜水腫與視力模糊。故選 D。',
    animGuide: '拉高 Scene 4「內皮幫浦水腫程度」至 80%，觀察內皮層脫水粒子減速轉黃與角膜實質層膨脹混濁。',
    action: { ch05Edema: 80 }
  },
  opt_115_36: { explain: '依《驗光人員法》規定，驗光師公會之人民團體主管機關為內政部／地方社會局（① 錯），目的事業受衛生主管機關指導監督（②）；全國聯合會須三分之一以上縣市公會完成組織（④ 錯）；②③⑤ 正確。故選 D。' },
  opt_115_37: { explain: '依《驗光人員法》第 12 條，驗光師業務包含非侵入性眼球屈光狀態測量及相關驗光（C 正確）；驗光生不得操作低視力輔具教導（D 錯）；6 至 15 歲首次驗光須經醫師確診非假性近視（B 錯）；視力未達正常應轉介（A 錯）。故選 C。' },
  opt_115_38: { explain: '依《驗光人員法》及施行細則第 6 條，6 至 15 歲者驗光可依醫師確診證明配合指導（①）、於醫療院所依醫囑（②）或完訓後執行（③），且不能矯正至正常時須填具轉介單（④）。①②③④ 均正確，故選 D。' },
  opt_115_39: { explain: '依醫療器材分類分級管理辦法，隱形眼鏡保存盒屬第一等級醫療器材，保養液與隱形眼鏡本體屬第二或第三等級，並非全屬第二級。故選 B。' },
  opt_115_40: { explain: '具近視治療效果（如角膜塑型片或治療型隱形眼鏡）非屬一般隱形眼鏡，超出驗光人員法定業務範圍，應向家長說明並轉介眼科醫師診治。故選 D。' },
  opt_115_41: { explain: '依《驗光人員法》第 19 條，驗光所登記事項變更、停業或歇業應自事實發生日起 30 日內報請原發開業執照機關核准或備查（A 錯），停業期間以 1 年為限、逾 1 年應辦理歇業（B、C 錯）。故選 D。' },
  opt_115_42: { explain: '依《醫事人員執業登記及繼續教育辦法》，驗光人員應「每 6 年」完成 120 點繼續教育積分（② 寫每 5 年錯誤）；①③④ 皆符合法規。故選 C。' },
  opt_115_43: { explain: '依《驗光人員法》第 1 條與第 53 條，依法得充中華民國驗光師者為經考試及格領有中華民國驗光師證書之國民（②）或依法應考及格領證之外國人（④）；①③⑤ 僅為「應考資格」而非執業充任資格。故選 C。' },
  opt_115_44: { explain: '依《驗光人員法》第 18、20 至 23 條，驗光所收費應開立收據（①）、收費標準由直轄市／縣市主管機關核定（③）；驗光所名稱由主管機關定之、負責驗光人員不能執業應指定代理人而非歇業、廣告得刊登開業執照字號。故選 A。' },
  opt_115_45: { explain: '依《驗光人員法》與設置標準，驗光人員執業應製作紀錄並依要求提供報告簽章（②），紀錄與照會單／醫囑單至少保存 3 年（④）；未製作或未妥善保管紀錄罰鍰為新臺幣 1 至 5 萬元（③⑤ 錯），等候空間可依規定規劃（① 錯）。故選 C。' },
  opt_115_46: { explain: '依《驗光人員法》第 12 條及第 42 條，一般隱形眼鏡指非用於治療或診斷者（①），為未滿 6 歲兒童驗光處 2 至 10 萬元罰鍰、情節重大得停業 1 個月至 1 年或廢照（③）；驗光生主要不得為 6 至 15 歲兒童驗光、低視力輔具教導及一般隱形眼鏡配鏡（②④ 單一表述不完整）。故選 A。' },
  opt_115_47: { explain: '本題經考選部公告更正答案為「一律給分」（題幹未區分驗光師與驗光生之法定業務差異致選項具爭議）。' },
  opt_115_48: { explain: '依《驗光人員法》第 9 條，執業場所包括醫療機構（含公益法人、醫療法人、政府機關／公營／公立學校所設醫療機構：①④⑤）及驗光所，不包含單純社會福利或研究機構（②③ 錯）。故選 B。' },
  opt_115_49: { explain: '現代醫學倫理四大基本原則為：自主原則（Autonomy）、不傷害原則（Non-maleficence）、行善原則（Beneficence）與公平正義原則（Justice）。①②③④ 皆正確，故選 D。' },
  opt_115_50: { explain: '低視力輔具係利用剩餘視力放大成像協助生活，無法「恢復」視力（① 錯）；放大鏡倍率越高景深與視野越窄且工作距離越短，並非越高越好（④ 錯）；②③⑤ 正確。故選 D。' },

  // ===== 115 年驗光生（眼球構造與生理前 25 題） =====
  tec_115_01: {
    chapterId: 'ch01', structureId: 'emb_neuroectoderm',
    explain: '胚胎發育時「視泡（Optic vesicle）」先由前腦神經外胚層向外突出，接觸表層外胚層後才誘導增厚內陷形成「水晶體泡（Lens vesicle）」，故視泡早於水晶體泡發育。故選 C。',
    animGuide: '由第 3 週向右拖曳 Scene 1 胎齡時間軸，親眼確認前腦視泡先膨出接觸表層外胚層，隨後才誘導出晶狀體基板與泡。',
    action: { ch01Week: 4.2, ch01Coloboma: false }
  },
  tec_115_02: {
    chapterId: 'ch03', structureId: 'adx_lacrimal_gland',
    explain: '正常未手術之鼻淚管向下方走行，最終經由 Hasner 氏瓣膜開口於鼻腔之「下鼻道（Inferior meatus）」。故選 B。',
    animGuide: '觀察 Scene 3 藍色淚液微粒自外上方淚腺流經眼表、淚小管、淚囊，沿鼻淚管向下排入下鼻道。',
    action: { ch03Mode: 'pump', ch03Rate: 1.2 }
  },
  tec_115_03: {
    chapterId: 'ch03', structureId: 'adx_eyelid',
    explain: 'Riolan 氏肌屬眼輪匝肌於眼瞼緣之細小肌束，解剖對應「灰線（Gray line）」並協助擠壓瞼板腺分泌；灰線位於睫毛與瞼板腺開口之間，而非更後方之皮膚黏膜交界（Marx 氏線）。故選 C。',
    animGuide: '檢視 Scene 3 上下眼瞼緣與瞬目抽吸動作，對照灰線與瞼板腺開口之解剖相對位置。',
    action: { ch03Mode: 'pump' }
  },
  tec_115_04: {
    chapterId: 'ch11', structureId: 'ner_motor_sensory',
    explain: '眉部表情肌包含額肌（①）、皺眉肌（③）與眼輪匝肌（④），三者皆屬顏面表情肌，由第七對顏面神經（CN VII）支配；提眼瞼肌屬 CN III、瞼板肌（Müller 肌）屬交感神經。故選 C。',
    animGuide: '於第拾壹章篩選紫色「CN VII 顏面神經」，觀察其傳出脈衝向前支配眼周與眉部表情肌。',
    action: { ch11NerveFilter: 'CN7', ch11PlrMode: 'none' }
  },
  tec_115_05: {
    chapterId: 'ch02', structureId: 'orb_seven_bones',
    explain: '眼眶外側壁由前方的顴骨（Zygomatic）與後方的「蝶骨大翼（Greater wing of sphenoid）」組成；蝶骨小翼則構成眼眶「上壁（Roof）」後 1/4 與視神經管。故選 B。',
    animGuide: '點擊 Scene 2 眼眶外側壁暖橘「顴骨」與灰青綠「蝶骨大翼」，再點擊上壁深青綠「蝶骨小翼」確認解剖位置。',
    action: { ch02Highlight: 'all' }
  },
  tec_115_06: {
    chapterId: 'ch05', structureId: 'cor_epi_bowman',
    explain: '角膜高度敏感之痛覺與觸覺由第五對三叉神經眼神經支（CN V1）之「感覺神經纖維」支配，並非副交感神經。故選 A。',
    animGuide: '檢視 Scene 4 角膜上皮層（富含 CN V1 游離神經末梢）與淚膜三層構造。',
    action: { ch05Edema: 0 }
  },
  tec_115_07: {
    chapterId: 'ch05', structureId: 'cor_descemet_endo',
    explain: '角膜內皮層為單層六角形細胞，出生後幾乎不具分裂增生能力（密度隨年齡遞減），缺損時僅能靠鄰近細胞擴大移形覆蓋，故「持續分化增生」錯誤。故選 B。',
    animGuide: '觀察 Scene 4 最底層單層六角形「角膜內皮層」與其 Na+/K+-ATPase 脫水幫浦粒子運作。',
    action: { ch05Edema: 25 }
  },
  tec_115_08: {
    chapterId: 'ch06', structureId: 'uve_ciliary',
    explain: '睫狀體由內向外的雙層上皮中，最內層（面朝後房與玻璃體、負責分泌房水）為「無色素上皮（Non-pigmented epithelium）」；色素上皮位於無色素上皮外側。故選 C。',
    animGuide: '點選 Scene 3 剖面之「睫狀肌與睫狀體」，對照內側無色素上皮分泌房水與懸韌帶連接水晶體之構造。',
    action: { ch06Light: 50 }
  },
  tec_115_09: {
    chapterId: 'ch08', structureId: 'len_accommodation',
    explain: '水晶體單層前上皮細胞往周邊移行至「赤道部（Equator / Lens bow）」時開始分裂、拉長並喪失細胞核，分化轉型為透明水晶體纖維。故選 C。',
    animGuide: '檢視 Scene 3 剖面水晶體赤道部（懸韌帶附著帶），觀察水晶體於調節時曲度與厚度變化。',
    action: { ch08Age: 25, ch08Demand: 5.0 }
  },
  tec_115_10: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '人類正常三色視覺由對短波（藍 S-cone）、中波（綠 M-cone）與長波（紅 L-cone）敏感之三類視錐細胞共同編碼（①③④），並無獨立「黃色視錐細胞」。故選 B。',
    animGuide: '點選 Scene 4 視網膜光感受器層中之圓錐形「視錐細胞（Cones）」，複習三原色與中央凹分布考點。',
    action: { ch07LightState: 'light' }
  },
  tec_115_11: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '高度近視眼軸拉長易引發後葡萄腫、黃斑劈裂（Foveoschisis）與脈絡膜新生血管（CNV）；視網膜動脈阻塞（RAO）主因血栓或栓子阻塞，與近視性視網膜病變無直接因果關聯。故選 D。',
    animGuide: '檢視 Scene 4 視網膜 10 層與底部脈絡膜微血管交界，理解高度近視對 Bruch 氏膜與黃斑層次之牽拉影響。',
    action: { ch07LightState: 'light' }
  },
  tec_115_12: {
    chapterId: 'ch11', structureId: 'ner_autonomic_plr',
    explain: '雙眼視神經功能正常時，光照右眼會經中腦雙側投射同時引發右眼「直接縮瞳」與左眼「間接縮瞳」，未照光之左眼必同步收縮而非不變。故選 A。',
    animGuide: '已啟動右眼照光模擬：觀察僅右眼受光束照射時，左右雙眼瞳孔同步等量收縮之直接與間接光反射。',
    action: { ch11NerveFilter: 'all', ch11PlrMode: 'od' },
    camera: { pos: [0, 24, 52], target: [0, 0, 4] }
  },
  tec_115_13: {
    chapterId: 'ch12', structureId: 'vp_chiasm_tract',
    explain: '視交叉處僅「鼻側視網膜神經纖維（負責顳側視野，約佔 53%）」交叉至對側大腦半球，顳側視網膜纖維則保留於同側不交叉。故選 A。',
    animGuide: '觀察 Scene 2 視交叉處，青色與金黃色「鼻側纖維」於中線交叉至對側視束，藍色與紫色「顳側纖維」則沿同側續行。',
    action: { ch12Lesion: 'none' }
  },
  tec_115_14: {
    chapterId: 'ch04', structureId: 'eom_recti',
    explain: '第三對動眼神經（CN III）支配內直肌、上直肌、下直肌與下斜肌；「外直肌」係由第六對外展神經（CN VI）支配（口訣 LR6 SO4）。故選 D。',
    animGuide: '單擊 Scene 3 外側「外直肌 LR」與內側「內直肌 MR」肌帶確認個別位置，並可切換「CN VI 麻痺」驗證外展受限。',
    action: { ch04Yaw: 0, ch04Pitch: 0, ch04Palsy: 'cn6' }
  },
  tec_115_15: {
    chapterId: 'ch10', structureId: 'vas_veins',
    explain: '上眼瞼與眼眶上方之無瓣膜靜脈血主要匯入「上眼靜脈（Superior ophthalmic vein）」，再經眶上裂直接注入顱內海綿靜脈竇，為最主要感染逆流路徑。故選 B。',
    animGuide: '觀察藍色「上眼靜脈（SOV）」血流微粒由眼眶上方一路向後匯入顱底海綿靜脈竇（無瓣膜防逆流構造）。',
    action: { ch10VesselFilter: 'veins', ch10FlowMode: 'vortex' },
    camera: { pos: [36, 16, 26], target: [12, 0, 2] }
  },
  tec_115_16: {
    chapterId: 'ch10', structureId: 'vas_arteries',
    explain: '經過並灌流視神經頭鞏膜篩板（Lamina cribrosa）區之主要血管為「睫狀後短動脈（②，形成 Zinn-Haller 環）」與穿行篩板中央之「中央視網膜動脈（⑤）」。故選 B。',
    animGuide: '觀察紅色「中央視網膜動脈」與深紅「睫狀後短動脈（SPCA）」共同匯入眼球後極視神經篩板區域之動畫。',
    action: { ch10VesselFilter: 'all', ch10FlowMode: 'normal' },
    camera: { pos: [32, 12, 26], target: [14, 1, 10] }
  },
  tec_115_17: {
    chapterId: 'ch11', structureId: 'ner_motor_sensory',
    explain: '顏面神經（CN VII）支配淚腺分泌之副交感神經節前纖維，經大岩神經進入「翼腭神經節（Pterygopalatine ganglion）」換元後再支配淚腺分泌。故選 B。',
    animGuide: '於第拾壹章檢視 CN VII（顏面神經淚腺分泌）與睫狀神經節（專司縮瞳與調焦）之不同分工。',
    action: { ch11NerveFilter: 'CN7', ch11PlrMode: 'none' }
  },
  tec_115_18: {
    chapterId: 'ch11', structureId: 'ner_motor_sensory',
    explain: '額神經、淚腺神經與鼻睫神經皆屬三叉神經眼神經（CN V1）三大分支，全數經「眶上裂」入眶；顴顳神經源自上頷神經（CN V2）之顴神經，經「眶下裂」入眶。故選 D。',
    animGuide: '聚焦桃紅色「CN V2 上頷神經」經下壁眶下管／眶下裂走行路徑，對比上方粉紅 CN V1 經眶上裂入眶。',
    action: { ch11NerveFilter: 'CN5_2', ch11PlrMode: 'none' }
  },
  tec_115_19: {
    chapterId: 'ch11', structureId: 'ner_autonomic_plr',
    explain: '瞳孔光反射第四級神經元（副交感節後運動纖維）自睫狀神經節發出後，經由「短睫狀神經（Short ciliary nerves）」穿入眼球後極支配瞳孔括約肌。故選 A。',
    animGuide: '觀察黃色睫狀神經節換元後，電脈衝沿 3 條細黃色「短睫狀神經」射入眼球後極並驅動瞳孔縮小。',
    action: { ch11NerveFilter: 'AUTO', ch11PlrMode: 'od' },
    camera: { pos: [30, 8, 28], target: [14, -0.5, 9] }
  },
  tec_115_20: {
    chapterId: 'ch12', structureId: 'vp_radiation_v1',
    explain: '視覺誘發電位（VEP）於頭皮枕區記錄視網膜受閃光或棋盤格圖形刺激後，經完整視覺路徑抵達「枕葉視覺皮質（V1）」所產生之電位變化，適用於客觀評估嬰幼兒與視神經路徑功能。故選 C。',
    animGuide: '觀察 Scene 2 視覺訊號脈衝由視網膜傳抵最後端深青色「枕葉 V1 初級視覺皮質（距狀溝）」。',
    action: { ch12Lesion: 'none' }
  },
  tec_115_21: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '黃斑中央小凹（Foveola，直徑約 0.35 mm）完全無視桿細胞與血管，感光細胞 100% 為視錐細胞且具一對一低匯聚比（B 正確）；視錐細胞負責明視色覺、外節呈圓錐狀。故選 B。',
    animGuide: '點選 Scene 4 視網膜光感受器層中之「視錐細胞（Cones）」，複習中央小凹純視錐與高解析特性。',
    action: { ch07LightState: 'light' }
  },
  tec_115_22: {
    chapterId: 'ch11', structureId: 'ner_motor_sensory',
    explain: '角膜眨眼反射之感覺傳入弧由第五對三叉神經眼神經支（CN V1）負責接收角膜刺激；運動傳出弧則由第七對顏面神經（CN VII）支配眼輪匝肌閉眼。故選 B。',
    animGuide: '觀察粉紅色「CN V1 眼神經」自角膜向腦幹逆向傳導之感覺脈衝（眨眼反射傳入弧）。',
    action: { ch11NerveFilter: 'CN5', ch11PlrMode: 'none' }
  },
  tec_115_23: {
    chapterId: 'ch04', structureId: 'eom_laws',
    explain: '第六對外展神經（CN VI）起源於下橋腦、經眶上裂支配外直肌；其受損使外展無力、內直肌相對亢進，眼球向內偏斜造成「內斜視（Esotropia）」，而非外斜視。故選 D。',
    animGuide: '已啟動第肆章「CN VI 麻痺」模擬：觀察右眼外直肌無力導致眼球向內偏斜呈現內斜視。',
    action: { ch04Yaw: 0, ch04Pitch: 0, ch04Palsy: 'cn6' }
  },
  tec_115_24: {
    chapterId: 'ch08', structureId: 'len_accommodation',
    explain: '高齡者老花突然改善（俗稱第二春視力 Second sight）主因為晶核硬化白內障使水晶體折射率升高產生「核性近視偏移」，絕非老化的睫狀肌功能恢復。故選 C。',
    animGuide: '將第捌章年齡滑桿設定於 70 歲，對照 Hofstetter 調節幅度已趨近 0 D（睫狀肌與彈性不可逆衰退）。',
    action: { ch08Age: 70, ch08Demand: 3.0 }
  },
  tec_115_25: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '對比敏感度（Contrast sensitivity）隨年齡增長因水晶體散射增加與神經視網膜功能退化而明顯下降，並非與年齡無關；且早期白內障或黃斑病變常在視力仍 1.0 時即出現對比敏感度下滑。故選 B。',
    animGuide: '檢視 Scene 4 視網膜 10 層與黃斑視覺功能考點，理解高對比視力表與對比敏感度之臨床差異。',
    action: { ch07LightState: 'light' }
  },
  tec_115_26: { explain: '依《驗光人員法》規定，驗光生公會之人民團體主管機關為內政部或地方社政機關，衛生福利部係「目的事業主管機關」而非公會業務主管機關。故選 A。' },
  tec_115_27: { explain: '依《驗光人員法》第 42 條，驗光人員違反規定為未滿 6 歲兒童驗光者，處新臺幣 2 萬元以上 10 萬元以下罰鍰；情節重大者並處 1 個月以上 1 年以下停業處分或廢止其執業執照。故選 B。' },
  tec_115_28: { explain: '依《驗光人員法》第 8 條，經廢止驗光人員證書（①）或經廢止驗光人員執業執照未滿 1 年（②）者不得發給執業執照；未於 30 日內報備歇業（③）係處罰鍰而非不得發照要件。故選 B。' },
  tec_115_29: { explain: '隱形眼鏡屬醫療器材，販售須符合《醫療器材管理法》規定（②）；《驗光人員法》所稱一般隱形眼鏡指非用於治療或診斷者（③）。隱形眼鏡保養液販售無須聘請專任藥師監督（① 錯）；營業許可執照應懸掛明顯處而非僅保存 3 年（④ 錯）。故選 C。' },
  tec_115_30: { explain: '依《醫事人員執業登記及繼續教育辦法》，驗光生每 6 年應完成 72 點繼續教育積分（驗光師為 120 點），其中專業品質、專業倫理及專業相關法規合計至少 7 點（驗光師為 12 點），且須含感染管制與性別議題。故選 C。' },
  tec_115_31: { explain: '依《醫事人員執業登記及繼續教育辦法》第 13 條，醫事人員繼續教育課程包含專業課程（①）、專業品質（②）、專業倫理（③）及專業相關法規（④）四大領域。故選 D。' },
  tec_115_32: { explain: '依《驗光人員法》第 3 條，符合教育部採認之國外高級醫事職業以上學校醫用光學技術、驗光或視光系科畢業並實習及格領有畢業證書者得應驗光生考試（A 正確）；特考條款 B、C、D 年資與學歷條件均與法定要件不符。故選 A。' },
  tec_115_33: { explain: '依《驗光人員法》第 15 條第 1 項，驗光所之設立申請人須為領有驗光人員證書（含驗光師或驗光生），且於第 9 條所定機構執行業務滿規定年資者（驗光師或驗光生均須滿 2 年）。故選 C。' },
  tec_115_34: { explain: '依《驗光人員法》第 19 條，驗光所停業期間以 1 年為限，停業逾 1 年者應辦理歇業（D 正確）；單一驗光人員受停業處分無須驗光所停業（A 錯）。故選 D。' },
  tec_115_35: { explain: '依《驗光人員法》第 24 條，驗光所執行業務之紀錄及醫師開具之照會單或醫囑單，應妥為保管並至少保存 3 年。故選 C。' },
  tec_115_36: { explain: '依《驗光人員法》第 14、24 與 45 條，驗光紀錄應妥為保管（違者處 1 至 5 萬元罰鍰，①）、應簽名或蓋章並註記執行年月日（②）、報告應簽章（④）；未依要求提供報告罰則同為 1 至 5 萬元而非 2 至 10 萬元（③ 錯）。故選 A。' },
  tec_115_37: { explain: '依《驗光人員法》第 12 條，驗光生可執行一般性近視、遠視、散光與老花驗光、一般隱形眼鏡配鏡（①）及依醫師照會單／醫囑單驗光（④）；非侵入性屈光狀態測量與低視力輔具教導屬驗光師專屬業務（②③ 錯）。故選 D。' },
  tec_115_38: { explain: '依《驗光人員法》第 22 條，驗光所不得以出售或贈與醫療刊物方式進行招徠宣傳（B 錯誤）；A、C、D 皆符合法定廣告規範。故選 B。' },
  tec_115_39: { explain: '依《醫療法》第 57 條與第 103 條，醫療機構聘僱或容留未具醫事人員資格者執行特定醫事人員業務，處新臺幣 5 萬元以上 25 萬元以下罰鍰。故選 D。' },
  tec_115_40: { explain: '依《勞動基準法》第 9 條之 1，勞工離職後競業禁止之期間，最長不得逾 2 年；逾 2 年者縮短為 2 年。故選 B。' },
  tec_115_41: {
    chapterId: 'ch03', structureId: 'adx_lacrimal_gland',
    explain: '乾燥性角結膜炎（乾眼症）常用人工淚液、維他命 A 眼藥膏與淚管塞治療；亞麻仁油富含 Omega-3 係採「口服」補充以改善瞼板腺油脂品質，絕不可直接點眼。故選 A。',
    animGuide: '觀察 Scene 3 淚液分泌與鼻淚管排流路徑，對照淚管塞阻擋淚小管排出以保留淚膜之原理。',
    action: { ch03Mode: 'blocked' }
  },
  tec_115_42: {
    chapterId: 'ch03', structureId: 'adx_lacrimal_gland',
    explain: '高含水量 HEMA 材質隱形眼鏡於眼表水分蒸發後會反向吸取角膜淚液，顯著加重乾眼症狀，並非乾眼症治療方式；自體血清、暫時性淚管塞與短期低濃度類固醇皆為乾眼臨床處置。故選 D。',
    animGuide: '於 Scene 3 檢視淚膜滋潤角膜表面與鼻淚管排流平衡，理解高含水鏡片加速蒸發對淚膜穩定度之負面影響。',
    action: { ch03Mode: 'basal', ch03Rate: 0.4 }
  },
  tec_115_43: {
    chapterId: 'ch07', structureId: 'ret_inner_layers',
    explain: '先天性青少年視網膜分裂症（X-linked retinoschisis）為 X 染色體性聯隱性遺傳（XLRS1 基因突變），故好發於「男孩（男性）」而非女孩。故選 A。',
    animGuide: '展開 Scene 4 視網膜 10 層方塊，檢視神經纖維層與內核層間發生視網膜劈裂之層次位置。',
    action: { ch07LightState: 'light' }
  },
  tec_115_44: {
    chapterId: 'ch08', structureId: 'len_accommodation',
    explain: '老花眼主因為水晶體核硬化失去彈性、囊袋與懸韌帶張力改變，而睫狀肌本體及其副交感神經支配至高齡仍維持收縮能力，並非副交感神經減少所致。故選 C。',
    animGuide: '調高第捌章年齡滑桿至 55 歲並提高看近需求，觀察睫狀肌仍能收縮但硬化水晶體無法變凸達到足量調節。',
    action: { ch08Age: 55, ch08Demand: 4.0 }
  },
  tec_115_45: {
    chapterId: 'ch06', structureId: 'uve_choroid',
    explain: '非感染性葡萄膜炎主因自體免疫或無菌發炎反應，治療採類固醇、NSAID 與免疫抑制劑抗發炎；抗生素僅針對細菌感染性眼內炎或葡萄膜炎，非非感染性首選。故選 B。',
    animGuide: '觀察 Scene 3 葡萄膜三部（虹膜、睫狀體、脈絡膜）富含血管組織之剖面位置。',
    action: { ch06Light: 50 }
  },
  tec_115_46: {
    chapterId: 'ch07', structureId: 'ret_rpe_pr',
    explain: '視網膜由眼球內（玻璃體側）往外（鞏膜側）依序為：③ 內界膜（ILM）→ 神經纖維層 → ② 神經節細胞層（GCL）→ 內叢狀／內核／外叢狀／外核／外界膜 → ① 光感受器細胞層 → ④ 視網膜色素上皮層（RPE）。順序為 ③②①④。故選 A。',
    animGuide: '拉開 Scene 4「視網膜 10 層展開」滑桿，由上（第 10 層內界膜，玻璃體側）而下（第 1 層 RPE，鞏膜側）依序核對 ③②①④ 順序。',
    action: { ch07LightState: 'light' }
  },
  tec_115_47: {
    chapterId: 'ch04', structureId: 'eom_laws',
    explain: '伴隨中高度遠視與過度調節輻輳者為「調節性內斜視（Accommodative esotropia）」，而非外斜視。故選 C。',
    animGuide: '操作第肆章水平凝視滑桿觀察外直肌外展與內直肌內轉之拮抗平衡，對照內斜視與外斜視偏斜方向。',
    action: { ch04Yaw: 20, ch04Pitch: 0, ch04Palsy: 'none' }
  },
  tec_115_48: {
    chapterId: 'ch09', structureId: 'aq_pathway',
    explain: '正常人眼壓呈現明顯日夜節律（Diurnal variation），係「清晨醒來前後最高」，午後至傍晚逐漸偏低，並非早上較低、晚上較高。故選 B。',
    animGuide: '調整第玖章小梁網排出易度 C 滑桿，觀察修正型 Goldmann 公式計算眼壓變化與視神經盤杯狀凹陷反應。',
    action: { ch09C: 0.14, ch09Fu: 0.4 }
  },
  tec_115_49: {
    chapterId: 'ch09', structureId: 'aq_pathway',
    explain: '擬副交感縮瞳劑（Pilocarpine）刺激睫狀肌縱走纖維收縮牽拉鞏膜突，拉開小梁網間隙以「增加房水從小梁途徑排出」，同時引發縮瞳與調節痙攣近視化；它不負責降低房水產量（降低產量為 β 阻斷劑或碳酸酐酶抑制劑）。故選 D。',
    animGuide: '調高第玖章「小梁網排出易度 C」至 0.35，觀察 54 顆房水微粒加速經前房角小梁網排出使眼壓下降。',
    action: { ch09C: 0.35, ch09Fu: 0.4 }
  },
  tec_115_50: {
    chapterId: 'ch08', structureId: 'len_accommodation',
    explain: '雷射近視屈光手術係藉由重塑角膜前表面曲率改變角膜屈光力，並不會縮短已經拉長之高度近視眼軸（A 正確）；有視網膜裂孔應於「術前」先完成雷射補強（B 錯），且術後仍會受調節與眼軸變化影響（C 錯）。故選 A。',
    animGuide: '檢視 Scene 3 剖面 24 mm 眼軸長度與角膜前表面曲率，理解角膜屈光手術不改變後段眼軸與視網膜退化風險。',
    action: { ch08Age: 28, ch08Demand: 0.0 }
  },

  // ===== 影音專題高頻精選（107 至 112 年驗光師） =====
  opt_112_35: {
    chapterId: 'ch10', structureId: 'vas_arteries', videoTag: true,
    explain: '眼動脈屬內頸動脈分支，分出淚腺、眶上、鼻背、中央視網膜與睫狀動脈；眶下動脈則源自外頸動脈系統之上頷動脈（Maxillary artery），非眼動脈分支（口訣：眶上是眼動脈、眶下是上頷動脈）。故選 B。',
    animGuide: '觀察眼眶底部橘色「眶下動脈」血流：它沿下壁眶下管獨立前行，源自外頸動脈系統之上頷動脈，與上方紅色眼動脈系統無分支從屬關係。',
    action: { ch10VesselFilter: 'infra', ch10FlowMode: 'normal' },
    camera: { pos: [38, -2, 34], target: [13, -5, 10] }
  },
  opt_112_23: {
    chapterId: 'ch10', structureId: 'vas_arteries', videoTag: true,
    explain: '睫狀視網膜動脈源自睫狀後短動脈（SPCA）系統；當中央視網膜動脈發生阻塞（CRAO）時，具此分支之患者得以維持黃斑中央視力。故選 A。',
    animGuide: '此刻已啟動 CRAO 模擬：中央視網膜動脈停流反灰，但上方深紅「睫狀後短動脈（SPCA）」分出之粉紅「睫狀視網膜動脈」仍持續將血流微粒送往視網膜後極。',
    action: { ch10VesselFilter: 'ciliary', ch10FlowMode: 'crao' },
    camera: { pos: [32, 12, 26], target: [14, 1, 10] }
  },
  opt_111_23: {
    chapterId: 'ch10', structureId: 'vas_arteries', videoTag: true,
    explain: '脈絡膜血管由外向內（由鞏膜至視網膜）為「外粗內細」：外層近鞏膜為大口徑血管層（Haller 層），最內層緊鄰 Bruch 氏膜與視網膜者方為脈絡膜微血管層（Choriocapillaris）。故選 B。',
    animGuide: '觀察睫狀動脈群（SPCA、LPCA、ACA）灌流整體葡萄膜之動態血流：脈絡膜微血管層緊貼內側視網膜（外粗內細），靜脈血再經渦靜脈匯入上下眼靜脈與海綿竇。',
    action: { ch10VesselFilter: 'ciliary', ch10FlowMode: 'normal' },
    camera: { pos: [36, 14, 30], target: [14, 0, 11] }
  },
  opt_108_22: {
    chapterId: 'ch11', structureId: 'ner_autonomic_plr', videoTag: true,
    explain: '副交感纖維自中腦 EW 核隨 CN III 至睫狀神經節換元後，節後纖維係經「短睫狀神經（6 至 10 條）」穿入後鞏膜抵達瞳孔括約肌與睫狀肌，絕非透過僅傳遞視覺之視神經（CN II）。故選 C。',
    animGuide: '觀察黃色「睫狀神經節」換元後，高速脈衝沿 3 條細短黃色「短睫狀神經」向前進入眼球後極並觸發縮瞳，證明副交感節後纖維走短睫狀神經而非視神經。',
    action: { ch11NerveFilter: 'AUTO', ch11PlrMode: 'od' },
    camera: { pos: [30, 8, 28], target: [14, -0.5, 9] }
  },
  opt_107_23: {
    chapterId: 'ch10', structureId: 'vas_veins', videoTag: true,
    explain: '正常眼底檢查下，視網膜靜脈管徑比動脈更粗且色澤較暗（A:V 管徑比約 2:3），而非比動脈小；其餘關於中央視網膜靜脈、渦靜脈與海綿靜脈竇之敘述皆正確。故選 C。',
    animGuide: '觀察藍色靜脈回流動畫：較粗深藍之中央視網膜靜脈（CRV）與上下象限渦靜脈將靜脈血向後匯入上、下眼靜脈（無瓣膜），最終注入顱底海綿靜脈竇。',
    action: { ch10VesselFilter: 'veins', ch10FlowMode: 'normal' },
    camera: { pos: [36, 16, 26], target: [12, 0, 2] }
  },
  opt_107_24: {
    chapterId: 'ch10', structureId: 'vas_arteries', videoTag: true,
    explain: '後睫狀動脈供應脈絡膜、視神經乳頭（Zinn-Haller 環）與後鞏膜；眼外肌則由眼動脈之「肌支（Muscular branches）」供應，並往前延伸為前睫狀動脈（ACA）。故選 B。',
    animGuide: '對照後方進入後鞏膜與脈絡膜之「睫狀後短／長動脈」，與下方沿眼外肌前行之「肌支 → 睫狀前動脈（ACA）」：眼外肌由肌支與前睫狀動脈供血，非後睫狀動脈。',
    action: { ch10VesselFilter: 'ciliary', ch10FlowMode: 'normal' },
    camera: { pos: [38, -2, 30], target: [14, -1, 12] }
  },
  opt_107_26: {
    chapterId: 'ch11', structureId: 'ner_motor_sensory', videoTag: true,
    explain: '淚腺之「感覺輸入」由第五對三叉神經眼神經支（CN V1）支配；第七對顏面神經（CN VII）負責的則是副交感分泌輸出（促進淚液分泌）與眼輪匝肌閉眼。故選 D。',
    animGuide: '觀察粉紅色「CN V1 三叉神經眼神經」逆向傳回腦幹之感覺衝動：淚腺感覺由 CN V1 傳入，而切換至紫色 CN VII 則代表支配淚腺分泌之顏面神經傳出路徑。',
    action: { ch11NerveFilter: 'CN5', ch11PlrMode: 'none' },
    camera: { pos: [34, 18, 34], target: [12, 1, 4] }
  }
};
