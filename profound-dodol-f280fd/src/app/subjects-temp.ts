// بيانات المواد المؤقتة
const tempSubjectsData = [
  // اللغة الإنجليزية
  { id: 1, name: 'لغة إنجليزية 1', unlocks: [2] },
  { id: 2, name: 'لغة إنجليزية 2', unlocks: [] },

  // الفيزياء
  { id: 3, name: 'فيزياء', unlocks: [] },

  // الرياضيات والإحصاء
  { id: 4, name: 'رياضيات 1', unlocks: [5, 6] },
  { id: 5, name: 'رياضيات 2', unlocks: [7, 8] },
  { id: 6, name: 'تحليل عددي', unlocks: [9] },
  { id: 7, name: 'بحوث عمليات', unlocks: [] },
  { id: 8, name: 'تحكم حديث', unlocks: [] },
  { id: 9, name: 'احتمالات', unlocks: [19] },

  // مهارات الحاسوب والبرمجة الأساسية
  { id: 10, name: 'مهارات الحاسوب 1', unlocks: [11] },
  { id: 11, name: 'برمجة 1', unlocks: [12] },
  { id: 12, name: 'برمجة 2', unlocks: [13, 14, 15, 16, 30] },
  { id: 13, name: 'خوارزميات 1', unlocks: [17] },
  { id: 14, name: 'تحليل وتصميم النظم', unlocks: [18, 24] },
  { id: 15, name: 'هندسة البرمجيات', unlocks: [] },
  { id: 16, name: 'برمجة غرضية 1', unlocks: [20, 21, 22] },
  { id: 30, name: 'معالجات 1', unlocks: [31, 32] },

  // البرمجة الغرضية والويب
  { id: 20, name: 'برمجة غرضية 2', unlocks: [23] },
  { id: 21, name: 'برمجة ويب', unlocks: [] },
  { id: 22, name: 'معالجات 2', unlocks: [] },
  { id: 23, name: 'معالجة موزعة', unlocks: [] },

  // التحليل، التصميم، وقواعد البيانات
  { id: 24, name: 'تحليل وتصميم النظم', unlocks: [15, 25] },
  { id: 25, name: 'قواعد بيانات', unlocks: [26] },
  { id: 26, name: 'برمجة قواعد بيانات', unlocks: [] },

  // الدارات والإلكترونيات
  { id: 27, name: 'رياضيات متقطعة', unlocks: [28] },
  { id: 28, name: 'دارات منطقية 1', unlocks: [29] },
  { id: 29, name: 'دارات منطقية 2', unlocks: [31] },
  { id: 33, name: 'دارات كهربائية 1', unlocks: [34] },
  { id: 34, name: 'إلكترونية 1', unlocks: [35] },
  { id: 35, name: 'إلكترونية 2', unlocks: [] },

  // بنية الحاسوب والمعالجات
  { id: 31, name: 'بنية الحاسوب 1', unlocks: [32, 30, 40] },
  { id: 32, name: 'بنية الحاسوب 2', unlocks: [] },
  { id: 30, name: 'معالجات 1', unlocks: [31, 32] },
  { id: 31, name: 'معالجات 2', unlocks: [36] },
  { id: 36, name: 'أجهزة محيطية', unlocks: [] },

  // الشبكات والمعالجة الموزعة
  { id: 40, name: 'شبكات 1', unlocks: [41] },
  { id: 41, name: 'شبكات 2', unlocks: [42, 43] },
  { id: 42, name: 'شبكات لاسلكية', unlocks: [] },
  { id: 43, name: 'معالجة موزعة', unlocks: [] },

  // الإشارة والصورة
  { id: 19, name: 'معالجة الإشارة 1', unlocks: [38, 39] },
  { id: 38, name: 'نمذجة ومحاكاة', unlocks: [] },
  { id: 39, name: 'معالجة صورة', unlocks: [] },

  // الخوارزميات، الذكاء، ونظم التشغيل
  { id: 17, name: 'خوارزميات 2', unlocks: [37, 44, 45] },
  { id: 37, name: 'أمن معلومات', unlocks: [] },
  { id: 44, name: 'مترجمات', unlocks: [] },
  { id: 45, name: 'نظم تشغيل 1', unlocks: [46] },
  { id: 46, name: 'نظم تشغيل 2', unlocks: [47] },
  { id: 47, name: 'نظم الزمن الحقيقي', unlocks: [] },
  { id: 48, name: 'ذكاء اصطناعي 1', unlocks: [49] },
  { id: 49, name: 'ذكاء اصطناعي 2', unlocks: [35] },

  // أخرى
  { id: 18, name: 'رؤية الآلة', unlocks: [] },
]

export default tempSubjectsData
