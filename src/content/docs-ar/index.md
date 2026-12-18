---
title: KulmanLab CAD — مرجع الأوامر
description: مرجع أوامر KulmanLab CAD — دليل شامل لكل أوامر الرسم والتحرير والتعليقات والطبقات والقياس والملفات في KulmanLab CAD.
keywords: [KulmanLab, KulmanLab CAD, أوامر CAD, برنامج CAD مجاني في المتصفح, محرر DXF عبر الإنترنت, أوامر الرسم, kulmanlab]
group: overview
order: 1
---

# KulmanLab CAD — مرجع الأوامر

مرحباً بك في مرجع أوامر **KulmanLab CAD**. [KulmanLab CAD](https://kulmanlab.com) أداة CAD مجانية تعمل في المتصفح لرسم الملفات وتحريرها وتصدير ملفات DXF — دون الحاجة إلى أي تثبيت. استخدم الشريط الجانبي لتصفح جميع الأوامر المتاحة مجمّعةً حسب اللوحة.

## الأشكال

| الأمر | ما يفعله |
|-------|----------|
| [Line](./commands/line/) | رسم خط مستقيم بين نقطتين |
| [Polyline](./commands/polyline/) | رسم مسار مفتوح متعدد المقاطع |
| [Rectangle](./commands/rectangle/) | رسم مستطيل موازٍ للمحاور |
| [Polygon](./commands/polygon/) | رسم مضلع منتظم من مركزه أو من حافة |
| [Circle](./commands/circle/) | رسم دائرة من مركزها ونصف قطرها أو قطرها، أو عبر نقطتين أو ثلاث |
| [Arc](./commands/arc/) | رسم قوس عبر ثلاث نقاط، أو من بدايته ومركزه ونهايته وزاويته وطوله واتجاهه أو نصف قطره |
| [Ellipse](./commands/ellipse/) | رسم قطع ناقص بالمركز ومحورين |
| [Hatch](./commands/hatch/) | تعبئة المنطقة المحيطة بنقطة منقورة بنمط |
| [Spline CV](./commands/spline-cv/) | رسم منحنى بوضع نقاط التحكم |
| [Spline Fit](./commands/spline-fit/) | رسم منحنى يمر بالنقاط المنقورة |
| [Point](./commands/point/) | ضع نقاطًا في مواضع تنقر عليها أو تكتبها |
| [Point Divide](./commands/point-divide/) | ضع نقاطًا تقسم كائنًا إلى أطوال متساوية |
| [Point Interval](./commands/point-interval/) | ضع نقاطًا على مسافة محددة على طول كائن |

## التحرير

| الأمر | ما يفعله |
|-------|----------|
| [Move](./commands/move/) | نقل العناصر المحددة إلى موضع جديد |
| [Copy](./commands/copy/) | نسخ العناصر المحددة إلى موضع جديد |
| [Rotate](./commands/rotate/) | تدوير العناصر المحددة حول نقطة أساس |
| [Mirror](./commands/mirror/) | قلب العناصر المحددة عبر خط |
| [Scale](./commands/scale/) | تغيير مقياس العناصر المحددة حول نقطة أساس |
| [Align](./commands/align/) | نقل وتدوير وتحجيم اختياري للعناصر باستخدام أزواج النقاط |
| [Stretch](./commands/stretch/) | انقل النقاط الواقعة داخل نافذة التحديد وأبقِ الباقي في مكانه |
| [Delete](./commands/delete/) | حذف العناصر المحددة من الرسم |
| [Trim](./commands/trim/) | قص خط أو قوس أو دائرة أو قطع ناقص أو متعدد الخطوط أو منحنى عند تقاطعاته |
| [Extend](./commands/extend/) | تمديد خط أو قوس أو قطع ناقص أو متعدد خطوط مفتوح إلى أقرب حد |
| [Offset](./commands/offset/) | إنشاء نسخة متوازية لعنصر على مسافة محددة |
| [Fillet](./commands/fillet/) | تقريب زاوية بين خطين أو قوسين أو دائرتين أو مقطعَي خط متعدد بقوس مماسي |
| [Chamfer](./commands/chamfer/) | شطب زاوية مائلة بين خطين أو خطوط متعددة |
| [Explode](./commands/explode/) | فكّك polyline إلى خطوط وأقواس، أو كتلة إلى ما ترسمه |
| [Clipboard Copy](./commands/clipboard-copy/) | نسخ التحديد إلى حافظة النظام |
| [Clipboard Paste](./commands/clipboard-paste/) | لصق العناصر من حافظة النظام |
| [Undo](./commands/undo/) | تراجع عن الإجراء الأخير |
| [Redo](./commands/redo/) | إعادة الإجراء الأخير الذي تم التراجع عنه |
| [Array Grid](./commands/array-grid/) | تكرار العناصر في شبكة مستطيلة من الصفوف والأعمدة |
| [Array Polar](./commands/array-polar/) | كرّر الكائنات حول نقطة مركز |

## التعليقات

| الأمر | ما يفعله |
|-------|----------|
| [Text](./commands/text/) | وضع تسمية نصية على اللوحة |
| [Leader](./commands/leader/) | رسم خط إشارة متعدد الرأس مع سهم ونص |
| [LeaderAdd](./commands/leader-add/) | إضافة ذراع إضافية إلى خط إشارة موجود |
| [LeaderRemove](./commands/leader-remove/) | حذف ذراع من خط إشارة موجود |
| [Dimension Linear](./commands/dim-linear/) | إضافة بُعد أفقي أو رأسي |
| [Dimension Aligned](./commands/dim-aligned/) | إضافة بُعد محاذٍ لنقطتين |
| [Dimension Continue](./commands/dim-continue/) | تسلسل بُعد جديد من آخر بُعد |
| [Dimension Radius](./commands/dim-radius/) | إضافة بُعد نصف قطر لدائرة أو قوس |
| [Dimension Diameter](./commands/dim-diameter/) | إضافة بُعد القطر لدائرة أو قوس |
| [Dimension Angular](./commands/dim-angular/) | إضافة بُعد زاوي بين خطين أو قوس أو دائرة |

## الطبقة

| الأمر | ما يفعله |
|-------|----------|
| [LayerManager](./commands/layer-manager/) | أضف طبقات وحرِّر لكل منها التجميد والقفل والطباعة واللون والعرض ونوع الخط |
| [LayerMakeCurrent](./commands/layer-make-current/) | تعيين الطبقة الحالية لتطابق طبقة عنصر منقور |
| [LayerMatch](./commands/layer-match/) | إعادة تعيين العناصر المحددة لتطابق طبقة عنصر مصدر |
| [LayerIsolate](./commands/layer-isolate/) | تجميد جميع الطبقات باستثناء طبقات العناصر المحددة |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | إلغاء تجميد جميع الطبقات في خطوة واحدة |
| [Isolate](./commands/isolate/) | إخفاء كل شيء عدا الكائنات التي تختارها |
| [Hide](./commands/hide/) | إخفاء الكائنات التي تختارها |
| [Unisolate](./commands/unisolate/) | إظهار كل ما أخفاه Isolate وHide |

## التخطيطات

| الأمر | ما يفعله |
|-------|----------|
| [ViewportRectangle](./commands/viewport-rectangle/) | إنشاء إطار عرض في تخطيط ورقي باختيار زاويتين |
| [ViewportCopy](./commands/viewport-copy/) | تكرار إطار عرض إلى موضع جديد |
| [PageManager](./commands/page-manager/) | تحرير حجم الورقة والمقياس لتخطيط |

## الكتل

| الأمر | ما يفعله |
|-------|----------|
| [Block Create](./commands/block-create/) | إنشاء كتلة من كائنات |
| [Block Insert](./commands/block-insert/) | وضع كتلة مختارة من معاينات كتل الرسم |

## التنقل

| الأمر | ما يفعله |
|-------|----------|
| [Pan](./commands/pan/) | النقر والسحب لتحريك إطار العرض |
| [Zoom In](./commands/zoom-in/) | تكبير إطار العرض |
| [Zoom Out](./commands/zoom-out/) | تصغير إطار العرض |
| [Fit](./commands/fit/) | احتواء جميع العناصر في إطار العرض |
| [Object Snap Settings](./commands/object-snap-settings/) | إعدادات الرسم: التقاط الكائنات والتتبع والشبكة والإدخال في نافذة واحدة |
| [Options](./commands/options/) | السمة ولون التمييز والتوهج عند التمرير واللغة ووحدة DXF |
| [Help](./commands/help/) | عنوان التواصل والتفاصيل التقنية التي يحتاجها تقرير الخطأ |

## القياس

| الأمر | ما يفعله |
|-------|----------|
| [Measure](./commands/measure/) | اقرأ المسافات والأطوال والزوايا والمساحات حول المؤشر |
| [Distance](./commands/distance/) | قياس المسافة بين نقطتين |
| [Angle](./commands/angle/) | قياس الزاوية بين ثلاث نقاط |
| [Area](./commands/area/) | قياس مساحة ومحيط مضلع |

## الأنماط

| الأمر | ما يفعله |
|-------|----------|
| [Match Properties](./commands/match-properties/) | نسخ اللون والطبقة وخصائص أخرى من عنصر إلى عناصر أخرى |
| [Font Manager](./commands/font-manager/) | تصفح واختر الخطوط، وارفع خطوط TTF مخصصة |
| [FontAdd](./commands/font-add/) | ارفع خط TTF مخصص مباشرةً من المحطة |
| [Hatch Manager](./commands/hatch-manager/) | تصفح مكتبة أنماط التظليل وارفع ملفات .pat |
| [HatchAdd](./commands/hatch-add/) | ارفع ملف نمط .pat من المحطة |
| [نمط النص](./commands/text-style/) | إنشاء أنماط نص مسماة للنص الجديد وإدارتها |
| [نمط الخط الرصاصي](./commands/leader-style/) | إنشاء أنماط خطوط رائدة متعددة مسماة وإدارتها |
| [نمط الأبعاد](./commands/dimension-style/) | إنشاء الأنماط المسماة للأبعاد الجديدة وإدارتها |

## الملف

| الأمر | ما يفعله |
|-------|----------|
| [Import](./commands/import/) | فتح ملف رسم DXF أو JSON، من حاسوبك أو من Google Drive |
| [New File](./commands/new-file/) | بدء رسم فارغ جديد |
| [File Manager](./commands/file-manager/) | تصفح الرسومات المحفوظة في متصفحك أو إعادة تسميتها أو حذفها |
| [Print Manager](./commands/print-manager/) | تصدير منطقة رسم كصورة أو PDF |
| [Share](./commands/share/) | إنشاء رابط يفتح نسخة من الرسم، عبر Google Drive |
| [Export Manager](./commands/export-manager/) | حفظ الرسم بصيغة DXF أو JSON، على حاسوبك أو في Google Drive |
| [Wipe Storage](./commands/wipestorage/) | مسح جميع الرسومات من تخزين المتصفح |

## الاسترداد

إذا تعطّل التطبيق عند كل بدء تشغيل (مثلاً بعد العمل مع إحداثيات كبيرة جداً)، يمكنك مسح جميع البيانات المحفوظة محلياً بإضافة `?resetKulmanLocalStorage` إلى عنوان URL:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

يؤدي هذا إلى حذف كل شيء من قاعدة بيانات المتصفح المحلية ويفتح الرسم النموذجي الذي يبدأ به التطبيق. تُزيل معامل `?resetKulmanLocalStorage` نفسه من عنوان URL تلقائياً. استخدم هذا كملاذ أخير عندما يتعذّر الوصول إلى [Wipe Storage](./commands/wipestorage/) لأن التطبيق لا يُحمَّل أصلاً.

## كيف تعمل الأوامر

تتبع كل أمر النمط نفسه:

1. **التفعيل** — انقر على زر شريط الأدوات أو اكتب اسم الأمر في محطة الأوامر أسفل الشاشة.
2. **اتبع التوجيه** — تُظهر المحطة ما يُتوقع إدخاله بعد ذلك.
3. **الإنهاء أو الإلغاء** — تنتهي معظم الأوامر تلقائياً بعد آخر إدخال. اضغط **Escape** في أي وقت للإلغاء.

تقبل الأوامر المكتوبة أيضًا الأسماء المختصرة القياسية، مثل `L` لـ Line و`C` لـ Circle و`TR` لـ Trim و`X` لـ Explode.

## تحديد العناصر

تشترك عدة أوامر تحرير (Move وCopy وRotate وMirror وScale وDelete) في سلوك التحديد نفسه:

- **انقر** على عنصر لتحديده أو إلغاء تحديده.
- **مربع نحو اليمين** (انقر على موضع فارغ، وحرّك من اليسار إلى اليمين ثم انقر مجدداً) للتحديد الصارم — تُحدَّد فقط العناصر الواقعة بالكامل داخل المربع.
- **مربع نحو اليسار** (من اليمين إلى اليسار) للتحديد المتقاطع — يُحدَّد أي عنصر يتقاطع مع المربع.
- اضغط **Enter** أو **Space** لتأكيد التحديد والمتابعة إلى الخطوة التالية.

عندما لا يعمل أي أمر، يمكنك أيضًا التحديد **بالحبل (lasso)**: اضغط على موضع فارغ واسحب حول ما تريده. إذا رُسم باتجاه عقارب الساعة أخذ فقط ما يقع بالكامل داخله؛ وإذا رُسم عكسها أخذ أيضًا ما يلمسه. وهو متوقف افتراضيًا: شغّله بزر **Lasso** في شريط التحكم.
