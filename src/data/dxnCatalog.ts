export type ProductCategory =
  | 'all'
  | 'supplements'
  | 'beverages'
  | 'skincare'
  | 'personal';

export type WellnessGoal =
  | 'all'
  | 'immunity'
  | 'energy'
  | 'beauty'
  | 'digestion'
  | 'daily';

export interface DXNProduct {
  id: string;
  nameAr: string;
  nameEn: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabelAr: string;
  goals: Exclude<WellnessGoal, 'all'>[];
  shortBenefit: string;
  description: string;
  ingredients: string[];
  usageGuide: string;
  packageSize: string;
  memberDiscountNote: string;
  imageUrl: string;
  featured?: boolean;
}

export const WHATSAPP_CONSULT_URL = 'https://wa.me/96896381706';
export const WHATSAPP_PHONE_DISPLAY = '+968 9638 1706';
export const OFFICIAL_LOGO_PATH = '/assets/aistudio/logo_5ebcf5e0.jpg';

export const CATEGORY_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'جميع المنتجات' },
  { id: 'supplements', label: 'المكملات الغذائية' },
  { id: 'beverages', label: 'المشروبات والأغذية الصحية' },
  { id: 'skincare', label: 'العناية بالبشرة والتجميل' },
  { id: 'personal', label: 'العناية الشخصية' },
];

export const GOAL_FILTERS: { id: WellnessGoal; label: string }[] = [
  { id: 'all', label: 'كل الأهداف الصحية' },
  { id: 'immunity', label: 'المناعة والتنقية' },
  { id: 'energy', label: 'الطاقة والتركيز' },
  { id: 'beauty', label: 'نضارة البشرة والشباب' },
  { id: 'digestion', label: 'الهضم والرشاقة' },
  { id: 'daily', label: 'الاستهلاك اليومي والأسرة' },
];

export const DXN_PRODUCTS: DXNProduct[] = [
  // ==================== 1. المكملات الغذائية ====================
  {
    id: 'poria-s-powder',
    nameAr: 'بودرة فطر بوريا إس العضوي',
    nameEn: 'DXN Poria S Powder',
    category: 'supplements',
    categoryLabelAr: 'المكملات الغذائية',
    goals: ['digestion', 'immunity'],
    shortBenefit: 'مكمل نباتي لطيف لدعم توازن السوائل وصحة الهضم والهدوء الداخلي',
    description:
      'مسحوق نقي من فطر البوريا (Poria cocos) المعروف في الطب الطبيعي بدعمه لراحة المعدة، توازن سوائل الجسم، وتعزيز الاسترخاء والنوم المريح.',
    ingredients: ['خلاصة مسحوق فطر البوريا النقي 100%', 'خالٍ من الإضافات والمواد الحافظة'],
    usageGuide: 'تُذاب ملعقة صغيرة في كوب ماء دافئ أو شاي أعشاب يومياً.',
    packageSize: 'عبوة مسحوق مركّز',
    memberDiscountNote: 'متوفر بسعر الجمهور أو بخصم الأعضاء (~25%) في فروع عُمان',
    imageUrl: '/assets/aistudio/image_46d1015b.png',
    featured: true,
  },
  {
    id: 'cordyceps-powder',
    nameAr: 'مسحوق الكورديسبس النقي (30 جم)',
    nameEn: 'DXN Cordyceps Powder',
    category: 'supplements',
    categoryLabelAr: 'المكملات الغذائية',
    goals: ['energy', 'immunity'],
    shortBenefit: 'يعزز الطاقة الخلوية، القدرة التنفسية، والنشاط البدني اليومي',
    description:
      'مكمل طبيعي فاخر من فطر الكورديسبس الصيني النقي؛ مثالي لرفع كفاءة التنفس، مقاومة الإرهاق البدني، ودعم الحيوية للرياضيين وكبار السن.',
    ingredients: ['100% مسحوق فطر الكورديسبس ساينينسيس العضوي', 'غني بالكورديسيبين الطبيعي'],
    usageGuide: 'نصف ملعقة صغيرة مرة إلى مرتين يومياً مع ماء دافئ أو مشروبك المفضل.',
    packageSize: 'عبوة 30 جم',
    memberDiscountNote: 'متوفر بسعر الجمهور أو بخصم الأعضاء (~25%)',
    imageUrl: '/assets/aistudio/image_28f4f2ec.png',
    featured: true,
  },
  {
    id: 'bee-pollen-granules',
    nameAr: 'حبوب لقاح النحل الطبيعية',
    nameEn: 'DXN Bee Pollen Granules',
    category: 'supplements',
    categoryLabelAr: 'المكملات الغذائية',
    goals: ['energy', 'immunity', 'beauty'],
    shortBenefit: 'غذاء ملكي غني بالفيتامينات والأحماض الأمينية لرفع النشاط والمناعة',
    description:
      'حبوب لقاح نحل طبيعية نقية تُعد مصدراً متكاملاً للبروتينات النباتية والإنزيمات والفيتامينات التي تدعم نشاط الجسم وتجدد الحيوية.',
    ingredients: ['100% حبيبات لقاح النحل الطبيعية المختارة', 'غنية بالفيتامينات والمعادن الطبيعية'],
    usageGuide: 'ملعقة صغيرة صباحاً مباشرة أو ممزوجة مع العسل الطبيعي أو العصير.',
    packageSize: 'عبوة حبيبات طبيعية',
    memberDiscountNote: 'ممتازة للرياضيين والطلبة ودعم النشاط اليومي',
    imageUrl: '/assets/aistudio/image_24b5b098.png',
  },
  {
    id: 'pearl-powder',
    nameAr: 'مسحوق اللؤلؤ الطبيعي',
    nameEn: 'DXN Pearl Powder',
    category: 'supplements',
    categoryLabelAr: 'المكملات الغذائية',
    goals: ['beauty', 'immunity'],
    shortBenefit: 'كنز طبيعي للكالسيوم والأحماض الأمينية لنضارة البشرة وصفائها',
    description:
      'مسحوق لؤلؤ ناعم فائق النقاء؛ يُستخدم داخلياً لدعم الكالسيوم والهدوء، أو يُمزج خارجياً مع الأقنعة الطبيعية لمنح البشرة إشراقة ناعمة وموحّدة.',
    ingredients: ['مسحوق اللؤلؤ الطبيعي النقي 100%', 'أحماض أمينية ومعادن دقيقة قابلة للامتصاص'],
    usageGuide: 'يمكن تناول كمية صغيرة مع الماء الدافئ أو إضافتها لماسك العناية بالبشرة.',
    packageSize: 'عبوة مسحوق ناعم',
    memberDiscountNote: 'سر جمالي عريق للعناية الداخلية والخارجية بالبشرة',
    imageUrl: '/assets/aistudio/image_8a6a9e79.png',
  },
  {
    id: 'mycoveggie-400g',
    nameAr: 'ميكوفيجي للألياف والرشاقة (400 جم)',
    nameEn: 'DXN MycoVeggie',
    category: 'supplements',
    categoryLabelAr: 'المكملات الغذائية',
    goals: ['digestion', 'immunity'],
    shortBenefit: 'خليط نباتي منخفض السعرات لدعم الهضم وتنظيف القولون والشبع الصحي',
    description:
      'مزيج متوازن يجمع بين الألياف الغذائية القابلة للذوبان، الفطور الطبية، الخضروات، الفواكه، والتوابل اللطيفة لمساعدة الجسم على التخلص من الفضلات وتحسين راحة البطن.',
    ingredients: [
      'ألياف السيلليوم، فطر الريشي، عرف الأسد، وطحالب السبيرولينا',
      'خضروات ورقية، أعشاب طبيعية، وشاي أخضر',
    ],
    usageGuide: 'ملعقة واحدة تُمزج فوراً في كوب كبير من الماء أو العصير قبل الوجبة بـ 20 دقيقة.',
    packageSize: 'عبوة 400 جم',
    memberDiscountNote: 'مثالي لبرامج العناية بالوزن وصحة القولون',
    imageUrl: '/assets/aistudio/image_80205e60.png',
    featured: true,
  },
  {
    id: 'ros-l-powder',
    nameAr: 'مسحوق الروسيل العضوي (30 جم)',
    nameEn: 'DXN Ros L Powder',
    category: 'supplements',
    categoryLabelAr: 'المكملات الغذائية',
    goals: ['immunity', 'beauty'],
    shortBenefit: 'خلاصة كركديه مركّزة غنية بفيتامين C ومضادات الأكسدة للانتعاش والنضارة',
    description:
      'بودرة نقية من زهور الكركديه المختارة؛ سريعة الذوبان لتمنحكِ دعماً فورياً بالمضادات الطبيعية للأكسدة وفيتامين C في أي وقت.',
    ingredients: ['خلاصة زهور الروسيل (الكركديه) المجففة نقية 100%'],
    usageGuide: 'تُذاب نصف ملعقة في كوب ماء بارد أو فاتر مع إمكانية إضافة العسل.',
    packageSize: 'عبوة 30 جم',
    memberDiscountNote: 'متوفر بخصم الأعضاء (~25%) في سلطنة عُمان',
    imageUrl: '/assets/aistudio/image_b5b81bcb.png',
  },

  // ==================== 2. المشروبات والأغذية الصحية ====================
  {
    id: 'lingzhi-black-coffee',
    nameAr: 'قهوة لينجزي السوداء (2 في 1)',
    nameEn: 'DXN Lingzhi Black Coffee',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'energy', 'digestion'],
    shortBenefit: 'قهوة فاخرة خالية من السكر مع خلاصة الجانوديرما لنشاط بلا حموضة',
    description:
      'البديل الصحي الأول لعشاق القهوة السوداء؛ ممزوجة بأجود حبوب القهوة مع خلاصة فطر الريشي لتمنحكِ تركيزاً متوازناً ولطفاً على المعدة دون سكر مضاف.',
    ingredients: ['قهوة سريعة الذوبان فاخرة', 'خلاصة فطر الجانوديرما العضوي', 'خالية من السكر'],
    usageGuide: 'يُفرغ الظرف في كوب ماء ساخن؛ ويمكن تناولها ساخنة أو مثلجة.',
    packageSize: '20 ظرفاً × 4.5 جم',
    memberDiscountNote: 'الأكثر طلباً في سلطنة عُمان والخليج',
    imageUrl: '/assets/aistudio/image_d6606e65.png',
    featured: true,
  },
  {
    id: 'lingzhi-coffee-3in1',
    nameAr: 'قهوة لينجزي بالكريمة (3 في 1)',
    nameEn: 'DXN Lingzhi Coffee 3 in 1',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'energy'],
    shortBenefit: 'مذاق كريمي غني بنكهة الكابتشينو مع كريمة نباتية وفطر الريشي',
    description:
      'تجمع بين المذاق الكريمي السلس وفوائد الجانوديرما؛ منخفضة الكافيين ولطيفة على الجهاز الهضمي لضيافتكِ اليومية الراقية.',
    ingredients: ['قهوة طبيعية محمصة', 'كريمة نباتية وخلاصة الجانوديرما', 'سكر قصب خفيف'],
    usageGuide: 'يُمزج ظرف واحد مع 150 مل من الماء الساخن ويُحرك جيداً.',
    packageSize: '20 ظرفاً × 21 جم',
    memberDiscountNote: 'خيار مثالي لضيافة المجالس والعمل',
    imageUrl: '/assets/aistudio/image_baaa92f4.png',
  },
  {
    id: 'cordyceps-coffee-3in1',
    nameAr: 'قهوة كورديسبس بالكريمة (3 في 1)',
    nameEn: 'DXN Cordyceps Coffee 3 in 1',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['energy', 'daily'],
    shortBenefit: 'قهوة كريمية فاخرة معززة بخلاصة فطر الكورديسبس للنشاط والتحمل',
    description:
      'مزيج فريد بين القهوة العطرية الفاخرة وخلاصة الكورديسبس لتجديد النشاط الذهني والبدني بسلاسة طوال ساعات العمل.',
    ingredients: ['قهوة فاخرة، كريمة نباتية', 'خلاصة فطر الكورديسبس العضوي'],
    usageGuide: 'يُفرغ ظرف في كوب ماء ساخن ويُستمتع به صباحاً أو قبل المهام الذهنية.',
    packageSize: '20 ظرفاً × 21 جم',
    memberDiscountNote: 'متوفر بسعر الجمهور أو بسعر العضوية المخفض',
    imageUrl: '/assets/aistudio/image_9f9194af.png',
  },
  {
    id: 'cocozhi',
    nameAr: 'مشروب كوكوزي بالشوكولاتة والريشي',
    nameEn: 'DXN Cocozhi',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'energy', 'immunity'],
    shortBenefit: 'كاكاو فاخر مغذٍّ بالجانوديرما لدعم التركيز والمناعة للكبار والأطفال',
    description:
      'مزيج شهي من أجود حبوب الكاكاو الفاخر وخلاصة جذور الجانوديرما؛ يدعم طاقة الأطفال الدراسية ونشاط الكبار ببديل طبيعي آمن.',
    ingredients: ['مسحوق الكاكاو الفاخر', 'خلاصة الجانوديرما', 'مستخلص الشعير وكريمة نباتية'],
    usageGuide: 'يُذاب ظرف في كوب ماء ساخن أو حليب دافئ، ويُقدم ساخناً أو بارداً.',
    packageSize: '20 ظرفاً × 32 جم',
    memberDiscountNote: 'محبوب الأمهات والأطفال في كل منزل',
    imageUrl: '/assets/aistudio/image_1b213a13.png',
    featured: true,
  },
  {
    id: 'cocozhi-neo',
    nameAr: 'كوكوزي نيو (0% سكر مضاف)',
    nameEn: 'DXN Cocozhi Neo 0% Sugar',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'digestion', 'energy'],
    shortBenefit: 'كاكاو نقي بالجانوديرما بدون سكر مضاف لمتّبعي الأنظمة الصحية',
    description:
      'نسخة مخصصة لمحبي الشوكولاتة الساخنة الباحثين عن خيار خالٍ تماماً من السكر المضاف مع كامل فوائد الكاكاو والجانوديرما.',
    ingredients: ['كاكاو طبيعي نقي، خلاصة الجانوديرما', 'خالي تماماً من السكر المضاف (0% Sugar)'],
    usageGuide: 'يُحضر ظرف واحد في كوب ماء ساخن كمشروب مسائي أو صباحي خفيف.',
    packageSize: '20 ظرفاً × 24 جم',
    memberDiscountNote: 'مناسب لأنظمة الحمية وتقليل السكريات',
    imageUrl: '/assets/aistudio/image_6cc3fb42.png',
  },
  {
    id: 'lemonzhi',
    nameAr: 'شراب ليمونزي بالليمون والريشي',
    nameEn: 'DXN Lemonzhi',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'digestion', 'energy'],
    shortBenefit: 'شاي مثلج أو دافئ بنكهة الليمون المنعش وخلاصة الجانوديرما',
    description:
      'مشروب حيوي يروي العطش ويمنحكِ انتعاشاً فورياً بفضل مزيج الليمون الطبيعي وأوراق الشاي وخلاصة فطر الريشي؛ بديل صحي رائع للمشروبات الغازية.',
    ingredients: ['مسحوق الليمون الطبيعي', 'خلاصة الشاي وفطر الجانوديرما'],
    usageGuide: 'يُحضر بارداً مع الثلج والنعناع للانتعاش، أو دافئاً للاسترخاء.',
    packageSize: '20 ظرفاً × 22 جم',
    memberDiscountNote: 'مشروب الانتعاش المثالي في أجواء الخليج',
    imageUrl: '/assets/aistudio/image_339fc95c.png',
  },
  {
    id: 'roselle-juice',
    nameAr: 'عصير روسيل الطبيعي (الكركديه)',
    nameEn: 'DXN Roselle Botanical Juice',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['immunity', 'beauty', 'daily'],
    shortBenefit: 'شراب كركديه طبيعي غني بفيتامين C ومضادات الأكسدة لنضارة الجسم',
    description:
      'مستخلص نقي من بتلات الكركديه المختارة؛ يساعد على ترطيب الجسم، دعم صحة البشرة، وتزويد العائلة بمشروب لذيذ غني بفيتامين C.',
    ingredients: ['خلاصة زهور الكركديه الطبيعية', 'مصدر طبيعي لفيتامين C والأنثوسيانين'],
    usageGuide: 'يُخفف مقدار ملعقتين في كوب ماء بارد مع مكعبات الثلج.',
    packageSize: 'زجاجة 285 مل',
    memberDiscountNote: 'خيار عائلي منعش ومحبوب للجميع',
    imageUrl: '/assets/aistudio/image_c3707664.png',
  },
  {
    id: 'cordyceps-cereal',
    nameAr: 'حبوب الشوفان الغذائية بالكورديسبس',
    nameEn: 'DXN Cordyceps Cereal',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'energy', 'digestion'],
    shortBenefit: 'وجبة فطور مشبعة من الشوفان الكامل والقمح المدعمة بفطر الكورديسبس',
    description:
      'إفطار سريع التحضير ومتوازن غذائياً؛ يمنحكِ أليافاً طبيعية وطاقة ممتدة لساعات طويلة بفضل الجمع بين الشوفان والكورديسبس.',
    ingredients: ['حبوب شوفان وقمح عالية الجودة', 'خلاصة فطر الكورديسبس وكريمة نباتية'],
    usageGuide: 'يُفرغ الظرف في وعاء ويُضاف إليه ماء ساخن ويُترك لدقيقتين قبل التناول.',
    packageSize: '20 ظرفاً',
    memberDiscountNote: 'إفطار عملي وصحي للموظفات والطلبة',
    imageUrl: '/assets/aistudio/image_e1add78f.png',
  },
  {
    id: 'ganoodle-tom-yam',
    nameAr: 'معكرونة جانودل بنكهة توم يام',
    nameEn: 'DXN Ganoodle Tom Yam Flavour',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'digestion'],
    shortBenefit: 'نودلز صحية مدعمة بالجانوديرما وخالية من الألوان الصناعية',
    description:
      'وجبة سريعة محضّرة بأسلوب صحي مدعّم بخلاصة فطر الجانوديرما مع توابل توم يام العطرية لتستمتعي بوجبة خفيفة شهية ومطمئنة.',
    ingredients: ['دقيق قمح مدعم بخلاصة الجانوديرما لوسيدوم', 'بهارات توم يام الطبيعية'],
    usageGuide: 'تُطهى في ماء مغلي لمدة 3-4 دقائق مع إضافة كيس التوابل الطبيعي.',
    packageSize: 'عبوة 4 مغلفات × 86 جم',
    memberDiscountNote: 'بديل صحي للنودلز التقليدية في الأسرة',
    imageUrl: '/assets/aistudio/image_0ef33168.png',
  },
  {
    id: 'pineapple-jam',
    nameAr: 'مربى الأناناس بالجانوديرما',
    nameEn: 'DXN Pineapple Jam with Ganoderma',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'digestion'],
    shortBenefit: 'مربى أناناس طبيعي شهي معزّز بفطر الريشي لوجبة إفطار فاخرة',
    description:
      'مربى فاكهة الأناناس الغنية بالنكهة الاستوائية مع لمسة الجانوديرما الصحية؛ خيار لذيذ مع التوست أو الفطائر الصباحية للأسرة.',
    ingredients: ['قطع وخلاصة فاكهة الأناناس', 'خلاصة فطر الجانوديرما'],
    usageGuide: 'يُدهن على الخبز المحمص أو يُستخدم في تحضير الحلويات الصحية.',
    packageSize: 'عبوة زجاجية',
    memberDiscountNote: 'إضافة محبوبة على مائدة الإفطار العائلية',
    imageUrl: '/assets/aistudio/image_54721f03.png',
  },
  {
    id: 'virgin-coconut-oil',
    nameAr: 'زيت جوز الهند العضوي البكر',
    nameEn: 'DXN Natural Organic Virgin Coconut Oil',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'beauty', 'digestion'],
    shortBenefit: 'زيت عضوي معصور على البارد 100% للطبخ الصحي وترطيب الشعر والبشرة',
    description:
      'زيت جوز هند بكر نقي وغير مكرر؛ غني بالأحماض الدهنية متوسطة السلسلة المفيدة للطاقة والهضم، كما يُعد مرطباً مثالياً للشعر والبشرة.',
    ingredients: ['100% زيت جوز الهند العضوي البكر المعصور على البارد'],
    usageGuide: 'ملعقة صغيرة مع القهوة أو للطهي الصحي، أو موضعياً لترطيب الشعر والجسم.',
    packageSize: 'عبوة زجاجية بكر',
    memberDiscountNote: 'منتج متعدد الاستخدامات لا غنى عنه في البيت',
    imageUrl: '/assets/aistudio/image_cecbdd12.png',
  },
  {
    id: 'zhi-mint-plus',
    nameAr: 'حلوى النعناع زي منت بلس',
    nameEn: 'DXN Zhi Mint Plus (Sugar Free)',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily', 'immunity'],
    shortBenefit: 'انتعاش فوري للنفس وتهدئة لطيفة للحلق بدون سكر مع الجانوديرما',
    description:
      'أقراص نعناع باردة خالية من السكر ومطعّمة بخلاصة فطر الجانوديرما وزيت النعناع الطبيعي؛ تمنحكِ نفساً منعشاً وراحة للحلق أثناء اليوم.',
    ingredients: ['خلاصة الجانوديرما', 'زيت النعناع المنعش، خالية من السكر'],
    usageGuide: 'قرص عند الحاجة لإنعاش الفم أو تهدئة الحلق.',
    packageSize: 'علبة تحتوي على 12 مغلفاً',
    memberDiscountNote: 'مناسبة لحقيبة اليد والسيارة والعمل',
    imageUrl: '/assets/aistudio/image_cf3ca033.png',
  },
  {
    id: 'fine-white-sugar',
    nameAr: 'أصابع السكر الأبيض الناعم DXN',
    nameEn: 'DXN Fine White Sugar Sachets',
    category: 'beverages',
    categoryLabelAr: 'المشروبات والأغذية الصحية',
    goals: ['daily'],
    shortBenefit: 'عبوات سكر فردية نقية ومغلفة بعناية لتقديم الضيافة اليومية',
    description:
      'سكر أبيض ناعم في أظرف فردية أنيقة ومغلفة صحياً لتسهيل تقديم القهوة والشاي بأعلى معايير النظافة والترتيب.',
    ingredients: ['سكر أبيض ناعم نقي في عبوات فردية محكمة'],
    usageGuide: 'ظرف واحد أو حسب الرغبة للتحلية مع المشروبات الساخنة والضيافة.',
    packageSize: 'علبة 30 ظرفاً × 5 جم',
    memberDiscountNote: 'مثالية للمكاتب وضيافة المناسبات',
    imageUrl: '/assets/aistudio/image_97d1da1d.png',
  },

  // ==================== 3. العناية بالبشرة والتجميل ====================
  {
    id: 'ganozhi-micro-emulsion',
    nameAr: 'مستحلب جانوزي المرطب للبشرة',
    nameEn: 'DXN Ganozhi Moisturizing Micro Emulsion',
    category: 'skincare',
    categoryLabelAr: 'العناية بالبشرة والتجميل',
    goals: ['beauty'],
    shortBenefit: 'ترطيب عميق وخفيف يتغلغل سريعاً ليمنح البشرة نعومة ومرونة فائقة',
    description:
      'مستحلب فاخر مطوّر بتقنية الجزيئات الدقيقة؛ غني بخلاصة فطر الجانوديرما وفيتامين E لحماية حاجز البشرة والحفاظ على نضارتها طوال اليوم.',
    ingredients: ['خلاصة الجانوديرما لوسيدوم', 'فيتامين E ومستخلصات نباتية مرطبة'],
    usageGuide: 'يُوزع برفق على بشرة نظيفة صباحاً ومساءً بعد التونر.',
    packageSize: 'عبوة 50 مل',
    memberDiscountNote: 'أساس مثالي لترطيب البشرة قبل المكياج',
    imageUrl: '/assets/aistudio/image_d1666148.png',
    featured: true,
  },
  {
    id: 'oolong-tea-mask',
    nameAr: 'قناع شاي أولونغ الطيني للوجه (90 جم)',
    nameEn: 'DXN Oolong Tea Clay Mask',
    category: 'skincare',
    categoryLabelAr: 'العناية بالبشرة والتجميل',
    goals: ['beauty'],
    shortBenefit: 'قناع طيني لطيف بخلاصة شاي أولونغ لشد المسام وتفتيح وتهدئة البشرة',
    description:
      'ماسك طيني غني بمضادات الأكسدة المستخلصة من شاي أولونغ؛ ينقّي المسام من الشوائب والدهون الزائدة دون أن يسبب جفافاً، ويمنح الوجه إشراقة ناعمة.',
    ingredients: ['طين تجميلي نقي', 'مستخلص شاي أولونغ المرطب والمهدئ'],
    usageGuide: 'تُوضع طبقة متساوية على بشرة نظيفة لمدة 15 دقيقة ثم تُشطف بماء فاتر (مرتين أسبوعياً).',
    packageSize: 'عبوة 90 جم',
    memberDiscountNote: 'مثالي لروتين العناية الأسبوعي بالبشرة',
    imageUrl: '/assets/aistudio/image_df4000ae.png',
  },
  {
    id: 'aloev-lotion',
    nameAr: 'لوشن الألوفيرا لليدين والجسم',
    nameEn: 'DXN Aloe.V Hand & Body Lotion',
    category: 'skincare',
    categoryLabelAr: 'العناية بالبشرة والتجميل',
    goals: ['beauty', 'daily'],
    shortBenefit: 'مرطب يومي غني بالصبار الطبيعي يمنح اليدين والجسم نعومة حريرية',
    description:
      'لوشن خفيف غير دهني يحتوي على خلاصة صبار الألوفيرا النقي؛ يعيد للبشرة الجافة رطوبتها ويحميها من العوامل الجوية طوال اليوم.',
    ingredients: ['خلاصة صبار الألوفيرا العضوي', 'مرطبات نباتية لطيفة على البشرة'],
    usageGuide: 'يُدلك بلطف على اليدين والجسم بعد الاستحمام أو عند الشعور بالجفاف.',
    packageSize: 'عبوة 250 مل',
    memberDiscountNote: 'لطيف وآمن للبشرة الحساسة والاستخدام اليومي',
    imageUrl: '/assets/aistudio/image_48c7ba1a.png',
  },
  {
    id: 'tea-tree-cream',
    nameAr: 'كريم شجرة الشاي (30 جم)',
    nameEn: 'DXN Tea Tree Cream',
    category: 'skincare',
    categoryLabelAr: 'العناية بالبشرة والتجميل',
    goals: ['beauty', 'daily'],
    shortBenefit: 'كريم موضعي نقي سريع الامتصاص لتهدئة تهيج الجلد وحماية البشرة',
    description:
      'كريم علاجي وتجميلي لطيف مصنوع من زيت شجرة الشاي النقي عالي الجودة؛ يُستخدم لتهدئة احمرار البشرة، البثور البسيطة، ولدغات الحشرات.',
    ingredients: ['زيت شجرة الشاي الطبيعي النقي', 'قاعدة كريمية لطيفة سريعة الامتصاص'],
    usageGuide: 'تُوضع كمية صغيرة على المنطقة المستهدفة عند الحاجة.',
    packageSize: 'أنبوب 30 جم',
    memberDiscountNote: 'أساسي في حقيبة الأسرة والإسعافات الطبيعية',
    imageUrl: '/assets/aistudio/image_fd5d122b.png',
  },

  // ==================== 4. العناية الشخصية ====================
  {
    id: 'ganozhi-soap',
    nameAr: 'صابون جانوزي بالجانوديرما',
    nameEn: 'DXN Ganozhi Soap',
    category: 'personal',
    categoryLabelAr: 'العناية الشخصية',
    goals: ['daily', 'beauty'],
    shortBenefit: 'تنظيف لطيف يغذي البشرة بفيتامين E وزيت النخيل وخلاصة الريشي',
    description:
      'صابونة يومية فاخرة تحافظ على الزيوت الطبيعية للبشرة دون التسبب في جفافها؛ تمنح الوجه والجسم نظافة منعشة ونعومة ملحوظة.',
    ingredients: ['خلاصة فطر الجانوديرما', 'زيت النخيل النقي وفيتامين E'],
    usageGuide: 'تُستخدم يومياً للوجه والجسم مع الماء الفاتر.',
    packageSize: 'قطعة 80 جم',
    memberDiscountNote: 'مناسبة لجميع أنواع البشرة وللأطفال',
    imageUrl: '/assets/aistudio/image_ae575539.png',
  },
  {
    id: 'ganozhi-toothpaste',
    nameAr: 'معجون أسنان جانوزي (خالٍ من الفلورايد)',
    nameEn: 'DXN Ganozhi Toothpaste',
    category: 'personal',
    categoryLabelAr: 'العناية الشخصية',
    goals: ['daily', 'immunity'],
    shortBenefit: 'حماية متكاملة للثة والأسنان بخلاصة الريشي والمنثول الطبيعي',
    description:
      'معجون أسنان نباتي خالٍ تماماً من الفلورايد والسكرين والملونات؛ ينظف الأسنان بلطف، يدعم صحة اللثة، ويمنح الفم انتعاشاً صحياً يدوم طويلاً.',
    ingredients: ['خلاصة الجانوديرما عالي الجودة', 'جل غذائي آمن وزيت النعناع الطبيعي'],
    usageGuide: 'يُستخدم مرتين إلى ثلاث مرات يومياً لتنظيف الأسنان واللثة.',
    packageSize: 'عبوة عائلية أو عبوات 40 جم',
    memberDiscountNote: 'المنتج رقم 1 للبدء بتجربة منتجات DXN في كل بيت',
    imageUrl: '/assets/aistudio/image_cfdf005a.png',
    featured: true,
  },
  {
    id: 'ganozhi-travel-kit',
    nameAr: 'طقم السفر جانوزي للعناية الشخصية',
    nameEn: 'DXN Ganozhi Toiletries Travel Kit',
    category: 'personal',
    categoryLabelAr: 'العناية الشخصية',
    goals: ['daily', 'beauty'],
    shortBenefit: 'حقيبة أنيقة تجمع أساسيات العناية بالريشي لترافقكِ في السفر والعمرة',
    description:
      'طقم عملي مكون من عبوات بحجم السفر تضم معجون الأسنان جانوزي، شامبو جانوزي، غسول الجسم، واللوشن المرطب في حقيبة شفافة أنيقة.',
    ingredients: ['مجموعة العناية بالجانوديرما الكاملة بحجم السفر'],
    usageGuide: 'مثالي لحقيبة السفر أو النادي الرياضي أو كهدية عملية راقية.',
    packageSize: 'حقيبة 5 قطع متكاملة',
    memberDiscountNote: 'عملي جداً للرحلات والسفر اليومي',
    imageUrl: '/assets/aistudio/image_8153d526.png',
  },
  {
    id: 'children-toothbrush',
    nameAr: 'فرشاة أسنان DXN اللطيفة للأطفال',
    nameEn: 'DXN Children Toothbrush',
    category: 'personal',
    categoryLabelAr: 'العناية الشخصية',
    goals: ['daily'],
    shortBenefit: 'شعيرات فائقة النعومة ومقبض مريح مصمم لحماية لثة وأسنان الأطفال',
    description:
      'فرشاة أسنان آمنة للأطفال برأس مدمج وشعيرات لطيفة تنظف الأسنان اللبنية والدائمة بكفاءة دون إيذاء اللثة الحساسة.',
    ingredients: ['شعيرات ناعمة طبية آمنة', 'مقبض مريح مانع للانزلاق'],
    usageGuide: 'تُستخدم مع كمية صغيرة من معجون جانوزي الخالي من الفلورايد.',
    packageSize: 'قطعة مفردة مغلفة',
    memberDiscountNote: 'تجربة تفريش ممتعة وآمنة للصغار',
    imageUrl: '/assets/aistudio/image_61a749ff.png',
  },
];
