function safeGetStorage(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function safeSetStorage(key, val) {
  try { localStorage.setItem(key, val); } catch {}
}

// Fallback config (overridden dynamically from /api/config on load)
let OCCASIONS = {
  newyear: {
    emoji: '🎄', ar: 'رأس السنة', en: 'New Year', isFixed: true, fixedDate: '2027-01-01',
    defaultVariant: 'tree_classic', defaultColor: '#2d5a43', defaultMode: 'light',
    variants: [
      { id: 'tree_classic', emoji: '🎄', ar: 'شجرة كلاسيك', en: 'Classic Tree', defaultColor: '#2d5a43' },
      { id: 'tree_snowy', emoji: '❄️', ar: 'شجرة ثلجية', en: 'Snowy Tree', defaultColor: '#3b6ea5' },
      { id: 'snowman', emoji: '⛄', ar: 'رجل ثلج', en: 'Snowman', defaultColor: '#e2e8f0' },
      { id: 'snowglobe', emoji: '🔮', ar: 'كرة ثلجية', en: 'Snow Globe', defaultColor: '#2563eb' }
    ]
  },
  ramadan: {
    emoji: '🏮', ar: 'رمضان كريم', en: 'Ramadan', isFixed: true, fixedDate: '2027-02-08',
    defaultVariant: 'lantern_brass', defaultColor: '#b45309', defaultMode: 'dark',
    variants: [
      { id: 'lantern_brass', emoji: '🏮', ar: 'فانوس نحاس مصري', en: 'Egyptian Brass', defaultColor: '#c28b2c' },
      { id: 'lantern_abuwelad', emoji: '🕌', ar: 'فانوس أبو ولاد', en: 'Abu Welad', defaultColor: '#9f1239' },
      { id: 'lantern_khayamiya', emoji: '🎨', ar: 'فانوس خيامية', en: 'Khayamiya', defaultColor: '#1d4ed8' },
      { id: 'lantern_modern', emoji: '✨', ar: 'فانوس مودرن', en: 'Modern Arabesque', defaultColor: '#6d28d9' }
    ]
  },
  eid_fitr: {
    emoji: '🍪', ar: 'عيد الفطر', en: 'Eid Al-Fitr', isFixed: true, fixedDate: '2027-03-10',
    defaultVariant: 'eid_platter', defaultColor: '#d9a066', defaultMode: 'light',
    variants: [
      { id: 'eid_platter', emoji: '🍽️', ar: 'طبق العيد المشكّل', en: 'Mixed Eid Platter', defaultColor: '#d9a066' },
      { id: 'kahk', emoji: '🥯', ar: 'كحك بالسكر', en: 'Kahk', defaultColor: '#e6c39c' },
      { id: 'biscuit', emoji: '🍪', ar: 'بسكويت العيد', en: 'Eid Biscuits', defaultColor: '#d4954c' },
      { id: 'ghorayeba', emoji: '🤍', ar: 'غريبة بالفستق', en: 'Ghorayeba', defaultColor: '#f5efe6' },
      { id: 'petitfour', emoji: '🍫', ar: 'بيتي فور', en: 'Petit Four', defaultColor: '#78350f' }
    ]
  },
  eid_adha: {
    emoji: '🐑', ar: 'عيد الأضحى', en: 'Eid Al-Adha', isFixed: true, fixedDate: '2027-05-17',
    defaultVariant: 'sheep', defaultColor: '#f8f5ee', defaultMode: 'light',
    variants: [
      { id: 'sheep', emoji: '🐑', ar: 'خروف العيد', en: 'Sheep', defaultColor: '#f8f5ee' },
      { id: 'cow', emoji: '🐄', ar: 'بقرة', en: 'Cow', defaultColor: '#f5f5f4' },
      { id: 'buffalo', emoji: '🐃', ar: 'جاموسة', en: 'Buffalo', defaultColor: '#475569' },
      { id: 'goat', emoji: '🐐', ar: 'معزة', en: 'Goat', defaultColor: '#d6c3a5' },
      { id: 'rabbit', emoji: '🐇', ar: 'أرنب', en: 'Rabbit', defaultColor: '#f1f5f9' }
    ]
  },
  hijri: {
    emoji: '🌙', ar: 'السنة الهجرية', en: 'Hijri New Year', isFixed: true, fixedDate: '2027-06-06',
    defaultVariant: 'crescent_ornate', defaultColor: '#d4af37', defaultMode: 'dark',
    variants: [
      { id: 'crescent_ornate', emoji: '🌙', ar: 'هلال مزخرف', en: 'Ornate Crescent', defaultColor: '#d4af37' },
      { id: 'mosque_dome', emoji: '🕌', ar: 'قبة ومئذنة', en: 'Mosque Dome', defaultColor: '#1e6b52' },
      { id: 'hijri_star', emoji: '⭐', ar: 'نجمة إسلامية', en: 'Islamic Star', defaultColor: '#2563eb' }
    ]
  },
  mawlid: {
    emoji: '🍬', ar: 'المولد النبوي', en: 'Al-Mawlid', isFixed: true, fixedDate: '2027-08-15',
    defaultVariant: 'mawlid_doll', defaultColor: '#ec4899', defaultMode: 'light',
    variants: [
      { id: 'mawlid_doll', emoji: '🪆', ar: 'عروسة المولد', en: 'Mawlid Doll', defaultColor: '#ec4899' },
      { id: 'mawlid_horse', emoji: '🐴', ar: 'حصان المولد', en: 'Mawlid Horse', defaultColor: '#f59e0b' },
      { id: 'mawlid_box', emoji: '🍬', ar: 'علبة حلاوة المولد', en: 'Halawa Box', defaultColor: '#b45309' }
    ]
  },
  birthday: {
    emoji: '🎂', ar: 'عيد ميلاد', en: 'Birthday', isFixed: false, fixedDate: null,
    defaultVariant: 'cake_classic', defaultColor: '#f472b6', defaultMode: 'light',
    variants: [
      { id: 'cake_classic', emoji: '🎂', ar: 'تورتة دورين', en: 'Classic Cake', defaultColor: '#f472b6' },
      { id: 'cake_heart', emoji: '💖', ar: 'تورتة قلب', en: 'Heart Cake', defaultColor: '#e11d48' },
      { id: 'cake_choco', emoji: '🍫', ar: 'تورتة شوكولاتة', en: 'Choco Berry', defaultColor: '#6b3e26' },
      { id: 'cupcake_giant', emoji: '🧁', ar: 'كاب كيك ضخم', en: 'Giant Cupcake', defaultColor: '#a855f7' }
    ]
  },
  graduation: {
    emoji: '🎓', ar: 'تخرج ونجاح', en: 'Graduation', isFixed: false, fixedDate: null,
    defaultVariant: 'grad_cap', defaultColor: '#1e293b', defaultMode: 'dark',
    variants: [
      { id: 'grad_cap', emoji: '🎓', ar: 'قبعة وشهادة', en: 'Cap & Diploma', defaultColor: '#1e293b' },
      { id: 'grad_trophy', emoji: '🏆', ar: 'كأس النجاح', en: 'Success Trophy', defaultColor: '#d4af37' },
      { id: 'grad_owl', emoji: '🦉', ar: 'بومة التخرج', en: 'Grad Owl', defaultColor: '#78350f' }
    ]
  },
  special: {
    emoji: '💫', ar: 'ذكرى / للمستقبل', en: 'Special / Future', isFixed: false, fixedDate: null,
    allowCustomAudio: true, defaultVariant: 'crystal_capsule', defaultColor: '#7c3aed', defaultMode: 'dark',
    variants: [
      { id: 'crystal_capsule', emoji: '💫', ar: 'كبسولة زمن', en: 'Time Capsule', defaultColor: '#7c3aed' },
      { id: 'heart_crystal', emoji: '💎', ar: 'قلب كريستال', en: 'Crystal Heart', defaultColor: '#e11d48' },
      { id: 'memory_chest', emoji: '🎁', ar: 'صندوق ذكريات', en: 'Memory Chest', defaultColor: '#92400e' }
    ]
  }
};

const COLOR_SWATCHES = [
  '#2d5a43', '#3b6ea5', '#2563eb', '#6d28d9', '#9f1239', '#ec4899',
  '#d4af37', '#d9a066', '#6b3e26', '#475569', '#1e293b', '#f8f5ee'
];

const GIFT_BOX_COLORS = [
  '#d97706', '#2563eb', '#059669', '#7c3aed', '#e11d48', '#ec4899', '#1e293b', '#f8fafc'
];

const GIFT_RIBBON_COLORS = [
  '#fef3c7', '#facc15', '#ffffff', '#f43f5e', '#38bdf8', '#c084fc', '#1e293b'
];

const TOPPERS = [
  { id: 'diamond', ico: '💎', ar: 'ماسة', en: 'Diamond' },
  { id: 'star', ico: '⭐', ar: 'نجمة', en: 'Star' },
  { id: 'moon', ico: '🌙', ar: 'هلال', en: 'Moon' },
  { id: 'heart', ico: '❤️', ar: 'قلب', en: 'Heart' },
  { id: 'flower', ico: '🌸', ar: 'وردة', en: 'Flower' },
  { id: 'chick', ico: '🐣', ar: 'كتكوت', en: 'Chick' },
  { id: 'none', ico: '🚫', ar: 'بدون', en: 'None' }
];

const LIGHTS = [
  { id: 'warm', ico: '✨', ar: 'دافئ', en: 'Warm' },
  { id: 'colorful', ico: '🌈', ar: 'ملون', en: 'Colorful' },
  { id: 'none', ico: '🚫', ar: 'بدون', en: 'No lights' }
];

const ORNAMENTS = [
  { id: 'glass', ico: '🔮', ar: 'زجاج لامع', en: 'Glass' },
  { id: 'vintage', ico: '🏅', ar: 'فينتدج', en: 'Vintage' },
  { id: 'ceramic', ico: '🤍', ar: 'سيراميك', en: 'Ceramic' },
  { id: 'candy', ico: '🍬', ar: 'حلوى', en: 'Candy' },
  { id: 'none', ico: '✨', ar: 'سادة', en: 'Minimal' }
];

const FLOORS = [
  { id: 'plaster', ico: '❄️', ar: 'جبس', en: 'Snow' },
  { id: 'wood', ico: '🪵', ar: 'خشب', en: 'Wood' },
  { id: 'grass', ico: '🌿', ar: 'عشب', en: 'Grass' },
  { id: 'striped', ico: '🎪', ar: 'مخطط', en: 'Striped' },
  { id: 'velvet', ico: '👑', ar: 'ملكي', en: 'Royal' }
];

const WRAPS = [
  { id: 'gold', emoji: '🎁', cls: 'wrap-gold', ar: 'علبة كلاسيك', en: 'Classic Box', color: '#d97706', ribbon: '#fef3c7' },
  { id: 'royal', emoji: '✉️', cls: 'wrap-royal', ar: 'ظرف بختم شمع', en: 'Wax Envelope', color: '#2563eb', ribbon: '#facc15' },
  { id: 'emerald', emoji: '🎀', cls: 'wrap-emerald', ar: 'علبة دائرية', en: 'Luxury Hatbox', color: '#059669', ribbon: '#fde68a' },
  { id: 'purple', emoji: '💌', cls: 'wrap-purple', ar: 'جواب قلب 3D', en: 'Love Letter', color: '#7c3aed', ribbon: '#f5d0fe' },
  { id: 'crimson', emoji: '❤️‍🔥', cls: 'wrap-crimson', ar: 'علبة قلب 3D', en: 'Heart Box', color: '#e11d48', ribbon: '#ffe4e6' },
  { id: 'chick', emoji: '🐣', cls: 'wrap-chick', ar: 'بيضة الكتكوت', en: 'Chick Egg', color: '#eab308', ribbon: '#ffffff' }
];

const GIFT_SIZES = [
  { id: 'sm', ico: '▫️', ar: 'صغير', en: 'Small' },
  { id: 'md', ico: '◻️', ar: 'وسط', en: 'Medium' },
  { id: 'lg', ico: '⬜', ar: 'كبير', en: 'Large' }
];

const CARD_STYLES = [
  { id: 'classic', ico: '💌', ar: 'كلاسيك', en: 'Classic' },
  { id: 'polaroid', ico: '📷', ar: 'بولورايد', en: 'Polaroid' },
  { id: 'luxury', ico: '👑', ar: 'فاخر ذهبي', en: 'Luxury Gold' },
  { id: 'minimal', ico: '🤍', ar: 'مينيمال', en: 'Minimal' }
];

const CARD_FONTS = [
  { id: 'cairo', ico: 'أ', ar: 'مودرن', en: 'Modern', cssFamily: 'Cairo, Outfit, sans-serif' },
  { id: 'amiri', ico: 'ع', ar: 'نسخ فخم', en: 'Classic Serif', cssFamily: 'Amiri, Georgia, serif' },
  { id: 'ruqaa', ico: 'ر', ar: 'رقعة', en: 'Calligraphy', cssFamily: '"Aref Ruqaa", Amiri, serif' },
  { id: 'marhey', ico: 'م', ar: 'خط يد', en: 'Handwritten', cssFamily: 'Marhey, Cairo, cursive' }
];

const OPEN_ANIMS = [
  { id: 'confetti', ico: '🎉', ar: 'كونفيتي', en: 'Confetti' },
  { id: 'flip3d', ico: '🔄', ar: 'قلب 3D', en: '3D Flip' },
  { id: 'envelope', ico: '✉️', ar: 'فك ظرف', en: 'Unfold' },
  { id: 'hearts', ico: '💖', ar: 'مطر قلوب', en: 'Hearts' }
];

const DEMO_GIFTS = [
  { id: 'd1', wrapStyle: 'gold', giftDesign: { shape: 'gold', size: 'md', color: '#d97706', ribbonColor: '#fef3c7' } },
  { id: 'd2', wrapStyle: 'royal', giftDesign: { shape: 'royal', size: 'md', color: '#2563eb', ribbonColor: '#facc15' } },
  { id: 'd3', wrapStyle: 'emerald', giftDesign: { shape: 'emerald', size: 'sm', color: '#059669', ribbonColor: '#fde68a' } },
  { id: 'd4', wrapStyle: 'purple', giftDesign: { shape: 'purple', size: 'md', color: '#7c3aed', ribbonColor: '#f5d0fe' } },
  { id: 'd5', wrapStyle: 'crimson', giftDesign: { shape: 'crimson', size: 'lg', color: '#e11d48', ribbonColor: '#ffe4e6' } },
  { id: 'd6', wrapStyle: 'chick', giftDesign: { shape: 'chick', size: 'md', color: '#eab308', ribbonColor: '#ffffff' } }
];

const I18N = {
  ar: {
    openExisting: 'عندي كود فتح 🔑',
    dragHint: 'اسحب لتدوير المجسم 3D ↻',
    dragHintLocked: 'لفّ المجسم واضغط على أي هدية 3D طايرة عشان تهزّها وتخمّن جواها إيه 🤫',
    dragHintUnlocked: 'لفّ المجسم واضغط على أي هدية 3D طايرة عشان تفتحها 🎁',
    giftPreviewHint: 'اسحب لتدوير هديتك الـ 3D ↻',
    studioTitle: 'صمّم كبسولتك الـ 3D',
    studioEditTitle: 'تعديل تصميم المجسم 3D',
    studioSubtitle: 'اختار المناسبة والشكل وزيّن المجسم لايف — والألوان والموسيقى بتتغير مع اختيارك.',
    lblOccasion: 'المناسبة (🔒 = معاد فتح ثابت أوتوماتيك)',
    lblVariant: 'اختار شكل المجسم للمناسبة',
    lblOwnerName: 'اسمك (أو اسم صاحب المناسبة)',
    ownerPlaceholder: 'مثلاً: Zeno / Hania',
    lblWelcomeNote: 'رسالة ترحيب قصيرة لصحابك (اختياري)',
    welcomePlaceholder: 'مثلاً: سيبلي كلمة حلوة نفتحها سوا في المعاد 💞',
    lblUnlockDate: 'معاد فتح الهدايا',
    fixedDateLabel: (dateStr) => `🔒 معاد ثابت تلقائيًا: ${dateStr} الساعة 12:00 ص`,
    tzLabel: (tz) => `بتوقيتك المحلي (${tz})`,
    lblTestQuick: '⚡ وضع التجربة: فتح بعد دقيقة واحدة بدل المعاد الأصلي',
    lblCustomAudio: '🎵 موسيقى أو أغنية المناسبة الخاصة (اختياري)',
    btnUploadAudio: '📁 ارفع ملف صوت (MP3/WAV)',
    previewAudioPlay: '▶ اسمع الصوت',
    previewAudioStop: '⏹ إيقاف الصوت',
    audioUrlPlaceholder: 'أو الصق رابط ملف صوت مباشر (https://...mp3)',
    audioDefaultHint: 'لو سبتها فاضية هتشتغل الموسيقى الهادية الافتراضية.',
    audioUploading: 'جاري رفع ملف الصوت...',
    audioUploadedOk: '✅ تم رفع الأغنية بنجاح وجاهزة للتشغيل!',
    audioTooBig: 'حجم الملف كبير! الحد الأقصى 6 ميجا.',
    audioUploadErr: 'تعذّر رفع الصوت — تأكد إنه MP3 أو WAV أو M4A.',
    musicPlayBtn: '🎵 تشغيل موسيقى الاحتفال',
    musicStopBtn: '🔊 إيقاف الموسيقى',
    lblBackupEmail: 'إيميل احتياطي لحفظ الكود السري (اختياري)',
    backupPlaceholder: 'example@email.com',
    lblEditCode: 'كود الفتح السري للتأكيد',
    lblColor: 'لون المجسم',
    lblTopper: 'القطعة العلوية (Topper)',
    lblLights: 'الإضاءة',
    lblOrnaments: 'الزينة',
    lblFloor: 'الأرضية',
    btnCreate: 'اعمل كبسولة Zena 🐣 ✨',
    btnSaveEdit: 'حفظ التصميم الجديد ✨',
    btnCancelEdit: 'رجوع للكبسولة',
    customizeBtn: '🎨 تعديل التصميم',
    savedModalTitle: 'احفظ كود الفتح السري!',
    savedModalWarn: 'الكود ده هو مفتاحك الوحيد لفتح الرسايل وتعديل التصميم — احفظه كصورة دلوقتي.',
    keepPrivate: 'خليه سري معاك لوحدك ومتنشرهوش',
    lblModalLinkCode: 'كود الكبسولة:',
    backupSavedMsg: '✅ تم تسجيل إيميلك الاحتياطي مع الكبسولة.',
    downloadCodeCard: 'حفظ الكود كصورة 📸',
    copyCode: 'نسخ كود الفتح السري',
    copyShareLink: 'نسخ رابط المشاركة لصحابك 🔗',
    btnSavedDone: 'حفظته خلاص، ادخل على صفحتي ✓',
    copied: 'تم النسخ!',
    codeCardSaved: 'تم حفظ صورة الكود السري!',
    designUpdated: 'تم تحديث التصميم الـ 3D بنجاح! ✨',
    countdownLocked: 'الوقت المتبقي على فتح الرسايل',
    countdownReady: 'المعاد جه! تقدر تفتح الهدايا بالكود السري 🎉',
    giftsCount: (n) => `${n} هدية مقفولة لحد دلوقتي`,
    giftsCountUnlocked: (n) => `تم فتح القفل — ${n} هدية جاهزة للفتح 🎁`,
    btnLeaveGift: 'سيب هدية ورسالة 🎁',
    btnUnlock: 'افتح الرسايل بالكود 🔑',
    copyLink: 'نسخ اللينك',
    shareWA: 'واتساب 💬',
    giftsSectionTitle: 'الهدايا اللي وصلت',
    giftsSectionUnlocked: 'اضغط على أي هدية عشان تفتحها 🎁',
    shakeHintSub: '💡 جرّب تضغط على أي هدية (هنا أو وهي بتعوم فوق) عشان تهزّها وتاخد تلميح!',
    unwrapHint: 'اضغط على الصناديق هنا أو على الهدايا الـ 3D الطايرة فوق مباشرة!',
    revealAll: 'فتح كل الهدايا ✨',
    tapToOpen: 'اضغط للفتح 🎁',
    tapToShake: 'هزّها 🤫',
    emptyGifts: 'لسه مفيش هدايا.. ابعت اللينك لصحابك وخليهم يبدأوا!',
    createOwn: 'اعمل كبسولة Zena ليك إنت كمان 🐣',
    sendModalTitle: 'صمّم هديتك الـ 3D وكارت الذكرى',
    lblWrapStyle: 'شكل المجسم الـ 3D للهدية',
    lblGiftSize: 'حجم الهدية الـ 3D',
    lblGiftColor: 'لون العلبة',
    lblRibbonColor: 'لون الشريطة / الختم',
    lblCardStyle: 'تصميم الكارت جوه الهدية',
    lblCardFont: 'نوع الخط',
    lblOpenAnim: 'حركة فتح الكارت',
    lblMessage: 'رسالتك',
    msgPlaceholder: 'اكتب كلمة حلوة أو ذكرى هتتقرأ في معاد المناسبة...',
    lblGiftPhoto: '📸 صورة ذكرى جوه الكارت (اختياري)',
    btnUploadPhoto: '🖼️ اختار صورة ذكرى',
    photoDefaultHint: 'بتتضغط تلقائيًا وبتمسح بيانات الموقع لحماية خصوصيتك.',
    photoUploading: 'جاري ضغط ورفع الصورة...',
    photoUploadedOk: '✅ تم إرفاق الصورة بنجاح!',
    photoUploadErr: 'تعذّر رفع الصورة، جرب صورة تانية.',
    lblHasCoupon: '🎟️ أضف كوبون خصم أو قسيمة هدية (تتخربش عند الفتح)',
    couponBrandPh: 'اسم المطعم / الكافيه / الستور (مثلاً: ستاربكس / طلبات)',
    couponOfferPh: 'تفاصيل الهدية (مثلاً: خصم 20% أو قهوة مجانية)',
    couponCodePh: 'كود الكوبون أو رابط القسيمة',
    lblAnonymous: 'ابعتها كمجهول (من غير اسمي)',
    lblSenderName: 'اسمك (اختياري)',
    senderPlaceholder: 'اسمك هنا',
    btnSendGift: 'غلفها وابعتها تعوم 🎁✨',
    sentSuccess: 'هديتك الـ 3D وصلت وبقت بتعوم حوالين المجسم! 🎁',
    unlockModalTitle: 'فتح الرسايل بالكود السري',
    unlockModalDesc: 'اكتب الكود اللي حفظته وقت ما عملت الكبسولة.',
    lblManualSlug: 'كود اللينك (اللي بعد /c/)',
    lblUnlockCode: 'كود الدخول السري',
    btnUnlockSubmit: 'افتح الهدايا 🔓',
    errInvalidCode: 'كود الفتح غلط، اتأكد منه وجرب تاني.',
    errStillLocked: 'لسه المعاد مجاش! الرسايل مقفولة على السيرفر لحد وقت الفتح.',
    errNotFound: 'اللينك ده مش موجود.',
    anonSender: 'شخص مجهول 🎭',
    scratchLabel: 'اخربش هنا لكشف الكود 🪙',
    scratchDone: '🎉 تم كشف الكود!',
    copyCouponBtn: 'نسخ الكود 📋',
    shareStoryBtn: 'مشاركة للستوري 📲',
    saveStory: 'تحميل الستوري 📸',
    close: 'إغلاق',
    storySaved: 'تم حفظ صورة الستوري!',
    footerTagline: 'استوديو ذكريات 3D لكل المناسبات',
    capsuleTitle: (name) => `كبسولة ${name}`,
    shakeHints: {
      heavy: '📦 العلبة تقيلة! شكلها رسالة طويلة ومليانة كلام دافي ✨',
      medium: '🎁 صوتها حلو! فيها رسالة متوسطة من القلب 💌',
      short: '✨ خفيفة وسريعة — جملة قصيرة ولطيفة جواها!',
      photo: ' + فيها صورة ذكرى 📸',
      coupon: ' + فيها كوبون مفاجأة 🎟️',
      anon: ' + من مجهول 🎭'
    }
  },
  en: {
    openExisting: 'Open with code 🔑',
    dragHint: 'Drag to rotate 3D model ↻',
    dragHintLocked: 'Rotate & tap any floating 3D gift to shake it for a clue 🤫',
    dragHintUnlocked: 'Rotate & tap any floating 3D gift to unwrap it 🎁',
    giftPreviewHint: 'Drag to spin your 3D gift ↻',
    studioTitle: 'Design your 3D Capsule',
    studioEditTitle: 'Customize 3D Design',
    studioSubtitle: 'Pick your occasion & 3D shape — colors and festive music adapt automatically.',
    lblOccasion: 'Occasion (🔒 = auto fixed holiday date)',
    lblVariant: 'Choose 3D model style',
    lblOwnerName: 'Your name',
    ownerPlaceholder: 'e.g. Zeno / Hania',
    lblWelcomeNote: 'Short welcome note for friends (optional)',
    welcomePlaceholder: 'e.g. Leave me a note to open on the big day 💞',
    lblUnlockDate: 'Unlock date & time',
    fixedDateLabel: (dateStr) => `🔒 Fixed holiday date: ${dateStr} at 12:00 AM`,
    tzLabel: (tz) => `In your local timezone (${tz})`,
    lblTestQuick: '⚡ Test mode: unlock in 1 minute instead',
    lblCustomAudio: '🎵 Custom song or music for your special occasion (optional)',
    btnUploadAudio: '📁 Upload audio (MP3/WAV)',
    previewAudioPlay: '▶ Preview audio',
    previewAudioStop: '⏹ Stop audio',
    audioUrlPlaceholder: 'Or paste a direct audio URL (https://...mp3)',
    audioDefaultHint: 'Leave empty to use the default gentle melody.',
    audioUploading: 'Uploading audio file...',
    audioUploadedOk: '✅ Song uploaded and ready to play!',
    audioTooBig: 'File is too large! Max size is 6MB.',
    audioUploadErr: 'Upload failed — use MP3, WAV, M4A, or OGG.',
    musicPlayBtn: '🎵 Play celebration music',
    musicStopBtn: '🔊 Pause music',
    lblBackupEmail: 'Optional backup email for your secret code',
    backupPlaceholder: 'example@email.com',
    lblEditCode: 'Secret access code to confirm',
    lblColor: 'Model color',
    lblTopper: 'Topper',
    lblLights: 'Lights',
    lblOrnaments: 'Ornaments',
    lblFloor: 'Floor',
    btnCreate: 'Create my Zena 🐣 ✨',
    btnSaveEdit: 'Save 3D design ✨',
    btnCancelEdit: 'Back to capsule',
    customizeBtn: '🎨 Customize',
    savedModalTitle: 'Save your access code!',
    savedModalWarn: 'This code is your only key to unlock gifts and customize your capsule — save it now.',
    keepPrivate: 'Keep it secret, do not share it with anyone',
    lblModalLinkCode: 'Capsule ID:',
    backupSavedMsg: '✅ Your backup email was saved with this capsule.',
    downloadCodeCard: 'Save as image 📸',
    copyCode: 'Copy access code',
    copyShareLink: 'Copy share link for friends 🔗',
    btnSavedDone: 'I saved it, take me to my capsule ✓',
    copied: 'Copied!',
    codeCardSaved: 'Secret code card downloaded!',
    designUpdated: '3D design updated! ✨',
    countdownLocked: 'Time left until unlock',
    countdownReady: 'Time is up! Unlock your gifts with your code 🎉',
    giftsCount: (n) => `${n} wrapped gift${n === 1 ? '' : 's'} so far`,
    giftsCountUnlocked: (n) => `Unlocked — ${n} gift${n === 1 ? '' : 's'} ready to open 🎁`,
    btnLeaveGift: 'Leave a gift 🎁',
    btnUnlock: 'Unlock with code 🔑',
    copyLink: 'Copy link',
    shareWA: 'WhatsApp 💬',
    giftsSectionTitle: 'Gifts floating around',
    giftsSectionUnlocked: 'Tap any gift to unwrap it 🎁',
    shakeHintSub: '💡 Tap any wrapped gift (below or floating above) to shake it for a clue!',
    unwrapHint: 'Tap a box below or click any floating 3D gift right on the stage!',
    revealAll: 'Open all gifts ✨',
    tapToOpen: 'Tap to open 🎁',
    tapToShake: 'Shake 🤫',
    emptyGifts: 'No gifts yet — share your link so friends can fill it!',
    createOwn: 'Create your own Zena capsule 🐣',
    sendModalTitle: 'Style your 3D gift & memory card',
    lblWrapStyle: '3D Gift shape',
    lblGiftSize: '3D Gift size',
    lblGiftColor: 'Box color',
    lblRibbonColor: 'Ribbon / Seal color',
    lblCardStyle: 'Card design inside',
    lblCardFont: 'Message font',
    lblOpenAnim: 'Opening animation',
    lblMessage: 'Your message',
    msgPlaceholder: 'Write a note to be opened on the big day...',
    lblGiftPhoto: '📸 Add a memory photo (optional)',
    btnUploadPhoto: '🖼️ Choose photo',
    photoDefaultHint: 'Auto-compressed & EXIF metadata stripped for privacy.',
    photoUploading: 'Compressing & uploading photo...',
    photoUploadedOk: '✅ Photo attached!',
    photoUploadErr: 'Photo upload failed, try another image.',
    lblHasCoupon: '🎟️ Attach a gift voucher / coupon (Scratch-to-Reveal)',
    couponBrandPh: 'Place / Store name (e.g. Starbucks, Talabat)',
    couponOfferPh: 'Offer details (e.g. 20% off or Free Coffee)',
    couponCodePh: 'Coupon code or voucher link',
    lblAnonymous: 'Send anonymously',
    lblSenderName: 'Your name (optional)',
    senderPlaceholder: 'Your name',
    btnSendGift: 'Wrap & Float Gift 🎁✨',
    sentSuccess: 'Your 3D gift is now floating around the centerpiece! 🎁',
    unlockModalTitle: 'Unlock with secret code',
    unlockModalDesc: 'Enter the secret code you saved when creating this capsule.',
    lblManualSlug: 'Capsule ID (after /c/)',
    lblUnlockCode: 'Secret access code',
    btnUnlockSubmit: 'Unlock gifts 🔓',
    errInvalidCode: 'Invalid access code. Please double-check.',
    errStillLocked: 'Too early! Messages stay locked on the server until unlock time.',
    errNotFound: 'Capsule not found.',
    anonSender: 'Anonymous 🎭',
    scratchLabel: 'Scratch here to reveal 🪙',
    scratchDone: '🎉 Code revealed!',
    copyCouponBtn: 'Copy code 📋',
    shareStoryBtn: 'Share Story 📲',
    saveStory: 'Download Story 📸',
    close: 'Close',
    storySaved: 'Story card downloaded!',
    footerTagline: '3D memory studio for every celebration',
    capsuleTitle: (name) => `${name}'s Capsule`,
    shakeHints: {
      heavy: '📦 Feels heavy! A long heartfelt message inside ✨',
      medium: '🎁 Nice rattle! A sweet note is waiting inside 💌',
      short: '✨ Light box — a short & sweet note inside!',
      photo: ' + memory photo 📸',
      coupon: ' + surprise voucher 🎟️',
      anon: ' (anonymous 🎭)'
    }
  }
};

const userTimeZone = (() => {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; }
})();

const state = {
  lang: safeGetStorage('zena_lang', 'ar'),
  mode: 'light',
  editMode: false,
  selectedOccasion: 'newyear',
  design: {
    variant: 'tree_classic',
    color: '#2d5a43',
    topper: 'diamond',
    lights: 'warm',
    ornaments: 'glass',
    floor: 'plaster'
  },
  uploadedAudioUrl: '',
  giftDesign: {
    shape: 'gold',
    size: 'md',
    color: '#d97706',
    ribbonColor: '#fef3c7'
  },
  cardMeta: {
    cardStyle: 'classic',
    font: 'cairo',
    animation: 'confetti',
    photoUrl: ''
  },
  currentCapsule: null,
  createdData: null,
  serverOffsetMs: 0,
  countdownInterval: null,
  unlockedMessages: null,
  openedIds: new Set(),
  activeRevealMessage: null
};

const $ = (id) => document.getElementById(id);
let studioStage = null;
let capsuleStage = null;
let giftPreview = null;

function t(key, ...args) {
  const val = I18N[state.lang][key];
  return typeof val === 'function' ? val(...args) : val;
}

function getOccasion(key) {
  return OCCASIONS[key] || OCCASIONS.newyear;
}

function getVariantObj(occasionKey, variantId) {
  const occ = getOccasion(occasionKey);
  return occ.variants.find((v) => v.id === variantId) || occ.variants[0];
}

function getActiveStudioCustomAudio() {
  const occ = getOccasion(state.selectedOccasion);
  if (!occ.allowCustomAudio) return '';
  return state.uploadedAudioUrl || $('customAudioUrlInput').value.trim() || '';
}

function toLocalDatetimeInput(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function showToast(msg) {
  const toast = $('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

/* ================= AUDIO SYNC ================= */
function syncAudioButtons() {
  const playing = Boolean(window.ZenaAudio && window.ZenaAudio.isPlaying());
  const topBtn = $('audioToggle');
  if (topBtn) {
    topBtn.textContent = playing ? '🔊' : '🔇';
    topBtn.classList.toggle('audio-playing', playing);
  }
  const capBtn = $('capsuleMusicBtn');
  if (capBtn) {
    capBtn.textContent = playing ? t('musicStopBtn') : t('musicPlayBtn');
    capBtn.classList.toggle('audio-playing', playing);
  }
  const prevBtn = $('previewAudioBtn');
  if (prevBtn) {
    prevBtn.textContent = playing ? t('previewAudioStop') : t('previewAudioPlay');
    prevBtn.classList.toggle('audio-playing', playing);
  }
}

function syncAudioTrack() {
  if (!window.ZenaAudio) return;
  const inStudio = !$('viewStudio').classList.contains('hidden');
  if (inStudio) {
    window.ZenaAudio.setTrack(state.selectedOccasion, getActiveStudioCustomAudio());
  } else if (state.currentCapsule) {
    window.ZenaAudio.setTrack(state.currentCapsule.occasion, state.currentCapsule.customAudioUrl || null);
  }
  syncAudioButtons();
}

function updateCustomAudioUI() {
  const occ = getOccasion(state.selectedOccasion);
  const allowed = Boolean(occ.allowCustomAudio);
  $('customAudioField').classList.toggle('hidden', !allowed);

  const hasCustom = Boolean(state.uploadedAudioUrl || $('customAudioUrlInput').value.trim());
  $('clearCustomAudioBtn').classList.toggle('hidden', !hasCustom);

  const statusEl = $('audioUploadStatus');
  if (state.uploadedAudioUrl) {
    statusEl.textContent = t('audioUploadedOk');
    statusEl.classList.add('ready');
  } else {
    statusEl.textContent = t('audioDefaultHint');
    statusEl.classList.remove('ready');
  }
  syncAudioTrack();
}

/* ================= CLIENT-SIDE PHOTO COMPRESSION (STRIPS EXIF) ================= */
async function compressImageForUpload(file) {
  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = bitmapUrl;
    });

    const maxSide = 1200;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    // Re-encoding via Canvas strips all EXIF/GPS metadata automatically
    let blob = await new Promise((res) => canvas.toBlob(res, 'image/webp', 0.82));
    if (!blob || blob.type !== 'image/webp') {
      blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.82));
    }
    return blob;
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

function updateGiftPhotoUI() {
  const hasPhoto = Boolean(state.cardMeta.photoUrl);
  $('clearGiftPhotoBtn').classList.toggle('hidden', !hasPhoto);
  $('giftPhotoPreviewWrap').classList.toggle('hidden', !hasPhoto);
  if (hasPhoto) {
    $('giftPhotoPreviewImg').src = state.cardMeta.photoUrl;
    $('photoUploadStatus').textContent = t('photoUploadedOk');
    $('photoUploadStatus').classList.add('ready');
  } else {
    $('giftPhotoPreviewImg').removeAttribute('src');
    $('photoUploadStatus').textContent = t('photoDefaultHint');
    $('photoUploadStatus').classList.remove('ready');
  }
}

/* ================= PARTICLES (CONFETTI & HEARTS) ================= */
function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

function launchConfetti(heartsMode = false) {
  const canvas = $('confettiCanvas');
  canvas.classList.remove('hidden');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const colors = heartsMode
    ? ['#f43f5e', '#ec4899', '#fb7185', '#f59e0b', '#e11d48']
    : ['#e5c158', '#f472b6', '#38bdf8', '#34d399', '#a855f7', '#ffffff'];

  const pieces = Array.from({ length: heartsMode ? 48 : 85 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 220,
    y: canvas.height * 0.48,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 13 - 3,
    size: heartsMode ? (18 + Math.random() * 14) : (6 + Math.random() * 6),
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 10
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += heartsMode ? 0.24 : 0.35;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      if (heartsMode) {
        ctx.font = `${Math.round(p.size)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('💖', 0, 0);
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      }
      ctx.restore();
    });
    if (++frame < 100) requestAnimationFrame(tick);
    else canvas.classList.add('hidden');
  }
  tick();
}

/* ================= SCRATCH-TO-REVEAL VOUCHER ================= */
function initScratchCard(coupon) {
  const box = $('revealCouponBox');
  if (!coupon || (!coupon.brand && !coupon.code)) {
    box.classList.add('hidden');
    return;
  }

  box.classList.remove('hidden');
  $('revealCouponBrand').textContent = coupon.brand || 'Zena Gift Voucher';
  $('revealCouponOffer').textContent = coupon.offer || '';
  $('revealCouponCode').textContent = coupon.code || '';
  $('scratchHint').textContent = t('scratchLabel');
  $('copyCouponCodeBtn').textContent = t('copyCouponBtn');

  const canvas = $('scratchCanvas');
  canvas.classList.remove('revealed');

  // Set crisp canvas size after modal becomes visible
  requestAnimationFrame(() => {
    const rect = $('scratchWrap').getBoundingClientRect();
    const w = Math.max(Math.round(rect.width), 260);
    const h = Math.max(Math.round(rect.height), 76);
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    // Metallic gold scratch foil
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c89b3c');
    grad.addColorStop(0.5, '#f2d57e');
    grad.addColorStop(1, '#a97b1e');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic sheen lines
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    for (let x = -h; x < w + h; x += 18) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }

    ctx.fillStyle = '#1e1608';
    ctx.font = 'bold 17px Cairo, Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('scratchLabel'), w / 2, h / 2);

    let isScratching = false;
    let strokes = 0;
    let revealed = false;

    const scratchAt = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      const x = ((clientX - r.left) / r.width) * w;
      const y = ((clientY - r.top) / r.height) * h;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
      strokes += 1;

      if (!revealed && strokes % 8 === 0) {
        try {
          const data = ctx.getImageData(0, 0, w, h).data;
          let cleared = 0;
          const total = data.length / 16; // sample every 4th pixel
          for (let i = 3; i < data.length; i += 16) {
            if (data[i] < 128) cleared++;
          }
          if (cleared / total > 0.42) {
            revealed = true;
            canvas.classList.add('revealed');
            $('scratchHint').textContent = t('scratchDone');
            if (window.ZenaAudio) window.ZenaAudio.playUnwrap();
          }
        } catch {}
      }
    };

    canvas.onpointerdown = (e) => {
      isScratching = true;
      canvas.setPointerCapture?.(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    };
    canvas.onpointermove = (e) => {
      if (isScratching) scratchAt(e.clientX, e.clientY);
    };
    canvas.onpointerup = () => { isScratching = false; };
    canvas.onpointercancel = () => { isScratching = false; };
  });
}

/* ================= THEME & STUDIO RENDERING ================= */
function applyMode(mode) {
  state.mode = mode === 'dark' ? 'dark' : 'light';
  document.body.dataset.mode = state.mode;
  $('modeToggle').textContent = state.mode === 'light' ? '🌙' : '☀️';
  const isLight = state.mode === 'light';
  if (studioStage) studioStage.setLightMode(isLight);
  if (capsuleStage) capsuleStage.setLightMode(isLight);
}

function applyThemeAndBrand(occasionKey, variantId, customOwnerName = null, syncDefaultMode = false) {
  const occ = getOccasion(occasionKey);
  const vObj = getVariantObj(occasionKey, variantId);
  document.body.dataset.theme = occasionKey;
  $('brandOccasionEmoji').textContent = vObj.emoji || occ.emoji;
  const baseTitle = `Zena 🐣 ${vObj.emoji || occ.emoji}`;
  document.title = customOwnerName ? `${baseTitle} — ${customOwnerName}` : baseTitle;
  if (syncDefaultMode && occ.defaultMode) {
    applyMode(occ.defaultMode);
  }
}

function syncStudio3D(syncDefaultMode = false) {
  applyThemeAndBrand(state.selectedOccasion, state.design.variant, null, syncDefaultMode);
  if (studioStage) {
    studioStage.updateConfig({ design: state.design });
  }
  syncAudioTrack();
}

function updateScheduleUI() {
  const occ = getOccasion(state.selectedOccasion);
  const isFixed = Boolean(occ.isFixed);
  $('fixedDateBox').classList.toggle('hidden', !isFixed);
  $('customDateBox').classList.toggle('hidden', isFixed);
  $('unlockDateInput').required = !isFixed && !$('testQuickCheck').checked && !state.editMode;

  if (isFixed) {
    $('fixedDateDisplay').textContent = t('fixedDateLabel', occ.fixedDate);
    $('timezoneDisplay').textContent = t('tzLabel', userTimeZone);
  }
}

function renderStudioControls() {
  const oGrid = $('occasionGrid');
  oGrid.innerHTML = '';
  Object.entries(OCCASIONS).forEach(([key, occ]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `occasion-btn${state.selectedOccasion === key ? ' active' : ''}`;
    btn.innerHTML = `
      ${occ.isFixed ? '<span class="occ-lock">🔒</span>' : ''}
      <span class="occ-emoji">${occ.emoji}</span>
      <span>${occ[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.selectedOccasion = key;
      const defVar = getVariantObj(key, occ.defaultVariant);
      state.design.variant = defVar.id;
      state.design.color = defVar.defaultColor || occ.defaultColor;
      renderStudioControls();
      updateScheduleUI();
      updateCustomAudioUI();
      syncStudio3D(true);
    });
    oGrid.appendChild(btn);
  });

  const occ = getOccasion(state.selectedOccasion);
  const vGrid = $('variantGrid');
  vGrid.innerHTML = '';
  occ.variants.forEach((v) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `variant-btn${state.design.variant === v.id ? ' active' : ''}`;
    btn.innerHTML = `<span class="var-emoji">${v.emoji}</span><span>${v[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.design.variant = v.id;
      if (v.defaultColor) state.design.color = v.defaultColor;
      renderStudioControls();
      syncStudio3D(false);
    });
    vGrid.appendChild(btn);
  });

  const cGrid = $('colorGrid');
  cGrid.innerHTML = '';
  COLOR_SWATCHES.forEach((hex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `swatch-btn${state.design.color.toLowerCase() === hex.toLowerCase() ? ' active' : ''}`;
    btn.style.backgroundColor = hex;
    btn.addEventListener('click', () => {
      state.design.color = hex;
      renderStudioControls();
      syncStudio3D(false);
    });
    cGrid.appendChild(btn);
  });

  const bindOptionGrid = (elId, list, fieldKey) => {
    const grid = $(elId);
    grid.innerHTML = '';
    list.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `opt-btn${state.design[fieldKey] === item.id ? ' active' : ''}`;
      btn.innerHTML = `<span class="opt-ico">${item.ico}</span><span>${item[state.lang]}</span>`;
      btn.addEventListener('click', () => {
        state.design[fieldKey] = item.id;
        renderStudioControls();
        syncStudio3D(false);
      });
      grid.appendChild(btn);
    });
  };

  bindOptionGrid('topperGrid', TOPPERS, 'topper');
  bindOptionGrid('lightsGrid', LIGHTS, 'lights');
  bindOptionGrid('ornamentsGrid', ORNAMENTS, 'ornaments');
  bindOptionGrid('floorGrid', FLOORS, 'floor');
}

/* ================= LIVE 3D GIFT + CARD CUSTOMIZER ================= */
function syncGiftPreview3D() {
  if (giftPreview) giftPreview.updateGift(state.giftDesign);
}

function applyComposerFont() {
  const ta = $('messageContent');
  ta.classList.remove('font-cairo', 'font-amiri', 'font-ruqaa', 'font-marhey');
  ta.classList.add(`font-${state.cardMeta.font}`);
}

function renderGiftCustomizer() {
  const grid = $('wrapGrid');
  grid.innerHTML = '';
  WRAPS.forEach((w) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `wrap-choice ${w.cls}${state.giftDesign.shape === w.id ? ' active' : ''}`;
    btn.innerHTML = `<span class="wrap-ico">${w.emoji}</span><span>${w[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.giftDesign.shape = w.id;
      state.giftDesign.color = w.color;
      state.giftDesign.ribbonColor = w.ribbon;
      renderGiftCustomizer();
      syncGiftPreview3D();
    });
    grid.appendChild(btn);
  });

  const sGrid = $('giftSizeGrid');
  sGrid.innerHTML = '';
  GIFT_SIZES.forEach((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `opt-btn${state.giftDesign.size === s.id ? ' active' : ''}`;
    btn.innerHTML = `<span class="opt-ico">${s.ico}</span><span>${s[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.giftDesign.size = s.id;
      renderGiftCustomizer();
      syncGiftPreview3D();
    });
    sGrid.appendChild(btn);
  });

  const bcGrid = $('giftColorGrid');
  bcGrid.innerHTML = '';
  GIFT_BOX_COLORS.forEach((hex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `swatch-btn${state.giftDesign.color.toLowerCase() === hex.toLowerCase() ? ' active' : ''}`;
    btn.style.backgroundColor = hex;
    btn.addEventListener('click', () => {
      state.giftDesign.color = hex;
      renderGiftCustomizer();
      syncGiftPreview3D();
    });
    bcGrid.appendChild(btn);
  });

  const rcGrid = $('giftRibbonGrid');
  rcGrid.innerHTML = '';
  GIFT_RIBBON_COLORS.forEach((hex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `swatch-btn${state.giftDesign.ribbonColor.toLowerCase() === hex.toLowerCase() ? ' active' : ''}`;
    btn.style.backgroundColor = hex;
    btn.addEventListener('click', () => {
      state.giftDesign.ribbonColor = hex;
      renderGiftCustomizer();
      syncGiftPreview3D();
    });
    rcGrid.appendChild(btn);
  });

  // Card Style
  const csGrid = $('cardStyleGrid');
  csGrid.innerHTML = '';
  CARD_STYLES.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `opt-btn${state.cardMeta.cardStyle === item.id ? ' active' : ''}`;
    btn.innerHTML = `<span class="opt-ico">${item.ico}</span><span>${item[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.cardMeta.cardStyle = item.id;
      renderGiftCustomizer();
    });
    csGrid.appendChild(btn);
  });

  // Card Font
  const cfGrid = $('cardFontGrid');
  cfGrid.innerHTML = '';
  CARD_FONTS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `opt-btn${state.cardMeta.font === item.id ? ' active' : ''}`;
    btn.innerHTML = `<span class="opt-ico font-${item.id}">${item.ico}</span><span>${item[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.cardMeta.font = item.id;
      applyComposerFont();
      renderGiftCustomizer();
    });
    cfGrid.appendChild(btn);
  });

  // Opening Animation
  const oaGrid = $('openAnimGrid');
  oaGrid.innerHTML = '';
  OPEN_ANIMS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `opt-btn${state.cardMeta.animation === item.id ? ' active' : ''}`;
    btn.innerHTML = `<span class="opt-ico">${item.ico}</span><span>${item[state.lang]}</span>`;
    btn.addEventListener('click', () => {
      state.cardMeta.animation = item.id;
      renderGiftCustomizer();
    });
    oaGrid.appendChild(btn);
  });

  applyComposerFont();
}

function applyLanguage() {
  const isAr = state.lang === 'ar';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  $('langToggle').textContent = isAr ? 'EN' : 'عربي';

  $('openExistingBtn').textContent = t('openExisting');
  $('studioDragHint').textContent = t('dragHint');
  $('giftPreviewHint').textContent = t('giftPreviewHint');
  $('studioTitle').textContent = state.editMode ? t('studioEditTitle') : t('studioTitle');
  $('studioSubtitle').textContent = t('studioSubtitle');
  $('lblOccasion').textContent = t('lblOccasion');
  $('lblVariant').textContent = t('lblVariant');
  $('lblOwnerName').textContent = t('lblOwnerName');
  $('ownerNameInput').placeholder = t('ownerPlaceholder');
  $('lblWelcomeNote').textContent = t('lblWelcomeNote');
  $('welcomeNoteInput').placeholder = t('welcomePlaceholder');
  $('lblUnlockDate').textContent = t('lblUnlockDate');
  $('lblTestQuick').textContent = t('lblTestQuick');

  $('lblCustomAudio').textContent = t('lblCustomAudio');
  $('btnUploadAudioLabel').textContent = t('btnUploadAudio');
  $('customAudioUrlInput').placeholder = t('audioUrlPlaceholder');

  $('lblBackupEmail').textContent = t('lblBackupEmail');
  $('backupEmailInput').placeholder = t('backupPlaceholder');
  $('lblEditCode').textContent = t('lblEditCode');

  $('lblColor').textContent = t('lblColor');
  $('lblTopper').textContent = t('lblTopper');
  $('lblLights').textContent = t('lblLights');
  $('lblOrnaments').textContent = t('lblOrnaments');
  $('lblFloor').textContent = t('lblFloor');
  $('btnStudioSubmit').textContent = state.editMode ? t('btnSaveEdit') : t('btnCreate');
  $('btnCancelEdit').textContent = t('btnCancelEdit');

  $('customizeCapsuleBtn').textContent = t('customizeBtn');
  $('savedModalTitle').textContent = t('savedModalTitle');
  $('savedModalWarn').textContent = t('savedModalWarn');
  $('modalKeepPrivate').textContent = t('keepPrivate');
  $('lblModalLinkCode').textContent = t('lblModalLinkCode');
  $('downloadCodeCardBtn').textContent = t('downloadCodeCard');
  $('copyModalCodeBtn').textContent = t('copyCode');
  $('copyModalLinkBtn').textContent = t('copyShareLink');
  $('btnSavedDone').textContent = t('btnSavedDone');

  $('openSendModalBtn').textContent = t('btnLeaveGift');
  $('openUnlockModalBtn').textContent = t('btnUnlock');
  $('copyCurrentLinkBtn').textContent = t('copyLink');
  $('shareCapsuleWABtn').textContent = t('shareWA');
  $('revealAllBtn').textContent = t('revealAll');
  $('emptyGiftsText').textContent = t('emptyGifts');
  $('createOwnLink').textContent = t('createOwn');

  $('sendModalTitle').textContent = t('sendModalTitle');
  $('lblWrapStyle').textContent = t('lblWrapStyle');
  $('lblGiftSize').textContent = t('lblGiftSize');
  $('lblGiftColor').textContent = t('lblGiftColor');
  $('lblRibbonColor').textContent = t('lblRibbonColor');
  $('lblCardStyle').textContent = t('lblCardStyle');
  $('lblCardFont').textContent = t('lblCardFont');
  $('lblOpenAnim').textContent = t('lblOpenAnim');
  $('lblMessage').textContent = t('lblMessage');
  $('messageContent').placeholder = t('msgPlaceholder');
  $('lblGiftPhoto').textContent = t('lblGiftPhoto');
  $('btnUploadPhotoLabel').textContent = t('btnUploadPhoto');
  $('lblHasCoupon').textContent = t('lblHasCoupon');
  $('couponBrandInput').placeholder = t('couponBrandPh');
  $('couponOfferInput').placeholder = t('couponOfferPh');
  $('couponCodeInput').placeholder = t('couponCodePh');
  $('lblAnonymous').textContent = t('lblAnonymous');
  $('lblSenderName').textContent = t('lblSenderName');
  $('senderNameInput').placeholder = t('senderPlaceholder');
  $('btnSendGift').textContent = t('btnSendGift');

  $('unlockModalTitle').textContent = t('unlockModalTitle');
  $('unlockModalDesc').textContent = t('unlockModalDesc');
  $('lblManualSlug').textContent = t('lblManualSlug');
  $('lblUnlockCode').textContent = t('lblUnlockCode');
  $('btnUnlockSubmit').textContent = t('btnUnlockSubmit');
  $('revealShareStoryBtn').textContent = t('shareStoryBtn');
  $('revealStoryBtn').textContent = t('saveStory');
  $('revealCloseBtn').textContent = t('close');
  $('copyCouponCodeBtn').textContent = t('copyCouponBtn');
  $('footerTagline').textContent = t('footerTagline');

  renderStudioControls();
  renderGiftCustomizer();
  updateScheduleUI();
  updateCustomAudioUI();
  updateGiftPhotoUI();
  syncAudioButtons();
  if (state.currentCapsule) {
    renderCapsuleHeader(state.currentCapsule);
    renderGiftGrid();
  }
}

function setStudioMode(isEdit) {
  state.editMode = isEdit;
  $('occasionField').classList.toggle('hidden', isEdit);
  $('ownerNameField').classList.toggle('hidden', isEdit);
  $('scheduleField').classList.toggle('hidden', isEdit);
  $('backupEmailField').classList.toggle('hidden', isEdit);
  $('editCodeField').classList.toggle('hidden', !isEdit);
  $('btnCancelEdit').classList.toggle('hidden', !isEdit);
  $('ownerNameInput').required = !isEdit;
  $('editCodeInput').required = isEdit;
  $('editError').classList.add('hidden');

  if (isEdit && state.currentCapsule) {
    state.selectedOccasion = state.currentCapsule.occasion;
    state.design = { ...state.currentCapsule.design };
    $('welcomeNoteInput').value = state.currentCapsule.welcomeNote || '';

    const savedAudio = state.currentCapsule.customAudioUrl || '';
    if (savedAudio.startsWith('/uploads/')) {
      state.uploadedAudioUrl = savedAudio;
      $('customAudioUrlInput').value = '';
    } else {
      state.uploadedAudioUrl = '';
      $('customAudioUrlInput').value = savedAudio;
    }

    if (studioStage) studioStage.setGifts(state.currentCapsule.gifts || []);
  } else {
    state.uploadedAudioUrl = '';
    $('customAudioUrlInput').value = '';
    if (studioStage) studioStage.setGifts(DEMO_GIFTS);
  }
  applyLanguage();
  syncStudio3D(!isEdit);
}

function showView(viewId) {
  ['viewStudio', 'viewCapsule'].forEach((id) => {
    $(id).classList.toggle('hidden', id !== viewId);
  });
  if (studioStage) studioStage.setActive(viewId === 'viewStudio');
  if (capsuleStage) capsuleStage.setActive(viewId === 'viewCapsule');
  syncAudioTrack();
}

function openModal(id) {
  $(id).classList.remove('hidden');
  if (id === 'sendModal' && giftPreview) {
    giftPreview.setActive(true);
    syncGiftPreview3D();
  }
}

function closeModal(id) {
  $(id).classList.add('hidden');
  if (id === 'sendModal' && giftPreview) {
    giftPreview.setActive(false);
  }
}

/* ================= SHAKE TO PEEK & GIFT UNWRAPPING ================= */
function triggerShakePeek(index, tileEl = null) {
  const gifts = state.currentCapsule?.gifts || [];
  const gift = gifts[index];
  if (!gift) return;

  if (window.ZenaAudio) window.ZenaAudio.playShake();
  if (capsuleStage) capsuleStage.shakeGift(index);
  if (tileEl) {
    tileEl.classList.remove('shake-anim');
    void tileEl.offsetWidth;
    tileEl.classList.add('shake-anim');
  }

  const hints = I18N[state.lang].shakeHints;
  const parts = [hints[gift.hint?.weight || 'short']];
  if (gift.hint?.hasPhoto) parts.push(hints.photo);
  if (gift.hint?.hasCoupon) parts.push(hints.coupon);
  if (gift.hint?.isAnonymous) parts.push(hints.anon);

  const bubble = $('shakeBubble');
  bubble.textContent = parts.join('');
  bubble.classList.remove('hidden');
  clearTimeout(bubble._timer);
  bubble._timer = setTimeout(() => bubble.classList.add('hidden'), 3600);
}

async function loadCapsule(slug) {
  showView('viewCapsule');
  try {
    const res = await fetch(`/api/capsules/${encodeURIComponent(slug)}`);
    if (!res.ok) {
      showToast(t('errNotFound'));
      window.history.replaceState({}, '', '/');
      setStudioMode(false);
      showView('viewStudio');
      return;
    }
    const data = await res.json();
    if (state.currentCapsule?.slug !== data.slug) {
      state.unlockedMessages = null;
      state.openedIds = new Set();
    }
    state.currentCapsule = data;
    state.serverOffsetMs = Date.parse(data.serverNow) - Date.now();

    applyThemeAndBrand(data.occasion, data.design?.variant, data.ownerName, true);
    renderCapsuleHeader(data);

    if (capsuleStage) {
      capsuleStage.updateConfig({ design: data.design });
      capsuleStage.setGifts(data.gifts, state.openedIds);
    }
    renderGiftGrid();
    startCountdown(data.unlockAt);
    syncAudioTrack();
  } catch {
    showToast('Network error');
  }
}

function renderCapsuleHeader(data) {
  const occ = getOccasion(data.occasion);
  const vObj = getVariantObj(data.occasion, data.design?.variant);
  $('capsuleOccasionBadge').textContent = `${vObj.emoji} ${occ[state.lang]} • ${vObj[state.lang]}`;
  $('capsuleTitle').textContent = t('capsuleTitle', data.ownerName);
  $('capsuleTzBadge').textContent = t('tzLabel', data.timezone || userTimeZone);

  const noteEl = $('capsuleWelcomeNote');
  if (data.welcomeNote) {
    noteEl.textContent = data.welcomeNote;
    noteEl.classList.remove('hidden');
  } else {
    noteEl.classList.add('hidden');
  }

  $('giftCountBadge').textContent = state.unlockedMessages
    ? t('giftsCountUnlocked', state.unlockedMessages.length)
    : t('giftsCount', data.giftCount);

  $('capsuleDragHint').textContent = state.unlockedMessages
    ? t('dragHintUnlocked')
    : t('dragHintLocked');
}

function renderGiftGrid() {
  const grid = $('giftsGrid');
  grid.innerHTML = '';

  const isUnlocked = Boolean(state.unlockedMessages);
  const items = isUnlocked ? state.unlockedMessages : (state.currentCapsule?.gifts || []);

  $('giftsSectionTitle').textContent = isUnlocked ? t('giftsSectionUnlocked') : t('giftsSectionTitle');
  $('unwrapHintText').textContent = isUnlocked ? t('unwrapHint') : t('shakeHintSub');
  $('unwrapHintText').classList.toggle('hidden', items.length === 0);
  $('revealAllBtn').classList.toggle('hidden', !isUnlocked || items.length === 0);
  $('emptyGiftsText').classList.toggle('hidden', items.length > 0);

  items.forEach((item, idx) => {
    const shapeId = item.giftDesign?.shape || item.wrapStyle || 'gold';
    const wrap = WRAPS.find((w) => w.id === shapeId) || WRAPS[0];
    const isOpened = state.openedIds.has(item.id);
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `gift-tile ${wrap.cls}${isUnlocked ? ' clickable' : ''}${isOpened ? ' opened' : ''}`;

    if (item.giftDesign?.color) {
      tile.style.background = `linear-gradient(135deg, ${item.giftDesign.color}, #111827)`;
    }
    if (item.giftDesign?.ribbonColor) {
      tile.style.borderColor = item.giftDesign.ribbonColor;
    }

    const label = isUnlocked
      ? (isOpened ? (item.isAnonymous || !item.senderName ? t('anonSender') : item.senderName) : t('tapToOpen'))
      : t('tapToShake');

    const emojiSpan = document.createElement('span');
    emojiSpan.className = 'gift-emoji';
    emojiSpan.textContent = isOpened ? '💌' : wrap.emoji;

    const tagSpan = document.createElement('span');
    tagSpan.className = 'gift-tag';
    tagSpan.textContent = label;

    tile.append(emojiSpan, tagSpan);
    tile.addEventListener('click', () => {
      if (isUnlocked) openSingleGift(idx);
      else triggerShakePeek(idx, tile);
    });
    grid.appendChild(tile);
  });
}

function openSingleGift(index) {
  if (!state.unlockedMessages || !state.unlockedMessages[index]) return;
  const msg = state.unlockedMessages[index];
  const wasNew = !state.openedIds.has(msg.id);
  state.openedIds.add(msg.id);
  state.activeRevealMessage = msg;

  const meta = msg.cardMeta || {};
  const cardStyle = meta.cardStyle || 'classic';
  const font = meta.font || 'cairo';
  const anim = meta.animation || 'confetti';

  const surface = $('revealCardSurface');
  surface.dataset.cardStyle = cardStyle;
  surface.dataset.cardFont = font;
  surface.classList.remove('anim-flip3d', 'anim-envelope', 'anim-hearts');
  void surface.offsetWidth;
  if (anim === 'flip3d') surface.classList.add('anim-flip3d');
  else if (anim === 'envelope') surface.classList.add('anim-envelope');
  else if (anim === 'hearts') surface.classList.add('anim-hearts');

  const shapeId = msg.giftDesign?.shape || msg.wrapStyle || 'gold';
  const wrap = WRAPS.find((w) => w.id === shapeId) || WRAPS[0];
  $('revealEmoji').textContent = wrap.emoji;
  $('revealSender').textContent = msg.isAnonymous || !msg.senderName ? t('anonSender') : msg.senderName;
  $('revealBody').textContent = msg.content;

  // Memory Photo
  if (meta.photoUrl) {
    $('revealPhotoImg').src = meta.photoUrl;
    $('revealPhotoWrap').classList.remove('hidden');
  } else {
    $('revealPhotoImg').removeAttribute('src');
    $('revealPhotoWrap').classList.add('hidden');
  }

  openModal('revealModal');
  initScratchCard(meta.coupon || null);

  if (wasNew || anim === 'hearts') {
    if (window.ZenaAudio) window.ZenaAudio.playUnwrap();
    launchConfetti(anim === 'hearts');
  }

  if (wasNew) {
    renderGiftGrid();
    if (capsuleStage && state.currentCapsule) {
      capsuleStage.setGifts(state.currentCapsule.gifts, state.openedIds);
    }
  }
}

function startCountdown(unlockAtIso) {
  clearInterval(state.countdownInterval);
  const unlockMs = Date.parse(unlockAtIso);

  const tick = () => {
    const nowServerMs = Date.now() + state.serverOffsetMs;
    const diff = unlockMs - nowServerMs;
    if (diff <= 0) {
      $('countdownLabel').textContent = t('countdownReady');
      $('countdownTimer').textContent = '00d : 00h : 00m : 00s';
      clearInterval(state.countdownInterval);
      return;
    }
    $('countdownLabel').textContent = t('countdownLocked');
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    const pad = (n) => String(n).padStart(2, '0');
    $('countdownTimer').textContent = `${days}d : ${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
  };
  tick();
  state.countdownInterval = setInterval(tick, 1000);
}

/* ================= CODE CARD & 9:16 SOCIAL STORY GENERATOR ================= */
function downloadCodeCard() {
  if (!state.createdData) return;
  const { ownerName, occasion, design, accessCode, slug, shareUrl } = state.createdData;
  const vObj = getVariantObj(occasion, design?.variant);

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
  grad.addColorStop(0, '#0b0f1c');
  grad.addColorStop(1, '#1e1638');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.strokeStyle = 'rgba(229, 193, 88, 0.55)';
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 48, 984, 984);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e5c158';
  ctx.font = 'bold 64px Outfit, Cairo, sans-serif';
  ctx.fillText(`Zena 🐣 ${vObj.emoji}`, 540, 180);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 46px Cairo, Outfit, sans-serif';
  ctx.fillText(ownerName, 540, 270);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 32px Cairo, Outfit, sans-serif';
  ctx.fillText('كود الفتح السري (احتفظ به لنفسك)', 540, 390);

  ctx.fillStyle = 'rgba(229, 193, 88, 0.14)';
  drawRoundedRect(ctx, 130, 430, 820, 160, 28);
  ctx.fill();
  ctx.strokeStyle = '#e5c158';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 64px Outfit, monospace';
  ctx.fillText(accessCode, 540, 532);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 28px Cairo, Outfit, sans-serif';
  ctx.fillText(`Capsule ID: ${slug}`, 540, 680);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 28px Outfit, sans-serif';
  ctx.fillText(shareUrl, 540, 765);

  const a = document.createElement('a');
  a.download = `zena-code-${slug}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  showToast(t('codeCardSaved'));
}

async function buildStoryCardCanvas(message) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  const meta = message.cardMeta || {};
  const style = meta.cardStyle || 'classic';
  const fontObj = CARD_FONTS.find((f) => f.id === meta.font) || CARD_FONTS[0];
  const vObj = getVariantObj(state.currentCapsule?.occasion, state.currentCapsule?.design?.variant);

  const isLightStyle = style === 'polaroid' || style === 'minimal';

  // Background per card style
  const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
  if (style === 'polaroid') {
    grad.addColorStop(0, '#f4efe6');
    grad.addColorStop(1, '#e7dfd0');
  } else if (style === 'minimal') {
    grad.addColorStop(0, '#f8f7f3');
    grad.addColorStop(1, '#eceae2');
  } else if (style === 'luxury') {
    grad.addColorStop(0, '#07090f');
    grad.addColorStop(0.5, '#1d1533');
    grad.addColorStop(1, '#080a10');
  } else {
    grad.addColorStop(0, '#0b0f1c');
    grad.addColorStop(0.5, '#191433');
    grad.addColorStop(1, '#090d16');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1920);

  // Outer elegant frame
  ctx.strokeStyle = isLightStyle ? 'rgba(22, 33, 30, 0.16)' : 'rgba(212, 175, 55, 0.5)';
  ctx.lineWidth = style === 'luxury' ? 6 : 4;
  ctx.strokeRect(64, 64, 952, 1792);

  // Brand header
  ctx.textAlign = 'center';
  ctx.fillStyle = isLightStyle ? '#b45309' : '#e5c158';
  ctx.font = 'bold 64px Outfit, Cairo, sans-serif';
  ctx.fillText(`Zena 🐣 ${vObj.emoji}`, 540, 200);

  ctx.fillStyle = isLightStyle ? '#5b6764' : '#94a3b8';
  ctx.font = '600 38px Cairo, Outfit, sans-serif';
  ctx.fillText(state.currentCapsule?.ownerName || '', 540, 275);

  // Main card container
  const cardX = 110;
  const cardY = 350;
  const cardW = 860;
  const cardH = 1140;
  ctx.fillStyle = style === 'polaroid'
    ? '#ffffff'
    : style === 'minimal'
      ? 'rgba(255,255,255,0.6)'
      : 'rgba(255, 255, 255, 0.06)';
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, style === 'polaroid' ? 18 : 40);
  ctx.fill();
  ctx.strokeStyle = style === 'luxury'
    ? '#d4af37'
    : isLightStyle
      ? 'rgba(22, 33, 30, 0.14)'
      : 'rgba(212, 175, 55, 0.35)';
  ctx.lineWidth = style === 'luxury' ? 4 : 2;
  ctx.stroke();

  let textAreaTop = cardY + 90;
  let textAreaHeight = cardH - 180;

  // Draw optional memory photo inside the Story card!
  if (meta.photoUrl) {
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = meta.photoUrl;
      });

      const px = cardX + 55;
      const py = cardY + 55;
      const pw = cardW - 110;
      const ph = 520;

      ctx.save();
      drawRoundedRect(ctx, px, py, pw, ph, style === 'polaroid' ? 8 : 26);
      ctx.clip();

      // Cover crop
      const imgRatio = img.width / img.height;
      const boxRatio = pw / ph;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (imgRatio > boxRatio) {
        sw = img.height * boxRatio;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / boxRatio;
        sy = (img.height - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, px, py, pw, ph);
      ctx.restore();

      textAreaTop = py + ph + 55;
      textAreaHeight = cardY + cardH - textAreaTop - 55;
    } catch {}
  }

  // Message text with selected font
  ctx.fillStyle = isLightStyle ? '#16211e' : '#f8fafc';
  const fontSize = meta.photoUrl ? 40 : 48;
  ctx.font = `600 ${fontSize}px ${fontObj.cssFamily}`;

  const words = message.content.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 720 && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);

  const maxLines = meta.photoUrl ? 6 : 11;
  const visibleLines = lines.slice(0, maxLines);
  const lineHeight = meta.photoUrl ? 64 : 76;
  const startY = textAreaTop + textAreaHeight / 2 - ((visibleLines.length - 1) * lineHeight) / 2;
  visibleLines.forEach((l, i) => ctx.fillText(l, 540, startY + i * lineHeight));

  // Optional voucher badge (never exposes the secret coupon code on a public story)
  if (meta.coupon && meta.coupon.brand) {
    ctx.fillStyle = isLightStyle ? '#b45309' : '#f5d061';
    ctx.font = 'bold 32px Cairo, Outfit, sans-serif';
    ctx.fillText(`🎟️ + ${meta.coupon.brand}`, 540, 1555);
  }

  const senderLabel = message.isAnonymous || !message.senderName ? t('anonSender') : `— ${message.senderName}`;
  ctx.fillStyle = isLightStyle ? '#16211e' : '#e5c158';
  ctx.font = 'bold 42px Cairo, Outfit, sans-serif';
  ctx.fillText(senderLabel, 540, 1635);

  ctx.fillStyle = isLightStyle ? 'rgba(22,33,30,0.45)' : 'rgba(255,255,255,0.45)';
  ctx.font = '500 32px Outfit, sans-serif';
  ctx.fillText('Zena 🐣', 540, 1775);

  return canvas;
}

async function downloadStoryCard(message) {
  const canvas = await buildStoryCardCanvas(message);
  const a = document.createElement('a');
  a.download = `zena-story-${message.id}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  showToast(t('storySaved'));
}

async function shareStoryCard(message) {
  const canvas = await buildStoryCardCanvas(message);
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
  if (blob && navigator.share && navigator.canShare) {
    const file = new File([blob], `zena-story-${message.id}.png`, { type: 'image/png' });
    if (navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: 'Zena 🐣',
          text: `${state.currentCapsule?.ownerName || ''} — Zena 🐣`
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
  }
  // Desktop / unsupported browser fallback: direct download
  const a = document.createElement('a');
  a.download = `zena-story-${message.id}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  showToast(t('storySaved'));
}

async function copyText(val) {
  await navigator.clipboard.writeText(val);
  showToast(t('copied'));
}

/* ================= EVENT LISTENERS ================= */
function handleToggleMusic() {
  if (!window.ZenaAudio) return;
  syncAudioTrack();
  window.ZenaAudio.toggle();
  syncAudioButtons();
}

$('audioToggle').addEventListener('click', handleToggleMusic);
$('capsuleMusicBtn').addEventListener('click', handleToggleMusic);
$('previewAudioBtn').addEventListener('click', handleToggleMusic);

$('customAudioFile').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 6 * 1024 * 1024) {
    showToast(t('audioTooBig'));
    e.target.value = '';
    return;
  }

  const statusEl = $('audioUploadStatus');
  statusEl.textContent = t('audioUploading');
  statusEl.classList.remove('ready');

  try {
    const res = await fetch('/api/upload-audio', {
      method: 'POST',
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
      body: file
    });
    const data = await res.json();
    if (!res.ok || !data.url) {
      showToast(data.message || t('audioUploadErr'));
      updateCustomAudioUI();
      return;
    }

    state.uploadedAudioUrl = data.url;
    $('customAudioUrlInput').value = '';
    updateCustomAudioUI();
    showToast(t('audioUploadedOk'));
  } catch {
    showToast(t('audioUploadErr'));
    updateCustomAudioUI();
  } finally {
    e.target.value = '';
  }
});

$('customAudioUrlInput').addEventListener('input', () => {
  if ($('customAudioUrlInput').value.trim()) state.uploadedAudioUrl = '';
  updateCustomAudioUI();
});

$('clearCustomAudioBtn').addEventListener('click', () => {
  state.uploadedAudioUrl = '';
  $('customAudioUrlInput').value = '';
  updateCustomAudioUI();
});

// Memory Photo Upload inside Send Modal
$('giftPhotoFile').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const statusEl = $('photoUploadStatus');
  statusEl.textContent = t('photoUploading');
  statusEl.classList.remove('ready');

  try {
    const compressedBlob = await compressImageForUpload(file);
    const res = await fetch('/api/upload-photo', {
      method: 'POST',
      headers: { 'Content-Type': compressedBlob.type || 'image/webp' },
      body: compressedBlob
    });
    const data = await res.json();
    if (!res.ok || !data.url) {
      showToast(data.message || t('photoUploadErr'));
      updateGiftPhotoUI();
      return;
    }
    state.cardMeta.photoUrl = data.url;
    updateGiftPhotoUI();
    showToast(t('photoUploadedOk'));
  } catch {
    showToast(t('photoUploadErr'));
    updateGiftPhotoUI();
  } finally {
    e.target.value = '';
  }
});

$('clearGiftPhotoBtn').addEventListener('click', () => {
  state.cardMeta.photoUrl = '';
  updateGiftPhotoUI();
});

$('hasCouponCheck').addEventListener('change', (e) => {
  $('couponFields').classList.toggle('hidden', !e.target.checked);
});

$('copyCouponCodeBtn').addEventListener('click', () => {
  const code = state.activeRevealMessage?.cardMeta?.coupon?.code;
  if (code) copyText(code);
});

$('langToggle').addEventListener('click', () => {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  safeSetStorage('zena_lang', state.lang);
  applyLanguage();
});

$('modeToggle').addEventListener('click', () => {
  applyMode(state.mode === 'light' ? 'dark' : 'light');
});

$('testQuickCheck').addEventListener('change', updateScheduleUI);

$('studioForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = $('btnStudioSubmit');
  btn.disabled = true;

  try {
    const customAudioUrl = getActiveStudioCustomAudio();

    if (state.editMode && state.currentCapsule) {
      const res = await fetch(`/api/capsules/${encodeURIComponent(state.currentCapsule.slug)}/design`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accessCode: $('editCodeInput').value.trim(),
          design: state.design,
          welcomeNote: $('welcomeNoteInput').value.trim(),
          customAudioUrl
        })
      });
      if (!res.ok) {
        $('editError').textContent = t('errInvalidCode');
        $('editError').classList.remove('hidden');
        return;
      }
      showToast(t('designUpdated'));
      setStudioMode(false);
      await loadCapsule(state.currentCapsule.slug);
      return;
    }

    const occ = getOccasion(state.selectedOccasion);
    const testQuick = $('testQuickCheck').checked;
    const customDateVal = $('unlockDateInput').value;

    const payload = {
      ownerName: $('ownerNameInput').value.trim(),
      welcomeNote: $('welcomeNoteInput').value.trim(),
      backupEmail: $('backupEmailInput').value.trim(),
      occasion: state.selectedOccasion,
      timezone: userTimeZone,
      tzOffsetMin: new Date().getTimezoneOffset(),
      testQuick,
      unlockAt: !occ.isFixed && !testQuick && customDateVal ? new Date(customDateVal).toISOString() : null,
      design: state.design,
      customAudioUrl
    };

    const res = await fetch('/api/capsules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.message || 'Error creating capsule');
      return;
    }

    const shareUrl = `${window.location.origin}/c/${data.slug}`;
    const vObj = getVariantObj(data.occasion, data.design?.variant);
    state.createdData = { ...data, shareUrl };
    window.history.pushState({}, '', `/c/${data.slug}`);
    await loadCapsule(data.slug);

    $('savedModalEmoji').textContent = `🐣 ${vObj.emoji}`;
    $('modalAccessCode').textContent = data.accessCode;
    $('modalSlugCode').textContent = data.slug;
    $('modalBackupNote').textContent = t('backupSavedMsg');
    $('modalBackupNote').classList.toggle('hidden', !data.backupEmailSaved);
    openModal('saveCodeModal');
    launchConfetti();
  } finally {
    btn.disabled = false;
  }
});

$('customizeCapsuleBtn').addEventListener('click', () => {
  setStudioMode(true);
  showView('viewStudio');
});

$('btnCancelEdit').addEventListener('click', () => {
  setStudioMode(false);
  showView('viewCapsule');
});

$('downloadCodeCardBtn').addEventListener('click', downloadCodeCard);
$('copyModalCodeBtn').addEventListener('click', () => state.createdData && copyText(state.createdData.accessCode));
$('copyModalLinkBtn').addEventListener('click', () => state.createdData && copyText(state.createdData.shareUrl));
$('copyCurrentLinkBtn').addEventListener('click', () => copyText(window.location.href));

$('shareCapsuleWABtn').addEventListener('click', () => {
  if (!state.currentCapsule) return;
  const vObj = getVariantObj(state.currentCapsule.occasion, state.currentCapsule.design?.variant);
  const txt = `سيبلي هدية 3D ورسالة سرية على Zena 🐣 ${vObj.emoji} وهفتحها في المعاد:\n${window.location.href}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank');
});

$('openSendModalBtn').addEventListener('click', () => openModal('sendModal'));
$('openUnlockModalBtn').addEventListener('click', () => {
  $('manualSlugField').classList.add('hidden');
  $('unlockError').classList.add('hidden');
  openModal('unlockModal');
});
$('openExistingBtn').addEventListener('click', () => {
  $('manualSlugField').classList.toggle('hidden', Boolean(state.currentCapsule));
  $('unlockError').classList.add('hidden');
  openModal('unlockModal');
});

document.querySelectorAll('[data-close]').forEach((el) => {
  el.addEventListener('click', () => closeModal(el.dataset.close));
});

$('messageContent').addEventListener('input', (e) => {
  $('charCount').textContent = e.target.value.length;
});
$('anonymousCheck').addEventListener('change', (e) => {
  $('senderNameField').classList.toggle('hidden', e.target.checked);
});

$('sendGiftForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!state.currentCapsule) return;
  const btn = $('btnSendGift');
  btn.disabled = true;

  try {
    let coupon = null;
    if ($('hasCouponCheck').checked) {
      const brand = $('couponBrandInput').value.trim();
      const offer = $('couponOfferInput').value.trim();
      const code = $('couponCodeInput').value.trim();
      if (brand || code) coupon = { brand, offer, code };
    }

    const res = await fetch(`/api/capsules/${encodeURIComponent(state.currentCapsule.slug)}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: $('messageContent').value,
        senderName: $('senderNameInput').value,
        isAnonymous: $('anonymousCheck').checked,
        wrapStyle: state.giftDesign.shape,
        giftDesign: state.giftDesign,
        cardMeta: {
          cardStyle: state.cardMeta.cardStyle,
          font: state.cardMeta.font,
          animation: state.cardMeta.animation,
          photoUrl: state.cardMeta.photoUrl,
          coupon
        }
      })
    });
    if (!res.ok) {
      showToast('Error sending gift');
      return;
    }

    $('sendGiftForm').reset();
    $('charCount').textContent = '0';
    $('senderNameField').classList.remove('hidden');
    $('couponFields').classList.add('hidden');
    state.cardMeta.photoUrl = '';
    updateGiftPhotoUI();
    closeModal('sendModal');

    if (window.ZenaAudio) window.ZenaAudio.playUnwrap();
    showToast(t('sentSuccess'));
    launchConfetti(state.cardMeta.animation === 'hearts');
    loadCapsule(state.currentCapsule.slug);
  } finally {
    btn.disabled = false;
  }
});

$('unlockForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const slug = state.currentCapsule
    ? state.currentCapsule.slug
    : $('manualSlugInput').value.trim().replace(/^.*\/c\//, '');
  const accessCode = $('unlockCodeInput').value.trim();
  const errEl = $('unlockError');
  errEl.classList.add('hidden');

  if (!slug) {
    errEl.textContent = t('errNotFound');
    errEl.classList.remove('hidden');
    return;
  }

  const res = await fetch(`/api/capsules/${encodeURIComponent(slug)}/unlock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ accessCode })
  });
  const data = await res.json();

  if (!res.ok) {
    if (res.status === 403) errEl.textContent = t('errInvalidCode');
    else if (res.status === 423) errEl.textContent = t('errStillLocked');
    else errEl.textContent = t('errNotFound');
    errEl.classList.remove('hidden');
    return;
  }

  closeModal('unlockModal');
  if (!state.currentCapsule) {
    window.history.pushState({}, '', `/c/${slug}`);
    await loadCapsule(slug);
  }
  state.unlockedMessages = data.messages;
  renderCapsuleHeader(state.currentCapsule);
  renderGiftGrid();
  if (window.ZenaAudio) window.ZenaAudio.playUnwrap();
  launchConfetti();
});

$('revealAllBtn').addEventListener('click', () => {
  if (!state.unlockedMessages) return;
  state.unlockedMessages.forEach((m) => state.openedIds.add(m.id));
  renderGiftGrid();
  if (capsuleStage && state.currentCapsule) {
    capsuleStage.setGifts(state.currentCapsule.gifts, state.openedIds);
  }
  if (window.ZenaAudio) window.ZenaAudio.playUnwrap();
  launchConfetti();
});

$('revealStoryBtn').addEventListener('click', () => {
  if (state.activeRevealMessage) downloadStoryCard(state.activeRevealMessage);
});

$('revealShareStoryBtn').addEventListener('click', () => {
  if (state.activeRevealMessage) shareStoryCard(state.activeRevealMessage);
});

// Init
(async function init() {
  try {
    const cfgRes = await fetch('/api/config');
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      if (cfg.occasions) OCCASIONS = cfg.occasions;
    }
  } catch {}

  const defaultCustom = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  defaultCustom.setMinutes(0, 0, 0);
  $('unlockDateInput').value = toLocalDatetimeInput(defaultCustom);

  if (window.ZenaStage3D) {
    studioStage = new window.ZenaStage3D($('studio3dStage'));
    studioStage.setGifts(DEMO_GIFTS);

    capsuleStage = new window.ZenaStage3D($('capsule3dStage'), {
      onGiftClick: (idx) => {
        if (state.unlockedMessages) openSingleGift(idx);
        else triggerShakePeek(idx);
      }
    });
  }

  if (window.ZenaGiftPreview3D) {
    giftPreview = new window.ZenaGiftPreview3D($('gift3dPreview'));
  }

  renderGiftCustomizer();
  applyLanguage();

  const match = window.location.pathname.match(/^\/c\/([a-z0-9_-]+)/i);
  if (match) {
    loadCapsule(match[1]);
  } else {
    setStudioMode(false);
    showView('viewStudio');
  }
})();