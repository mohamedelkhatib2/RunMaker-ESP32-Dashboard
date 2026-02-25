# 📱 دليل مشروع SmartHomeApp - التحكم في ESP32

## 🎯 نظرة عامة على المشروع

هذا مشروع تجاري متكامل لتطبيق React Native للتحكم في أجهزة ESP32 عبر منصة ESP RainMaker. مصمم خصيصاً للطلاب والمبتدئين في مجال IoT.

### ✨ المميزات الرئيسية

- ✅ تسجيل دخول وإنشاء حساب جديد
- ✅ عرض جميع الأجهزة المتصلة
- ✅ التحكم في LED (تشغيل/إيقاف)
- ✅ التحكم في السطوع (Brightness Control)
- ✅ واجهة مستخدم عربية جميلة
- ✅ دعم Android و iOS
- ✅ تحديث فوري للبيانات
- ✅ معالجة الأخطاء بشكل احترافي

---

## 📋 المتطلبات

### للتطبيق:
- Node.js >= 22.11.0
- npm أو yarn
- React Native CLI
- Android Studio (للأندرويد)
- Xcode (للـ iOS - Mac فقط)

### للـ ESP32:
- ESP32 Development Board
- LED + مقاومة 220Ω
- Arduino IDE
- مكتبة ESP RainMaker

---

## 🚀 تشغيل التطبيق

### 1. تثبيت المكتبات

```bash
cd SmartHomeApp
npm install
```

### 2. تشغيل على Android

```bash
# تشغيل Metro Bundler
npm start

# في terminal آخر
npm run android
```

### 3. تشغيل على iOS (Mac فقط)

```bash
# تثبيت CocoaPods
cd ios
pod install
cd ..

# تشغيل التطبيق
npm run ios
```

---

## 📁 هيكل المشروع

```
SmartHomeApp/
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js          # شاشة تسجيل الدخول
│   │   ├── RegisterScreen.js       # شاشة التسجيل
│   │   ├── DevicesScreen.js        # شاشة عرض الأجهزة
│   │   └── EnhancedControlScreen.js # شاشة التحكم المحسّنة
│   └── services/
│       └── rainmakerApi.js         # خدمات API
├── App.tsx                         # الملف الرئيسي
├── ESP32_CODE.md                   # كود ESP32
├── PROJECT_GUIDE.md                # هذا الملف
└── README_AR.md                    # التوثيق العربي

```

---

## 🔧 شرح الملفات الرئيسية

### 1. App.tsx
الملف الرئيسي الذي يحتوي على:
- إعداد Navigation
- تعريف الشاشات
- إعدادات التطبيق العامة

### 2. rainmakerApi.js
يحتوي على جميع دوال API:
- `register()` - تسجيل مستخدم جديد
- `login()` - تسجيل الدخول
- `getNodes()` - جلب قائمة الأجهزة
- `getParams()` - جلب معاملات الجهاز
- `setParam()` - تحديث معامل واحد
- `updateParams()` - تحديث عدة معاملات

### 3. الشاشات (Screens)

#### LoginScreen.js
- تسجيل الدخول بالبريد وكلمة المرور
- التحقق من صحة البيانات
- الانتقال لشاشة التسجيل

#### RegisterScreen.js
- إنشاء حساب جديد
- التحقق من البريد الإلكتروني
- التحقق من تطابق كلمات المرور

#### DevicesScreen.js
- عرض جميع الأجهزة
- إظهار حالة الاتصال (Online/Offline)
- السحب للتحديث (Pull to Refresh)

#### EnhancedControlScreen.js
- التحكم في المفاتيح (Switches)
- التحكم في السطوع (Sliders)
- تحديث فوري مع Optimistic UI

---

## 🎨 تخصيص التطبيق

### تغيير الألوان

في كل ملف شاشة، يمكنك تعديل الألوان في `StyleSheet`:

```javascript
const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF', // غيّر هذا اللون
  },
});
```

### تغيير النصوص

ابحث عن النصوص في الملفات وغيّرها:
```javascript
<Text>النص القديم</Text>
// إلى
<Text>النص الجديد</Text>
```

### إضافة شاشة جديدة

1. أنشئ ملف جديد في `src/screens/`
2. أضف الشاشة في `App.tsx`:

```typescript
import NewScreen from './src/screens/NewScreen';

// في Stack.Navigator
<Stack.Screen
  name="NewScreen"
  component={NewScreen}
  options={{ title: 'عنوان الشاشة' }}
/>
```

---

## 🔌 ربط ESP32

### الخطوات:

1. **رفع الكود إلى ESP32**
   - افتح `ESP32_CODE.md`
   - انسخ الكود المناسب
   - ارفعه عبر Arduino IDE

2. **توصيل ESP32 بالواي فاي**
   - حمّل تطبيق "ESP BLE Provisioning"
   - اتبع الخطوات في `ESP32_CODE.md`

3. **استخدام التطبيق**
   - سجل دخول بنفس الحساب
   - ستظهر الأجهزة تلقائياً
   - اضغط على الجهاز للتحكم به

---

## 🐛 حل المشاكل الشائعة

### المشكلة: التطبيق لا يعمل

**الحل:**
```bash
# امسح cache
cd SmartHomeApp
npm start -- --reset-cache

# أعد تثبيت المكتبات
rm -rf node_modules
npm install
```

### المشكلة: خطأ في Android Build

**الحل:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### المشكلة: لا تظهر الأجهزة

**الحل:**
- تأكد من تسجيل الدخول بنفس الحساب
- تأكد من اتصال ESP32 بالإنترنت
- اسحب للأسفل لتحديث القائمة

### المشكلة: لا يعمل التحكم

**الحل:**
- تأكد من اتصال ESP32 بالإنترنت
- تحقق من Serial Monitor في Arduino IDE
- أعد تشغيل ESP32

---

## 💰 البيع للطلاب

### ما يحصل عليه الطالب:

1. **التطبيق الكامل**
   - كود المصدر الكامل
   - جميع الشاشات والميزات
   - واجهة عربية احترافية

2. **كود ESP32**
   - كود بسيط للمبتدئين
   - كود متقدم مع السطوع
   - شرح مفصل

3. **التوثيق**
   - دليل التشغيل
   - شرح الكود
   - حل المشاكل

4. **الدعم**
   - شرح كيفية التخصيص
   - إضافة ميزات جديدة
   - استكشاف الأخطاء

### السعر المقترح:
- **الباقة الأساسية**: 50-100 جنيه (التطبيق + كود ESP32)
- **الباقة المتقدمة**: 150-200 جنيه (+ شرح فيديو + دعم)
- **الباقة الكاملة**: 250-300 جنيه (+ تخصيص + مشروع جاهز)

---

## 📚 موارد تعليمية

### للتطبيق:
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [Axios Documentation](https://axios-http.com/docs/intro)

### للـ ESP32:
- [ESP RainMaker Docs](https://rainmaker.espressif.com/docs/get-started.html)
- [ESP32 Arduino Core](https://github.com/espressif/arduino-esp32)
- [Arduino IDE Guide](https://www.arduino.cc/en/Guide)

---

## 🎓 أفكار للتطوير

### ميزات يمكن إضافتها:

1. **التحكم الصوتي**
   - دمج مع Google Assistant
   - دمج مع Alexa

2. **الجدولة**
   - تشغيل/إيقاف تلقائي
   - مؤقتات

3. **الإحصائيات**
   - استهلاك الطاقة
   - سجل الاستخدام

4. **المشاركة**
   - مشاركة الأجهزة مع العائلة
   - صلاحيات مختلفة

5. **المشاهد (Scenes)**
   - تشغيل عدة أجهزة معاً
   - أوضاع مخصصة

---

## 📞 الدعم

إذا واجهت أي مشكلة:

1. راجع قسم "حل المشاكل الشائعة"
2. تحقق من `ESP32_CODE.md` للمشاكل المتعلقة بالهاردوير
3. راجع التوثيق الرسمي لـ ESP RainMaker

---

## 📄 الترخيص

هذا المشروع مصمم للأغراض التعليمية والتجارية. يمكنك:
- ✅ استخدامه في مشاريعك
- ✅ تعديله حسب احتياجاتك
- ✅ بيعه للطلاب
- ✅ تدريسه في الدورات

---

## 🎉 نصائح للنجاح

1. **ابدأ بسيط**: استخدم الكود الأساسي أولاً
2. **اختبر كثيراً**: جرب كل ميزة قبل البيع
3. **وثّق جيداً**: اكتب ملاحظات لكل تعديل
4. **قدم دعم**: ساعد الطلاب في حل مشاكلهم
5. **طوّر باستمرار**: أضف ميزات جديدة

---

**صُنع بـ ❤️ للطلاب والمبتدئين في عالم IoT**

**نتمنى لك التوفيق في مشروعك! 🚀**
