export const INITIAL_FARMER = {
  name: 'Ramesh Patil',
  village: 'Nashik, Maharashtra',
  farmArea: '2.5 Acres',
  season: 'Rabi / Winter',
  cropName: 'Tomato (Plot A)',
  isSignedIn: false,
};

export const SAMPLE_CROPS = [
  { id: 'tomato', en: 'Tomato (Plot A)', hi: 'टमाटर (प्लॉट A)', targetMoisture: '40–65%' },
  { id: 'wheat', en: 'Wheat (Plot B)', hi: 'गेहूं (प्लॉट B)', targetMoisture: '35–55%' },
  { id: 'onion', en: 'Onion (Plot C)', hi: 'प्याज (प्लॉट C)', targetMoisture: '45–60%' },
];

export const WEEKLY_MOISTURE_TREND = [
  { dayEn: 'Mon', dayHi: 'सोम', value: 58 },
  { dayEn: 'Tue', dayHi: 'मंगल', value: 52 },
  { dayEn: 'Wed', dayHi: 'बुध', value: 47 },
  { dayEn: 'Thu', dayHi: 'गुरु', value: 39 },
  { dayEn: 'Fri', dayHi: 'शुक्र', value: 32 },
  { dayEn: 'Sat', dayHi: 'शनि', value: 48 },
  { dayEn: 'Sun', dayHi: 'रवि', value: 45 },
];

export const WEEKLY_WATER_SAVINGS = [
  { dayEn: 'Mon', dayHi: 'सोम', liters: 140 },
  { dayEn: 'Tue', dayHi: 'मंगल', liters: 165 },
  { dayEn: 'Wed', dayHi: 'बुध', liters: 180 },
  { dayEn: 'Thu', dayHi: 'गुरु', liters: 120 },
  { dayEn: 'Fri', dayHi: 'शुक्र', liters: 95 },
  { dayEn: 'Sat', dayHi: 'शनि', liters: 210 },
  { dayEn: 'Sun', dayHi: 'रवि', liters: 175 },
];

export const INITIAL_SCANS = [
  {
    id: 'scan-1',
    cropEn: 'Tomato Leaf',
    cropHi: 'टमाटर की पत्ती',
    statusEn: 'Sample Demo: Early Blight Risk',
    statusHi: 'सैंपल डेमो: अर्ली ब्लाइट संकेत',
    severity: 'warning',
    dateEn: 'Today, 9:15 AM',
    dateHi: 'आज, सुबह 9:15',
    image: '/images/sample-leaf-blight.jpg',
  },
  {
    id: 'scan-2',
    cropEn: 'Wheat Leaf',
    cropHi: 'गेहूं की पत्ती',
    statusEn: 'Sample Demo: Healthy Foliage',
    statusHi: 'सैंपल डेमो: स्वस्थ पत्तियां',
    severity: 'healthy',
    dateEn: 'Yesterday, 4:30 PM',
    dateHi: 'कल, शाम 4:30',
    image: '/images/sample-leaf-healthy.jpg',
  },
];

export const SAMPLE_DISEASE_PROFILES = {
  blight: {
    id: 'blight',
    statusEn: 'Sample Demonstration — Possible Leaf Spot / Early Blight Pattern',
    statusHi: 'सैंपल डेमो — संभावित पत्ती धब्बा / अर्ली ब्लाइट पैटर्न',
    diseaseNameEn: 'Early Blight (Sample Demo Example)',
    diseaseNameHi: 'अर्ली ब्लाइट / अगेती झुलसा (सैंपल डेमो उदाहरण)',
    symptomsEn: [
      'Small dark-brown spots with ring patterns on older lower leaves.',
      'Yellowing halo forming around damaged leaf tissue.',
      'Gradual drying of leaf edges if humidity remains high.',
    ],
    symptomsHi: [
      'पुरानी निचली पत्तियों पर गोल घेरे वाले गहरे भूरे धब्बे।',
      'प्रभावित धब्बों के चारों ओर हल्का पीला घेरा बनना।',
      'नमी अधिक रहने पर पत्ती के किनारों का सूखना।',
    ],
    preventionEn: [
      'Remove heavily spotted lower leaves carefully and keep them away from healthy beds.',
      'Avoid splashing water directly onto leaves; water near the root zone in the morning.',
      'Ensure good air spacing between plants and rotate crops each season.',
    ],
    preventionHi: [
      'अधिक धब्बे वाली निचली पत्तियों को सावधानी से हटाकर खेत से दूर रखें।',
      'पत्तियों पर ऊपर से पानी छिड़कने से बचें; सुबह जड़ों के पास सिंचाई करें।',
      'पौधों के बीच हवा के लिए उचित दूरी रखें और फसल चक्र अपनाएं।',
    ],
    nextStepsEn:
      'In a production version with a trained AI model, AgriCare would confirm confidence and match local KVK-approved organic or recommended treatments. Please consult your nearest agriculture officer before spraying.',
    nextStepsHi:
      'प्रशिक्षित AI मॉडल जुड़ने पर AgriCare सटीक पुष्टि और KVK-अनुमोदित उपचार सुझाएगा। किसी भी छिड़काव से पहले अपने नजदीकी कृषि अधिकारी से सलाह अवश्य लें।',
    severity: 'warning',
  },
  healthy: {
    id: 'healthy',
    statusEn: 'Sample Demonstration — Healthy Leaf Appearance',
    statusHi: 'सैंपल डेमो — स्वस्थ पत्ती का स्वरूप',
    diseaseNameEn: 'No Visible Disease Pattern (Sample Demo)',
    diseaseNameHi: 'कोई दृश्य रोग पैटर्न नहीं (सैंपल डेमो)',
    symptomsEn: [
      'Uniform deep-green leaf surface without necrotic spots or curling.',
      'Clean veins and natural morning moisture balance.',
    ],
    symptomsHi: [
      'बिना किसी धब्बे या मुड़ाव के एकसमान हरी पत्ती की सतह।',
      'साफ नसें और संतुलित प्राकृतिक नमी।',
    ],
    preventionEn: [
      'Continue regular weekly leaf checks under morning sunlight.',
      'Maintain balanced soil moisture and compost nutrition.',
    ],
    preventionHi: [
      'सुबह की रोशनी में हर सप्ताह पत्तियों की नियमित जांच जारी रखें।',
      'संतुलित मिट्टी की नमी और जैविक खाद का पोषण बनाए रखें।',
    ],
    nextStepsEn:
      'Keep monitoring soil moisture and inspect lower leaves after rainfall. No treatment action is indicated in this sample demonstration.',
    nextStepsHi:
      'मिट्टी की नमी पर नज़र रखें और बारिश के बाद निचली पत्तियों की जांच करें। इस सैंपल डेमो में किसी उपचार की आवश्यकता नहीं दिखती।',
    severity: 'healthy',
  },
};

export const INITIAL_IRRIGATION_HISTORY = [
  {
    id: 'irr-1',
    dateEn: 'Yesterday, 6:15 AM',
    dateHi: 'कल, सुबह 6:15',
    plotEn: 'Tomato (Plot A)',
    plotHi: 'टमाटर (प्लॉट A)',
    durationEn: '18 mins',
    durationHi: '18 मिनट',
    amountEn: '140 L (Sample)',
    amountHi: '140 ली. (सैंपल)',
    modeEn: 'Scheduled Sample',
    modeHi: 'सैंपल रिकॉर्ड',
  },
  {
    id: 'irr-2',
    dateEn: '3 days ago, 6:30 AM',
    dateHi: '3 दिन पहले, सुबह 6:30',
    plotEn: 'Wheat (Plot B)',
    plotHi: 'गेहूं (प्लॉट B)',
    durationEn: '24 mins',
    durationHi: '24 मिनट',
    amountEn: '190 L (Sample)',
    amountHi: '190 ली. (सैंपल)',
    modeEn: 'Scheduled Sample',
    modeHi: 'सैंपल रिकॉर्ड',
  },
];

export const INITIAL_ALERTS = [
  {
    id: 'alert-moderate-init',
    type: 'info',
    titleEn: 'Your soil moisture is moderate.',
    titleHi: 'आपकी मिट्टी की नमी मध्यम है।',
    descEn: 'Current reading is 45% (Demo). No immediate irrigation is needed.',
    descHi: 'वर्तमान स्तर 45% (डेमो) है। अभी तुरंत सिंचाई की जरूरत नहीं है।',
    timeEn: 'Just now',
    timeHi: 'अभी',
    read: false,
  },
  {
    id: 'alert-inspect',
    type: 'reminder',
    titleEn: 'Reminder: Inspect your crops regularly.',
    titleHi: 'अनुस्मारक: अपनी फसलों की नियमित जांच करें।',
    descEn: 'Check the underside of lower leaves twice a week for early spots or pests.',
    descHi: 'सप्ताह में दो बार निचली पत्तियों के नीचे धब्बों या कीटों की जांच करें।',
    timeEn: '2 hours ago',
    timeHi: '2 घंटे पहले',
    read: false,
  },
  {
    id: 'alert-low-sample',
    type: 'warning',
    titleEn: 'Soil moisture is low. Please check your field.',
    titleHi: 'मिट्टी की नमी कम है। कृपया अपने खेत की जांच करें।',
    descEn: 'Sample alert example: Plot B dropped below 30% during yesterday afternoon heat.',
    descHi: 'सैंपल अलर्ट उदाहरण: कल दोपहर की गर्मी में प्लॉट B की नमी 30% से कम हुई थी।',
    timeEn: 'Yesterday',
    timeHi: 'कल',
    read: true,
  },
  {
    id: 'alert-high-sample',
    type: 'danger',
    titleEn: 'Soil moisture is high. Check drainage.',
    titleHi: 'मिट्टी की नमी अधिक है। जल निकासी की जांच करें।',
    descEn: 'Sample alert example: After heavy rain, ensure excess water drains away from roots.',
    descHi: 'सैंपल अलर्ट उदाहरण: तेज बारिश के बाद जड़ों के पास से अतिरिक्त पानी बाहर निकालें।',
    timeEn: '3 days ago',
    timeHi: '3 दिन पहले',
    read: true,
  },
];

export const FARMING_TIPS = [
  {
    id: 'tip-1',
    category: 'crop-care',
    catEn: 'Crop Care Tips',
    catHi: 'फसल देखभाल टिप्स',
    titleEn: 'Inspect Lower Leaves Early Morning',
    titleHi: 'सुबह जल्दी निचली पत्तियों की जांच करें',
    summaryEn:
      'Walk through your field early in the morning when pests are calm and leaf spots are easy to see in soft sunlight.',
    summaryHi:
      'सुबह की हल्की धूप में खेत का चक्कर लगाएं, तब कीट शांत रहते हैं और पत्तियों के धब्बे साफ दिखते हैं।',
    stepsEn: ['Check 5–10 plants per row', 'Look under leaves for eggs or spots', 'Remove dry damaged leaves'],
    stepsHi: ['हर कतार में 5–10 पौधे देखें', 'पत्ती के नीचे अंडे या धब्बे जांचें', 'सूखी खराब पत्तियां हटा दें'],
  },
  {
    id: 'tip-2',
    category: 'water-management',
    catEn: 'Water Management',
    catHi: 'जल प्रबंधन',
    titleEn: 'Water Roots, Not Leaves',
    titleHi: 'पत्तियों पर नहीं, जड़ों के पास पानी दें',
    summaryEn:
      'Drip lines or targeted watering near the base saves up to 40% water and keeps leaves dry, lowering fungal risk.',
    summaryHi:
      'ड्रिप सिंचाई या जड़ के पास पानी देने से 40% तक पानी बचता है और पत्तियां सूखी रहने से फफूंद का खतरा घटता है।',
    stepsEn: ['Prefer 5 AM – 8 AM watering', 'Avoid midday evaporation', 'Check 5 cm soil depth before watering'],
    stepsHi: ['सुबह 5 से 8 बजे सिंचाई करें', 'दोपहर की तेज धूप में पानी न दें', 'पहले 5 सेमी नीचे नमी जांचें'],
  },
  {
    id: 'tip-3',
    category: 'disease-prevention',
    catEn: 'Disease Prevention',
    catHi: 'रोग की रोकथाम',
    titleEn: 'Keep Spacing Clean & Airy',
    titleHi: 'पौधों के बीच हवा और सफाई रखें',
    summaryEn:
      'Crowded plants trap humidity after rain or dew. Proper row spacing lets sunlight dry leaves naturally.',
    summaryHi:
      'घने पौधों में नमी फंसती है। कतारों के बीच सही दूरी रखने से धूप और हवा से पत्तियां जल्दी सूखती हैं।',
    stepsEn: ['Clear weeds around crop base', 'Do not compost diseased leaves', 'Clean pruning tools after use'],
    stepsHi: ['फसल के पास खरपतवार हटाएं', 'रोगग्रस्त पत्तियां खाद में न डालें', 'उपकरण उपयोग के बाद साफ करें'],
  },
  {
    id: 'tip-4',
    category: 'soil-health',
    catEn: 'Soil Health',
    catHi: 'मिट्टी का स्वास्थ्य',
    titleEn: 'Feed Soil with Compost & Mulch',
    titleHi: 'कम्पोस्ट और मल्च से मिट्टी को पोषण दें',
    summaryEn:
      'Well-rotted farmyard manure or vermicompost improves soil structure so it holds moisture longer during dry spells.',
    summaryHi:
      'सड़ी गोबर खाद या केंचुआ खाद मिट्टी की जल-धारण क्षमता बढ़ाती है जिससे सूखे दिनों में भी नमी बनी रहती है।',
    stepsEn: ['Apply organic compost before sowing', 'Cover topsoil with straw mulch', 'Test soil pH once a year'],
    stepsHi: ['बुवाई से पहले जैविक खाद मिलाएं', 'ऊपर पुआल या सूखी पत्तियों की मल्च बिछाएं', 'साल में एक बार मिट्टी जांच कराएं'],
  },
  {
    id: 'tip-5',
    category: 'sustainable',
    catEn: 'Sustainable Agriculture',
    catHi: 'टिकाऊ कृषि',
    titleEn: 'Rotate Crops Every Season',
    titleHi: 'हर मौसम में फसल चक्र अपनाएं',
    summaryEn:
      'Growing legumes like moong or chickpea after cereals naturally restores nitrogen and breaks pest cycles.',
    summaryHi:
      'अनाज के बाद मूंग या चना जैसी दलहनी फसल लगाने से मिट्टी में प्राकृतिक नाइट्रोजन बढ़ती है और कीट चक्र टूटता है।',
    stepsEn: ['Alternate cereal and legume crops', 'Plant marigold borders to deter pests', 'Collect rainwater in farm ponds'],
    stepsHi: ['अनाज और दलहन बारी-बारी उगाएं', 'मेड़ पर गेंदे के फूल लगाएं', 'खेत तालाब में वर्षा जल सहेजें'],
  },
  {
    id: 'tip-6',
    category: 'seasonal',
    catEn: 'Seasonal Farming Guidance',
    catHi: 'मौसमी खेती मार्गदर्शन',
    titleEn: 'Plan Kharif, Rabi & Zaid Wisely',
    titleHi: 'खरीफ, रबी और जायद की सही योजना',
    summaryEn:
      'Match seed varieties to local rainfall and temperature windows so crops avoid extreme heat or waterlogging.',
    summaryHi:
      'स्थानीय बारिश और तापमान के अनुसार बीज चुनें ताकि फसल अत्यधिक गर्मी या जलभराव से बची रहे।',
    stepsEn: [
      'Kharif (Jun–Oct): Prepare raised drainage beds',
      'Rabi (Nov–Mar): Mulch to protect against cold & dry winds',
      'Zaid (Apr–Jun): Choose short-duration heat-tolerant crops',
    ],
    stepsHi: [
      'खरीफ (जून–अक्टूबर): जल निकासी के लिए मेड़ बनाएं',
      'रबी (नवंबर–मार्च): ठंडी हवा व नमी बचाव हेतु मल्चिंग करें',
      'जायद (अप्रैल–जून): कम अवधि की गर्मी-सहनशील फसलें चुनें',
    ],
  },
];
