# 🏠 تطبيق المنزل الذكي - ESP RainMaker

تطبيق React Native للتحكم في أجهزة ESP32 عبر منصة ESP RainMaker من Espressif.

## 📱 المميزات

- ✅ تسجيل حساب جديد
- ✅ تسجيل الدخول
- ✅ عرض قائمة الأجهزة المتصلة
- ✅ التحكم في الأجهزة (تشغيل/إيقاف)
- ✅ التحكم في السطوع (Brightness)
- ✅ واجهة مستخدم عربية جميلة
- ✅ تحديث تلقائي للحالة
- ✅ دعم Android و iOS

## 🛠️ المتطلبات

- Node.js >= 22.11.0
- npm أو yarn
- React Native CLI
- Android Studio (لتطوير Android)
- Xcode (لتطوير iOS - Mac فقط)
- حساب ESP RainMaker

## 📦 التثبيت

### 1. تثبيت المكتبات

```bash
cd SmartHomeApp
npm install
```

### 2. تثبيت CocoaPods (iOS فقط)

```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

## 🚀 تشغيل التطبيق

### Android

```bash
npm run android
```

أو

```bash
npx react-native run-android
```

### iOS

```bash
npm run ios
```

أو

```bash
npx react-native run-ios
```

## 📱 استخدام التطبيق

### 1. إنشاء حساب

1. افتح التطبيق
2. اضغط على "إنشاء حساب جديد"
3. أدخل:
   - الاسم
   - البريد الإلكتروني
   - كلمة المرور (8 أحرف على الأقل)
   - تأكيد كلمة المرور
4. اضغط "تسجيل"
5. تحقق من بريدك الإلكتروني وفعّل الحساب

### 2. تسجيل الدخول

1. أدخل البريد الإلكتروني وكلمة المرور
2. اضغط "تسجيل الدخول"

### 3. إضافة جهاز ESP32

قبل أن تتمكن من رؤية الأجهزة في التطبيق، يجب عليك:

1. برمجة ESP32 بكود RainMaker (انظر `ESP32_CODE.md`)
2. استخدام تطبيق "ESP BLE Provisioning" لربط ESP32 بالواي فاي
3. ربط الجهاز بحسابك

### 4. التحكم في الأجهزة

1. في شاشة "أجهزتي"، ستظهر قائمة بجميع أجهزتك
2. اضغط على أي جهاز للدخول إلى شاشة التحكم
3. استخدم المفاتيح للتحكم في الأجهزة
4. استخدم شريط التمرير للتحكم في السطوع

## 🔧 هيكل المشروع

```
SmartHomeApp/
├── src/
│   ├── screens/           # شاشات التطبيق
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── DevicesScreen.js
│   │   └── EnhancedControlScreen.js
│   └── services/          # خدمات API
│       └── rainmakerApi.js
├── App.tsx               # نقطة البداية
├── ESP32_CODE.md        # كود ESP32
└── README_AR.md         # هذا الملف
```

## 🌐 API المستخدمة

التطبيق يستخدم ESP RainMaker API:

- **Base URL**: `https://api.rainmaker.espressif.com/v1`
- **التسجيل**: `POST /user`
- **تسجيل الدخول**: `POST /login`
- **قائمة الأجهزة**: `GET /user/nodes`
- **معلومات الجهاز**: `GET /user/nodes/params`
- **التحكم**: `PUT /user/nodes/params`

## 🔌 برمجة ESP32

راجع ملف `ESP32_CODE.md` للحصول على:

- كود Arduino الكامل
- تعليمات التثبيت
- توصيل الدوائر
- استكشاف الأخطاء

## 🎨 التخصيص

### تغيير الألوان

عدّل الألوان في ملفات الشاشات:

```javascript
const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF', // غيّر هذا اللون
  },
});
```

### إضافة شاشات جديدة

1. أنشئ ملف جديد في `src/screens/`
2. أضف الشاشة إلى `App.tsx`:

```typescript
<Stack.Screen
  name="NewScreen"
  component={NewScreen}
  options={{ title: 'شاشة جديدة' }}
/>
```

## 🐛 استكشاف الأخطاء

### التطبيق لا يعمل

```bash
# امسح الكاش
npm start -- --reset-cache

# أعد تثبيت المكتبات
rm -rf node_modules
npm install
```

### مشاكل Android

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### مشاكل iOS

```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### خطأ في الاتصال بالـ API

- تأكد من اتصالك بالإنترنت
- تأكد من صحة بيانات تسجيل الدخول
- تحقق من أن حسابك مفعّل

### الأجهزة لا تظهر

- تأكد من أن ESP32 متصل بالإنترنت
- تأكد من استخدام نفس الحساب في التطبيق و Provisioning
- اسحب للأسفل لتحديث القائمة

## 📚 موارد إضافية

- [ESP RainMaker Documentation](https://rainmaker.espressif.com/docs/get-started.html)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [ESP32 Arduino Core](https://github.com/espressif/arduino-esp32)
- [React Navigation](https://reactnavigation.org/docs/getting-started)

## 🤝 المساهمة

المساهمات مرحب بها! يرجى:

1. عمل Fork للمشروع
2. إنشاء فرع جديد (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push إلى الفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📄 الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام الحر.

## 📞 الدعم

إذا واجهت أي مشاكل:

1. راجع قسم "استكشاف الأخطاء"
2. تحقق من ملف `ESP32_CODE.md`
3. راجع وثائق ESP RainMaker الرسمية

## ✨ الإصدارات القادمة

- [ ] دعم المزيد من أنواع الأجهزة
- [ ] الإشعارات Push
- [ ] الجدولة الزمنية
- [ ] المشاهد (Scenes)
- [ ] التحكم الصوتي
- [ ] الوضع المظلم
- [ ] دعم اللغة الإنجليزية

---

صُنع بـ ❤️ باستخدام React Native و ESP32
