# 🚀 دليل التثبيت والتشغيل - SmartHomeApp

## 📋 المتطلبات الأساسية

### 1. تثبيت Node.js
- قم بتحميل Node.js من [nodejs.org](https://nodejs.org/)
- الإصدار المطلوب: >= 22.11.0
- تحقق من التثبيت:
```bash
node --version
npm --version
```

### 2. تثبيت React Native CLI
```bash
npm install -g react-native-cli
```

### 3. للأندرويد - تثبيت Android Studio
1. حمّل [Android Studio](https://developer.android.com/studio)
2. افتح Android Studio
3. اذهب إلى Settings > Appearance & Behavior > System Settings > Android SDK
4. تأكد من تثبيت:
   - Android SDK Platform 33
   - Android SDK Build-Tools
   - Android Emulator

5. أضف متغيرات البيئة:
```bash
# Windows (في System Environment Variables)
ANDROID_HOME = C:\Users\YourUsername\AppData\Local\Android\Sdk

# أضف إلى Path:
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\tools
%ANDROID_HOME%\tools\bin
```

### 4. للـ iOS - تثبيت Xcode (Mac فقط)
1. حمّل Xcode من App Store
2. افتح Xcode وقبل الشروط
3. ثبت Command Line Tools:
```bash
xcode-select --install
```

4. ثبت CocoaPods:
```bash
sudo gem install cocoapods
```

---

## 📱 تثبيت التطبيق

### الخطوة 1: استنساخ المشروع
```bash
cd d:/appsmart
# المشروع موجود بالفعل في SmartHomeApp/
```

### الخطوة 2: تثبيت المكتبات
```bash
cd SmartHomeApp
npm install
```

إذا واجهت مشاكل، جرب:
```bash
npm install --legacy-peer-deps
```

### الخطوة 3: تثبيت مكتبات iOS (Mac فقط)
```bash
cd ios
pod install
cd ..
```

---

## ▶️ تشغيل التطبيق

### على Android

#### الطريقة 1: باستخدام Emulator
1. افتح Android Studio
2. اذهب إلى AVD Manager
3. أنشئ جهاز افتراضي (إذا لم يكن موجود)
4. شغّل الـ Emulator

5. في terminal:
```bash
cd SmartHomeApp
npm start
```

6. في terminal آخر:
```bash
npm run android
```

#### الطريقة 2: باستخدام جهاز حقيقي
1. فعّل Developer Options على هاتفك:
   - Settings > About Phone
   - اضغط على Build Number 7 مرات

2. فعّل USB Debugging:
   - Settings > Developer Options > USB Debugging

3. وصّل الهاتف بالكمبيوتر

4. تحقق من الاتصال:
```bash
adb devices
```

5. شغّل التطبيق:
```bash
npm run android
```

### على iOS (Mac فقط)

#### الطريقة 1: باستخدام Simulator
```bash
cd SmartHomeApp
npm run ios
```

#### الطريقة 2: باستخدام جهاز حقيقي
1. افتح `ios/SmartHomeApp.xcworkspace` في Xcode
2. اختر جهازك من القائمة
3. اضغط Run (▶️)

---

## 🔧 حل المشاكل الشائعة

### مشكلة: Metro Bundler لا يعمل
```bash
# امسح cache
npm start -- --reset-cache

# أو
npx react-native start --reset-cache
```

### مشكلة: Build فشل على Android
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### مشكلة: Pod Install فشل (iOS)
```bash
cd ios
pod deintegrate
pod install
cd ..
```

### مشكلة: Module not found
```bash
# امسح node_modules وأعد التثبيت
rm -rf node_modules
npm install

# امسح cache
npm cache clean --force
```

### مشكلة: Port 8081 مستخدم
```bash
# Windows
netstat -ano | findstr :8081
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -ti:8081 | xargs kill
```

---

## 🔌 إعداد ESP32

### المتطلبات:
- ESP32 Development Board
- LED + مقاومة 220Ω
- كابل USB
- Arduino IDE

### الخطوات:

#### 1. تثبيت Arduino IDE
- حمّل من [arduino.cc](https://www.arduino.cc/en/software)

#### 2. إضافة ESP32 Board
1. افتح Arduino IDE
2. File > Preferences
3. في "Additional Board Manager URLs" أضف:
```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```
4. Tools > Board > Boards Manager
5. ابحث عن "ESP32" وثبّته

#### 3. تثبيت مكتبة RainMaker
1. Sketch > Include Library > Manage Libraries
2. ابحث عن "ESP RainMaker"
3. ثبّت المكتبة

#### 4. رفع الكود
1. افتح `ESP32_CODE.md`
2. انسخ الكود المناسب
3. Tools > Board > ESP32 Dev Module
4. Tools > Port > اختر المنفذ الصحيح
5. اضغط Upload (➡️)

#### 5. توصيل LED
```
ESP32 GPIO2 ----[220Ω]----[LED الطرف الطويل]
                          [LED الطرف القصير]----GND
```

#### 6. Provisioning (ربط بالواي فاي)
1. حمّل تطبيق "ESP BLE Provisioning":
   - [Android](https://play.google.com/store/apps/details?id=com.espressif.provble)
   - [iOS](https://apps.apple.com/app/esp-ble-provisioning/id1473590141)

2. افتح التطبيق
3. Provision New Device
4. اختر PROV_LED
5. أدخل POP: `12345678`
6. اختر شبكة WiFi
7. أدخل كلمة المرور
8. انتظر الاتصال

---

## ✅ التحقق من التثبيت

### 1. تحقق من التطبيق
- [ ] التطبيق يعمل بدون أخطاء
- [ ] شاشة تسجيل الدخول تظهر
- [ ] يمكن التنقل بين الشاشات

### 2. تحقق من ESP32
- [ ] الكود تم رفعه بنجاح
- [ ] LED على اللوحة يومض
- [ ] Serial Monitor يظهر رسائل

### 3. تحقق من الاتصال
- [ ] ESP32 متصل بالواي فاي
- [ ] الجهاز يظهر في التطبيق
- [ ] يمكن التحكم في LED

---

## 📊 اختبار كامل

### اختبار 1: تسجيل حساب جديد
1. افتح التطبيق
2. اضغط "إنشاء حساب جديد"
3. أدخل البيانات
4. تحقق من البريد الإلكتروني
5. فعّل الحساب

### اختبار 2: تسجيل الدخول
1. أدخل البريد وكلمة المرور
2. اضغط "تسجيل الدخول"
3. يجب أن تظهر شاشة الأجهزة

### اختبار 3: عرض الأجهزة
1. يجب أن يظهر جهاز ESP32
2. الحالة: متصل (أخضر)
3. اسم الجهاز صحيح

### اختبار 4: التحكم في LED
1. اضغط على الجهاز
2. شغّل المفتاح
3. LED يجب أن يضيء
4. أطفئ المفتاح
5. LED يجب أن ينطفئ

---

## 🎯 الخطوات التالية

بعد التثبيت الناجح:

1. **تخصيص التطبيق**
   - غيّر الألوان
   - غيّر النصوص
   - أضف شعارك

2. **تطوير ESP32**
   - أضف المزيد من LEDs
   - أضف حساسات
   - أضف محركات

3. **إضافة ميزات**
   - الجدولة
   - الإشعارات
   - المشاهد

4. **الاستعداد للبيع**
   - اختبر كل شيء
   - جهّز الفيديوهات التعليمية
   - حضّر الدعم الفني

---

## 📞 الدعم

إذا واجهت مشاكل:

1. راجع قسم "حل المشاكل الشائعة" أعلاه
2. تحقق من `PROJECT_GUIDE.md`
3. راجع `ESP32_CODE.md` للمشاكل المتعلقة بالهاردوير

---

## ✨ نصائح مهمة

1. **احتفظ بنسخة احتياطية** من المشروع دائماً
2. **اختبر على أجهزة مختلفة** قبل البيع
3. **وثّق كل تغيير** تقوم به
4. **استخدم Git** لإدارة الإصدارات
5. **اقرأ التوثيق** عند إضافة ميزات جديدة

---

**تم التثبيت بنجاح! 🎉**

**الآن أنت جاهز لبدء التطوير والبيع! 🚀**
