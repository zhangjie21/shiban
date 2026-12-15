'use strict'
const icons = {
 "BookOpen": "<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>",
 "Search": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>",
 "ChevronRight": "<path d=\"m9 18 6-6-6-6\"/>",
 "Heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>",
 "X": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
 "ExternalLink": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>",
 "RefreshCw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>",
 "Carrot": "<path d=\"M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46\"/><path d=\"M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z\"/><path d=\"M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z\"/>",
 "Apple": "<path d=\"M12 6.528V3a1 1 0 0 1 1-1h0\"/><path d=\"M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21\"/>",
 "Wheat": "<path d=\"M2 22 16 8\"/><path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/><path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/><path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/><path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\"/><path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/><path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/><path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/>",
 "Fish": "<path d=\"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z\"/><path d=\"M18 12v.5\"/><path d=\"M16 17.93a9.77 9.77 0 0 1 0-11.86\"/><path d=\"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33\"/><path d=\"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4\"/><path d=\"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98\"/>",
 "Milk": "<path d=\"M8 2h8\"/><path d=\"M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2\"/><path d=\"M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0\"/>",
 "Bean": "<path d=\"M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z\"/><path d=\"M5.341 10.62a4 4 0 1 0 5.279-5.28\"/>",
 "Coffee": "<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>",
 "ShieldAlert": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"M12 8v4\"/><path d=\"M12 16h.01\"/>",
 "TriangleAlert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
 "CircleCheck": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
 "ListFilter": "<path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/>",
 "Wine": "<path d=\"M8 22h8\"/><path d=\"M7 10h10\"/><path d=\"M12 15v7\"/><path d=\"M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z\"/>",
 "Drumstick": "<path d=\"M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23\"/><path d=\"m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59\"/>",
 "Leaf": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/>",
 "GlassWater": "<path d=\"M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z\"/><path d=\"M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0\"/>",
 "Egg": "<path d=\"M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12\"/>",
 "Beef": "<path d=\"M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3\"/><path d=\"m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5\"/><circle cx=\"12.5\" cy=\"8.5\" r=\"2.5\"/>",
 "Citrus": "<path d=\"M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z\"/><path d=\"M19.65 15.66A8 8 0 0 1 8.35 4.34\"/><path d=\"m14 10-5.5 5.5\"/><path d=\"M14 17.85V10H6.15\"/>",
 "Banana": "<path d=\"M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5\"/><path d=\"M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z\"/>",
 "Cherry": "<path d=\"M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z\"/><path d=\"M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z\"/><path d=\"M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12\"/><path d=\"M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z\"/>",
 "Grape": "<path d=\"M22 5V2l-5.89 5.89\"/><circle cx=\"16.6\" cy=\"15.89\" r=\"3\"/><circle cx=\"8.11\" cy=\"7.4\" r=\"3\"/><circle cx=\"12.35\" cy=\"11.65\" r=\"3\"/><circle cx=\"13.91\" cy=\"5.85\" r=\"3\"/><circle cx=\"18.15\" cy=\"10.09\" r=\"3\"/><circle cx=\"6.56\" cy=\"13.2\" r=\"3\"/><circle cx=\"10.8\" cy=\"17.44\" r=\"3\"/><circle cx=\"5\" cy=\"19\" r=\"3\"/>",
 "Nut": "<path d=\"M12 4V2\"/><path d=\"M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4\"/><path d=\"M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z\"/>",
 "Candy": "<path d=\"M10 7v10.9\"/><path d=\"M14 6.1V17\"/><path d=\"M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4\"/><path d=\"M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07\"/><path d=\"M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4\"/>",
 "CakeSlice": "<path d=\"M16 13H3\"/><path d=\"M16 17H3\"/><path d=\"m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6\"/><circle cx=\"9\" cy=\"7\" r=\"2\"/>",
 "IceCreamBowl": "<path d=\"M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0\"/><path d=\"M12.14 11a3.5 3.5 0 1 1 6.71 0\"/><path d=\"M15.5 6.5a3.5 3.5 0 1 0-7 0\"/>",
 "CupSoda": "<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\"/><path d=\"M5 8h14\"/><path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\"/><path d=\"m12 8 1-6h2\"/>",
 "Shell": "<path d=\"M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44\"/>",
 "Shrimp": "<path d=\"M11 12h.01\"/><path d=\"M13 22c.5-.5 1.12-1 2.5-1-1.38 0-2-.5-2.5-1\"/><path d=\"M14 2a3.28 3.28 0 0 1-3.227 1.798l-6.17-.561A2.387 2.387 0 1 0 4.387 8H15.5a1 1 0 0 1 0 13 1 1 0 0 0 0-5H12a7 7 0 0 1-7-7V8\"/><path d=\"M14 8a8.5 8.5 0 0 1 0 8\"/><path d=\"M16 16c2 0 4.5-4 4-6\"/>",
 "Sprout": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\"/><path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\"/><path d=\"M5 21h14\"/>",
 "Pill": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\"/><path d=\"m8.5 8.5 7 7\"/>"
}
const sources = {
  fever:['美国国家癌症研究所 · 感染与中性粒细胞减少','治疗期发热等感染征象。','https://www.cancer.gov/about-cancer/treatment/side-effects/infection'],
  bowel:['美国国家癌症研究所 · 肠梗阻','需要及时评估的消化道症状。','https://www.cancer.gov/about-cancer/treatment/side-effects/bowel-obstruction'],
  cn:['中国抗癌协会 · 乳腺癌诊治指南与规范（2026 年版）','第 18.2 节，乳腺癌营养干预、用药与膳食。精要本 V1.2 另见 PDF 第 205 页（书页 204）第 9.4 节。','https://www.china-oncology.com/zh/article/doi/10.19401/j.cnki.1007-3639.2025.12.009/'],
  ws:['国家卫生健康委 · 恶性肿瘤患者膳食指导','WS/T 559—2017，第 3、5、6 节。成人肿瘤患者的食物选择与膳食原则。','https://www.nhc.gov.cn/wjw/yingyang/201708/37c6ef1c23ad4bf8af7afac3379f46f9/files/1739783548416_21861.pdf'],
  wcrf:['世界癌症研究基金会 · 乳腺癌确诊后的研究','乳腺癌专项证据综述，涉及膳食纤维、大豆与证据的局限。','https://www.wcrf.org/research-policy/evidence-for-our-recommendations/after-a-cancer-diagnosis-follow-recommendations/breast-cancer-survivors-research/'],
  breast:['美国癌症协会 · 乳腺癌治疗后的生活','乳腺癌复发研究、豆制品、补充剂和酒精。','https://www.cancer.org/cancer/types/breast-cancer/living-as-a-breast-cancer-survivor/can-i-lower-my-risk-of-breast-cancer-progressing-or-coming-back.html'],
  acs:['美国癌症协会 · 癌症生存者营养与运动指南','日常饮食模式与进食困难时的优先事项。','https://www.cancer.org/cancer/supportive-care/nutrition-activity-with-cancer/acs-nutrition-and-physical-activity-guideline-for-survivors.html'],
  msk:['纪念斯隆凯特琳癌症中心 · 乳腺癌与营养','患者教育，涵盖餐盘比例、食物选择及搭配。','https://www.mskcc.org/cancer-care/patient-education/nutrition-and-breast-making-healthy-diet-decisions'],
  now:['Breast Cancer Now · 乳腺癌治疗期间的饮食','治疗期食欲改变、恶心、口腔不适的应对。','https://breastcancernow.org/about-breast-cancer/treatment/diet-during-breast-cancer-treatment'],
  after:['Breast Cancer Now · 治疗后的健康饮食','康复期饮食、体重、骨骼健康与营养补充剂。','https://breastcancernow.org/about-breast-cancer/life-after-treatment/your-body-after-breast-cancer-treatment/healthy-eating-after-breast-cancer-treatment'],
  soy:['MD 安德森癌症中心 · 癌症患者可以吃大豆吗','营养师解读普通大豆食品的安全性。','https://www.mdanderson.org/cancerwise/is-soy-safe-for-patients-with-breast-cancer.h00-159538167.html'],
  espen:['欧洲临床营养与代谢学会 · 肿瘤临床营养实践指南','营养不足、能量摄入与微量营养素补充。','https://espen.org/files/ESPEN-Guidelines/ESPEN-practical-guideline-clinical-nutrition-in-cancer.pdf'],
  nci:['美国国家癌症研究所 · 治疗期间的营养','食欲差、口腔疼痛、便秘和其他常见进食问题。','https://www.cancer.gov/about-cancer/treatment/side-effects/nutrition'],
  diarrhea:['美国国家癌症研究所 · 治疗相关腹泻','补液、暂时降低膳食纤维和联系医疗团队。','https://www.cancer.gov/about-cancer/treatment/side-effects/diarrhea'],
  sugar:['美国国家癌症研究所 · 常见癌症误区','糖与肿瘤生长的常见疑问。','https://www.cancer.gov/about-cancer/causes-prevention/risk/myths'],
  meat:['世界癌症研究基金会 · 红肉与加工肉','一般防癌建议，说明红肉熟重和加工肉的区别。','https://www.wcrf.org/research-policy/evidence-for-our-recommendations/limit-red-processed-meat/'],
  safe:['美国疾控中心 · 免疫力低下时的食品安全','生肉、生奶、溏心蛋、芽菜与安全替代。','https://www.cdc.gov/food-safety/foods/weakened-immune-systems.html'],
  food:['美国癌症协会 · 治疗期食品安全','采购、清洗、加热、储存以及高风险食物。','https://www.cancer.org/cancer/supportive-care/weak-immune-system.html'],
  rx:['哌柏西利片 · 美国版药品说明书','IBRANCE 患者用药信息，第 7.1 节涉及西柚。','https://www.pfizermedical.com/patient/ibrance-tablets'],
  drug:['英国癌症研究中心 · 抗癌药物的使用','食物、饮料和药物的相互作用因具体药品而异。','https://www.cancerresearchuk.org/about-cancer/treatment/cancer-drugs/how-you-have']
}
const grades = [
 ['推荐食用','日常优先选择，换着搭配，按胃口和需要调整份量。'],
 ['适量食用','可以正常吃，留意全天总量和个人耐受。'],
 ['少量食用','减少频率、缩小份量，尽量选择更合适的替代品。'],
 ['建议避免','看清适用条件。部分仅在特定用药或免疫低下时需要避免。']
]
const categories = ['蔬菜','水果','谷薯','肉蛋水产','豆奶','坚果油脂','零食饮品','其他']
const categoryIcons=['Carrot','Apple','Wheat','Fish','Milk','Bean','Coffee','ShieldAlert']
const foods=[]
function add(cat,grade,names,why,how,refs,scope='') {
  for(const item of names.split('|')){
    const [name,...aliases]=item.split(' ')
    foods.push({id:foods.length,cat,grade,name,aliases,why,how,refs,scope})
  }
}
add(0,0,'西兰花 绿花菜 西蓝花|菜花 花椰菜 白花菜|卷心菜 包菜 圆白菜 甘蓝','增加蔬菜种类，提供膳食纤维。','切小朵，流水洗净，蒸熟或焯熟。容易腹胀时先少量试吃。','ws wcrf msk')
add(4,0,'豆腐 北豆腐 南豆腐 嫩豆腐 豆制品 大豆 黄豆 老豆腐|无糖豆浆 豆奶 大豆 豆制品 黄豆浆|毛豆 黄豆 大豆 豆制品|原味豆干 豆腐干 豆制品 香干|腐竹 豆皮 千张 豆制品','普通豆制品能提供植物蛋白。原来常吃的可以继续，不必为了防复发特意多吃。','选择少盐、无额外加糖的产品。大豆过敏者避开。','cn wcrf breast soy food')
foods.find(f=>f.name==='豆腐').how+='例如一餐用 100～150 克豆腐炖番茄。免疫低下时，冷藏豆腐切小块煮沸 5 分钟。'
foods.find(f=>f.name==='无糖豆浆').how+='例如早餐喝一小杯约 200 毫升的熟豆浆。自制豆浆要充分煮熟。'
add(3,0,'三文鱼 熟三文鱼 鲑鱼 鱼肉 海鲜|鲈鱼 鱼肉 海鲜|鳕鱼 鱼肉 海鲜|鲫鱼 鲤鱼 草鱼 鱼肉 淡水鱼|带鱼 海鱼 鱼肉 海鲜|黄鱼 黄花鱼 海鲜','熟鱼可作为一餐的蛋白质来源，和禽肉、豆类轮换。','清蒸或炖至中心熟透，剔净鱼刺。免疫低下时避开刺身和生腌。','cn ws safe')
add(3,0,'鸡蛋 水煮蛋 蛋羹 蒸蛋 鸡蛋羹 鸡蛋黄|鹌鹑蛋|鸭蛋 鲜鸭蛋','蛋类提供蛋白质，可以和谷物、蔬菜搭配。','水煮到蛋白蛋黄都凝固，或做全熟蛋羹。咸鸭蛋另按高盐食品考虑。','ws safe')
add(4,1,'牛奶 纯牛奶 鲜牛奶 巴氏奶 低脂奶 全脂奶 舒化奶|原味酸奶 无糖酸奶 酸牛奶|奶酪 芝士 干酪','奶制品可补充蛋白质和钙，按乳糖耐受和胃肠反应选择。','选用杀菌乳制品，少选添加糖多的品种。牛奶过敏者避开，腹泻时若不耐受，暂时调整。','cn after safe diarrhea')
add(3,0,'鸡胸肉 鸡肉 鸡腿肉 走地鸡 乌鸡|鸭肉 鸭胸肉|火鸡肉','新鲜禽肉可以替换部分红肉或加工肉。','切小块蒸、煮或炖透。生禽肉与即食食品分开处理，刀板分开。','acs ws safe')
add(3,0,'虾仁 鲜虾 河虾 基围虾 海虾 海鲜|螃蟹 大闸蟹 蟹肉 海鲜|熟贝类 扇贝 蛤蜊 熟生蚝 海鲜|鱿鱼 墨鱼 海鲜','不过敏、能耐受时，熟水产可以和其他蛋白质来源轮换。','彻底煮熟再吃，虾蟹去壳，贝类剔净碎壳。生腌和生蚝刺身另有食品安全风险。','msk safe ws')
add(0,0,'菠菜|小青菜 油菜 上海青 青菜 小白菜 菜心|生菜 油麦菜|芥蓝|空心菜|大白菜 娃娃菜|西芹 芹菜|苋菜','叶菜能增加膳食纤维和食物种类。','逐片洗净，清炒或煮软，口腔不适时去粗梗切碎。','ws msk safe nci')
add(0,0,'番茄 西红柿 圣女果 小番茄','红色蔬菜可以和深绿叶菜搭配。','洗净后与豆腐或鸡蛋同煮。酸味刺激口腔溃疡时先换成南瓜。','ws nci')
add(0,0,'胡萝卜 红萝卜|南瓜 贝贝南瓜|黄瓜 青瓜|冬瓜|丝瓜|西葫芦|茄子|彩椒 甜椒 青椒|白萝卜|莲藕 藕片|芦笋|秋葵|洋葱','多换几种颜色和口感，有助于丰富餐盘。','清水洗净，蒸、炖或少油快炒。消化不适可去皮去籽，煮软后少量尝试。','cn ws msk')
add(0,0,'香菇 蘑菇 菌菇|平菇 蘑菇 菌菇|杏鲍菇 蘑菇 菌菇|金针菇 菌菇|鲜木耳 黑木耳','食用菌可和蔬菜搭配，丰富口感。','选择正规渠道的食用菌，充分加热。不要采食不明野菇。','ws msk food')
add(0,0,'熟豆芽 绿豆芽 黄豆芽','熟芽菜能增加蔬菜种类，注意与生芽菜区分。','彻底加热，免疫低下时不要吃生的或只是稍微烫过的芽菜。','safe ws')
add(1,0,'苹果|梨 雪梨 香梨|桃子 水蜜桃 油桃|香蕉|蓝莓 莓果|草莓 莓果|葡萄 提子|樱桃 车厘子|西瓜|哈密瓜 甜瓜|火龙果|芒果|木瓜|龙眼 桂圆鲜果|荔枝|鲜枣 冬枣|牛油果 鳄梨','日常优先选择完整水果，保留膳食纤维。','切之前先用流水洗净外皮，现切现吃。全天不同水果合计约 200～300 克供进食正常的成人参考。','ws wcrf msk safe')
add(1,0,'橘子 桔子 蜜橘 柑橘|甜橙 橙子 脐橙|猕猴桃 奇异果|菠萝 凤梨','可作为一份完整水果，口腔黏膜敏感时酸味可能有刺激。','口腔疼痛时暂换熟香蕉等柔软、不酸的水果。用药有柑橘限制时逐项咨询药师。','ws now drug')
add(2,0,'燕麦 原味燕麦片 麦片 全谷物|糙米 糙米饭 杂粮饭 全谷物|小米 小米粥|玉米 玉米棒 玉米粒|全麦面包 全麦吐司|全麦面 全麦面条|荞麦面 荞麦|藜麦 杂粮|黑米 紫米 杂粮|大麦 青稞','粗细搭配可以增加膳食纤维。胃肠功能正常时优先用全谷物替换部分精制谷物。','先少量混入主食，煮软。腹泻或有低渣医嘱时可暂时换成白米饭或细面。','wcrf ws diarrhea')
add(2,0,'红薯 地瓜 番薯|土豆 马铃薯|山药 淮山|芋头 芋艿','薯类能丰富主食种类。','蒸熟、煮熟或压成泥，搭配蔬菜和蛋白质，计入这餐的主食。','ws msk')
add(2,0,'豌豆 青豆|红豆 赤小豆|绿豆|鹰嘴豆|芸豆 菜豆|扁豆 小扁豆','豆类含膳食纤维和植物蛋白。','煮至充分熟软，和谷物搭配。胀气时减少份量，腹泻期按医嘱调低纤维。','acs wcrf diarrhea')
add(2,1,'白米饭 白米 大米 米粥 白粥 稀饭|面条 挂面 白面 面食 面粉|馒头 白面 包子|白吐司 白面包|米粉 米线 粉干','精制主食能提供能量，膳食纤维较少。','进食正常时搭配杂粮和鱼禽蛋豆。腹泻或消化困难时，软饭和细面可能更容易接受。','ws acs diarrhea')
add(5,1,'核桃 坚果 核桃仁|巴旦木 坚果 扁桃仁 大杏仁|花生 坚果|腰果 坚果|开心果 坚果|芝麻 黑芝麻 白芝麻|葵花籽 瓜子 南瓜子|原味花生酱 坚果酱','坚果种子能提供脂肪和能量，份量不大也能增加一餐的能量。','选无额外盐糖的品种，加餐可取一小把。口腔痛可换细腻坚果酱，过敏者避开。','msk nci')
add(5,1,'橄榄油 植物油|菜籽油 植物油 茶油|花生油 植物油|芝麻油 香油 麻油','日常烹饪可轮换不同植物油。','用勺量取，蒸菜后淋少许，或用于快炒。食量不足者可请营养师评估是否需增加能量。','ws espen')
add(3,2,'牛肉 瘦牛肉 牛排 红肉|猪肉 里脊肉 排骨 红肉 瘦肉|羊肉 红肉','红肉能提供铁和蛋白质，日常要控制合计摄入。','尽量选瘦肉，炖熟。WCRF 一般防癌建议为每周不超过约 3 份红肉，合计约 350～500 克熟重。这是上限参考，无需吃够。','meat cn acs')
add(3,2,'火腿 火腿肠 午餐肉 加工肉|培根 烟肉 加工肉|腊肉 咸肉 熏肉 加工肉|香肠 腊肠 热狗 烤肠 加工肉|肉干 牛肉干 肉松 加工肉','加工肉建议尽可能少吃，优先选新鲜食材。','用现做鸡肉、鱼或豆腐替代。免疫低下时不要直接冷吃即食熟肉。','meat cn safe')
add(6,0,'白开水 温水 饮用水 矿泉水','日常补水优先选安全的饮用水。','分次饮用。有心肾问题或限液要求时，按医嘱安排饮水量。','ws after')
add(6,1,'咖啡 美式 拿铁 黑咖啡|茶水 红茶 绿茶 茶叶 乌龙茶','无额外加糖时可按耐受选择，注意咖啡因。','腹泻时先停含咖啡因的饮品。服药按说明书要求用水送服，浓缩植物提取物需另行核对。','diarrhea drug msk')
add(6,2,'含糖奶茶 珍珠奶茶|含糖饮料 汽水 可乐 雪碧 甜饮料|加糖果汁 果茶 果汁饮料|甜豆浆 含糖豆浆|甜味酸奶 风味酸奶 乳酸菌饮料','含糖饮料容易增加添加糖摄入。','日常改喝水、无糖豆浆或原味奶。若体重下降、吃不下饭，先与营养师讨论如何补足能量。','acs nci')
add(6,2,'蛋糕 甜点 糕点 面包|饼干 曲奇 零食|糖果 巧克力 甜食|冰淇淋 雪糕|糖和蜂蜜 白糖 红糖 冰糖 添加糖','高糖食品建议少吃，无需因此戒掉主食或水果。','偶尔取小份。体重下降时先保证能量，免疫低下时避免生蜂蜜。','sugar acs food')
add(6,2,'炸鸡 油炸 炸肉|薯条 油炸 薯片|油条 油饼 油炸|烤串 烧烤 烤肉','减少油炸和炭火烧烤食品，尤其在恶心或腹泻时。','减少频率，尽量换成蒸煮、炖或少油快炒的食物。','ws now diarrhea')
add(7,2,'咸菜 腌菜 榨菜 泡菜|咸鸭蛋 咸蛋|咸鱼 腌鱼|食盐 盐 酱油 生抽 蚝油','腌制品和高盐调味料要留意总量。','用少许提味，少配高盐酱汁。口腔疼痛时避开过咸的食物。','ws msk nci')
add(6,3,'酒精饮品 酒类 红酒 葡萄酒 白酒 啤酒 黄酒 米酒 药酒 鸡尾酒 果酒','肿瘤患者建议避免饮酒。治疗时酒精还可能与部分药物相互作用。','聚餐可以用水替代。红酒也含酒精，不建议作为保健饮品。','ws acs breast')
const meds=' 他莫昔芬 三苯氧胺 来曲唑 哌柏西利 阿贝西利 达尔西利 环磷酰胺 紫杉醇 依维莫司 拉帕替尼 异环磷酰胺 长春新碱'
add(1,3,'西柚 葡萄柚 西柚汁 葡萄柚汁 grapefruit'+meds,'哌柏西利说明书明确要求治疗期间避免西柚及其果汁。其他药物需逐一核对。','中国抗癌协会还列出部分用药的柚类限制。用药期间先看说明书并询问药师，勿自行调整服药时间或停药。','rx cn drug','特定用药时避免')
add(1,3,['柚子 蜜柚 柚类','石榴 石榴汁','杨桃 羊桃'].map(x=>x+meds).join('|'),'中国抗癌协会 2026 年版提醒，使用他莫昔芬、来曲唑、部分化疗药或 CDK4/6 抑制剂等时应避开石榴、杨桃及柚类。','仅限相关用药情形。不同药物的证据和说明书有差异，带完整药单请药师核对。核实前可换成苹果或梨。','cn drug','特定用药时避免')
const immune='免疫低下时避免'
add(3,3,'刺身 生鱼片 生三文鱼 生食寿司|生腌海鲜 生蚝 生虾 醉虾 醉蟹 生贝类 生蟹 生螃蟹 刺身|未熟肉类 生肉 半熟牛排','生或未熟的肉和水产有感染风险，免疫力低下时尤其要注意。','换成彻底熟透的肉或水产。酒、醋、生腌不能替代充分加热。','safe food',immune)
add(3,3,'溏心蛋 糖心蛋 生鸡蛋 生蛋 半熟蛋 温泉蛋','未熟鸡蛋可能携带致病菌。','煮到蛋白、蛋黄都完全凝固，避开含生蛋的自制沙拉酱或甜品。','safe food',immune)
add(0,3,'生豆芽 生芽菜 苜蓿芽','生芽菜和未熟芽菜容易携带致病菌。','不要仅用清水冲洗后直接吃。彻底做熟，或换成煮软的青菜。','safe food',immune)
add(4,3,'未杀菌奶 生牛奶 生羊奶 生乳 未巴氏杀菌乳制品','未经杀菌的奶和奶制品可能引起食源性感染。','选正规包装的巴氏杀菌奶或灭菌奶，按标签储存。','safe food')
add(6,3,'生蜂蜜 蜂巢蜜|未杀菌果汁 鲜榨果汁','免疫低下时，未经处理的蜂蜜或果汁有额外的食品安全风险。','选择经过杀菌处理的产品，日常优先喝安全饮用水。','safe food',immune)
add(7,3,'大豆异黄酮 浓缩大豆提取物 雌激素保健品 豆制品 补充剂','浓缩补充剂和普通豆制品的剂量不同，乳腺癌确诊后自行补充的安全性和获益不明确。','使用前把包装和剂量给肿瘤科医生或药师核对。普通豆腐、无糖豆浆可按日常饮食安排。','wcrf breast soy','避免自行服用')
add(7,3,'高剂量维生素 维生素C 维生素E 维生素D 补剂 补充剂|草本保健品 保健食品 草药 人参 灵芝 补品 提取物','没有明确缺乏时不建议自行大剂量补充。草本制剂也可能影响药物作用。','保留医生已开具的治疗和补充方案。新增任何产品前，先让医生或药师核对成分。','espen breast drug','避免自行服用')

;
const $=s=>document.querySelector(s)
const app=$('#app'), dialog=$('#dialog')
const ico=(key,size=21)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
const logo=`<img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxwYXRoIGZpbGw9IiM0OWE1NmEiIGQ9Ik0zMyAzMEMyOCAxMCA0MSA0IDU2IDVjLTEgMTctOCAyMy0yMyAyNSIvPgo8cGF0aCBmaWxsPSIjODhjNTVmIiBkPSJNMjkgMjlDMTIgMjkgOSAyMCA4IDEwYzE0LTEgMjMgNSAyMSAxOSIvPgo8cGF0aCBmaWxsPSIjMTY4MzY1IiBkPSJNNCAzMXEwLTIgMy0yaDUwcTMgMCAzIDJjLTEgMTItOSAyMS0xOSAyNGwyIDRIMjFsMi00QzEyIDUxIDUgNDMgNCAzMSIvPgo8cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzIgNTBDMTQgNDAgMjcgMzIgMzIgMzljNi03IDE4IDEgMCAxMSIvPgo8L3N2Zz4K" alt="">食伴`
function gradeIcon(g){
 const paths=[
 '<path d="M10 19l6 6L28 12" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 '<path d="M19 8a11 11 0 1 0 0 22z" fill="white"/><circle cx="19" cy="19" r="11" stroke="white" stroke-width="2.4"/>',
 '<path d="M11 19h16" stroke="white" stroke-linecap="round" stroke-width="4"/>',
 '<circle cx="19" cy="19" r="11" stroke="white" stroke-width="2.7"/><path d="M11 11l16 16" stroke="white" stroke-width="2.7"/>'
 ]
 return `<svg class="grade-icon" viewBox="0 0 38 38" fill="none" aria-hidden="true"><circle cx="19" cy="19" r="18" fill="var(--tone)"/>${paths[g]}</svg>`
}
function tag(f){return `<span class="tag g${f.grade}">${gradeIcon(f.grade)}${f.scope||grades[f.grade][0]}</span>`}
function citations(keys){
 return `<div class="refs">${keys.split(' ').map(key=>{
 const [title,detail,url]=sources[key]
 return `<a href="${url}" target="_blank" rel="noopener noreferrer"><span>${title}<small>${detail}</small></span>${ico('ExternalLink',16)}</a>`
 }).join('')}</div>`
}

// 仅调整展示顺序，收藏仍使用初次发布的食物编号。
const firstNames=['西兰花','牛奶','牛肉','西柚','无糖豆浆','鸡蛋','酒精饮品','豆腐','三文鱼','核桃','苹果','燕麦']
const priority=f=>firstNames.includes(f.name)?firstNames.indexOf(f.name):firstNames.length
const list=foods.slice().sort((a,b)=>priority(a)-priority(b))
let saved=new Set()
try{ saved=new Set(JSON.parse(localStorage.getItem('shiban.saved')||'[]')) }catch{}
let grade=-1, favorites=false
const isSaved=f=>saved.has('f'+f.id)
const counts=grades.map((_,g)=>foods.filter(f=>f.grade===g).length)
$('#bar').innerHTML=`<div class="logo">${logo}</div><button class="pocket" data-act="pocket">正在保存</button>
<button class="guide" data-act="guide">${ico('BookOpen',16)}分级说明</button>`
app.innerHTML=`<section class="hero"><div><h1>食物分级</h1><p>乳腺癌日常饮食参考</p></div><img src="produce.webp" alt=""></section>
<div class="tools"><form id="find" role="search">${ico('Search',22)}<input aria-label="搜索食物或药名" type="search" placeholder="搜索食物或药名，如豆浆、来曲唑" autocomplete="off" enterkeyhint="search">
<button type="button" id="clear" data-act="clear" aria-label="清空搜索" hidden>${ico('X',19)}</button></form></div>
<div class="grades" role="group" aria-label="按食用分级筛选">${grades.map(([title],g)=>`<button class="g${g}" data-act="grade" data-val="${g}" aria-pressed="false">${gradeIcon(g)}<b>${title}</b><span>${counts[g]} 项</span></button>`).join('')}</div>
<div class="toolbar"><label>${ico('ListFilter',18)}<span id="categoryName"></span><select id="category" aria-label="按类别筛选">${['全部分类',...categories].map((t,i)=>`<option value="${i-1}">${t}</option>`).join('')}</select></label>
<button class="favorites" data-act="favorites" aria-pressed="false">${ico('Heart',16)}仅看收藏</button>
<span id="total" role="status"></span></div>
<div id="filters"></div><div id="results"></div>
<footer>分级供日常饮食参考，个人医嘱优先。<br>点击食物可查看适用条件与资料来源。</footer>`
const input=$('#find input'), category=$('#category')
const foodIcons={}
for(const [key,names] of Object.entries({
 "Egg": "鸡蛋 鹌鹑蛋 鸭蛋 咸鸭蛋 溏心蛋",
 "Beef": "牛肉 猪肉 羊肉 未熟肉类 火腿 培根 腊肉 香肠 肉干",
 "Drumstick": "鸡胸肉 鸭肉 火鸡肉 炸鸡",
 "Citrus": "西柚 柚子 甜橙 橘子",
 "Banana": "香蕉",
 "Cherry": "樱桃",
 "Grape": "葡萄",
 "Bean": "豆腐 无糖豆浆 甜豆浆 原味豆干 腐竹 毛豆 鹰嘴豆 豌豆 红豆 绿豆 芸豆 扁豆",
 "Nut": "核桃 腰果 巴旦木 花生 开心果",
 "Candy": "糖果",
 "CakeSlice": "蛋糕",
 "IceCreamBowl": "冰淇淋",
 "CupSoda": "含糖奶茶 含糖饮料 加糖果汁 未杀菌果汁",
 "Shell": "熟贝类",
 "Shrimp": "虾仁 生腌海鲜",
 "Sprout": "熟豆芽 生豆芽 西兰花 菜花",
 "Pill": "高剂量维生素 草本保健品 大豆异黄酮",
 "Wine": "酒精饮品",
 "Leaf": "茶水 菠菜 生菜 小青菜 大白菜 芥蓝 卷心菜 空心菜",
 "GlassWater": "白开水"
})){
 for(const name of names.split(' '))foodIcons[name]=key
}
function foodCard(f){
 return `<button class="food" data-act="food" data-val="${f.id}"><span class="symbol c${f.cat}">${ico(foodIcons[f.name]||categoryIcons[f.cat],20)}</span><span class="name">${f.name}${isSaved(f)?ico('Heart',13):''}</span>${tag(f)}${ico('ChevronRight',16)}</button>`
}
function results(){
 const q=input.value.trim().replace(/\s/g,'').toLowerCase()
 $('#clear').hidden=!input.value
 document.querySelectorAll('.grades button').forEach((el,i)=>el.setAttribute('aria-pressed',i===grade))
 $('.favorites').setAttribute('aria-pressed',favorites)
 $('#categoryName').textContent=category.selectedOptions[0].text
 const cat=Number(category.value)
 const matched=list.filter(f=>[f.name,...f.aliases].some(x=>x.toLowerCase().includes(q)))
 const found=matched.filter(f=>(grade<0||f.grade===grade)&&(cat<0||f.cat===cat)&&(!favorites||isSaved(f)))
 if(q)found.sort((a,b)=>Number(b.name===q)-Number(a.name===q)||Number(b.name.includes(q))-Number(a.name.includes(q)))
 const drug=q && meds.trim().split(' ').includes(q)
 const obscured=q && matched.some(f=>f.grade===3&&!found.includes(f))
 const filtered=cat>=0||grade>=0||favorites
 const hint=drug?'用药相关条目仅供核对。请带完整药单咨询药师，勿自行停药或调整服药时间。':grade>=0?grades[grade][1]:''
 $('#total').textContent=`共 ${found.length} 项`
 $('#filters').innerHTML=`${filtered||hint?`<div class="hint"><span>${hint||'已筛选'}</span>${filtered?'<button data-act="unfilter">清除筛选</button>':''}</div>`:''}
 ${obscured?'<div class="warning" role="alert">当前筛选隐藏了部分避免项。<button data-act="unfilter">查看全部匹配</button></div>':''}`
 const emptyFavorites=favorites&&!foods.some(isSaved)
 $('#results').innerHTML=found.length?`<div class="foodgrid">${found.map(foodCard).join('')}</div>`:
 `<div class="empty"><h2>${emptyFavorites?'还没有收藏食物':'没有找到匹配项'}</h2><p>${emptyFavorites?'点开食物详情，轻点爱心即可收藏。':'未收录不代表可以放心吃。用药限制请咨询药师。'}</p><button class="primary" data-act="reset">查看全部食物</button></div>`
}
function guide(){
 return `<p>四档建议由食伴根据公开资料整理，指南未对每种食物逐项评级。请以个人医嘱为准，避开过敏食物。</p>
 ${grades.map(([title,desc],g)=>`<div class="explain"><span class="tag g${g}">${gradeIcon(g)}${title}</span><span>${desc}</span></div>`).join('')}
 <details><summary>分级参考资料</summary>${citations('ws cn acs')}</details>`
}
function foodDetail(id){
 const f=foods[id]
 return `<div class="top">${tag(f)}<button class="heart" data-act="save" data-val="${id}" aria-pressed="${isSaved(f)}">${ico('Heart',18)}<span>${isSaved(f)?'已收藏':'收藏'}</span></button></div>
 <p id="saveStatus" role="status"></p><h3>分级依据</h3><p>${f.why}</p><h3>食用提示</h3><p>${f.how}</p>
 <details><summary>参考资料</summary>${citations(f.refs)}</details><p class="fine">仅供日常饮食参考，请以个人医嘱为准。</p>`
}
function openSheet(view,id){
 dialog.dataset.view=view
 const title=view==='food'?foods[id].name:view==='guide'?'分级说明':'离线使用'
 const content=view==='food'?foodDetail(id):view==='guide'?guide():`<div id="pocketContent">${pocketGuide()}</div>`
 dialog.innerHTML=`<div class="sheethead"><h2 id="dialogTitle">${title}</h2><button data-act="close" aria-label="关闭">${ico('X')}</button></div>${content}`
 dialog.showModal()
 dialog.scrollTop=0
}
function changeSaved(btn,id){
 const key='f'+id
 if(saved.has(key))saved.delete(key)
 else saved.add(key)
 const active=saved.has(key)
 btn.setAttribute('aria-pressed',active)
 btn.querySelector('span').textContent=active?'已收藏':'收藏'
 try{localStorage.setItem('shiban.saved',JSON.stringify([...saved]))}
 catch{$('#saveStatus').textContent='无法写入手机储存，本次更改仅当前页面有效。'}
 results()
}
function showList(){
 const top=$('.tools').offsetHeight
 if($('.hero').getBoundingClientRect().bottom<0)window.scrollTo(0,Math.max(0,$('.grades').getBoundingClientRect().top+scrollY-top))
 results()
}
input.addEventListener('input',showList)
$('#find').addEventListener('submit',e=>{e.preventDefault();input.blur();showList()})
category.addEventListener('change',results)
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-act]')
 if(!button)return
 const act=button.dataset.act, id=Number(button.dataset.val)
 switch(act){
  case 'close':dialog.close();break
  case 'food':case 'pocket':case 'guide':openSheet(act,id);break
  case 'retry':prepareOffline();break
  case 'save':changeSaved(button,id);break
  case 'grade':grade=grade===id?-1:id;results();break
  case 'favorites':favorites=!favorites;results();break
  case 'clear':input.value='';input.focus();showList();break
  case 'reset':case 'unfilter':
   if(act==='reset')input.value=''
   grade=-1;category.value='-1';favorites=false;showList();break
 }
})
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dialog.close()
})
results()
