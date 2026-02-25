# 📦 دليل بناء APK - SmartHomeApp

## 🎯 نظرة عامة

هذا الدليل يشرح كيفية بناء ملف APK للتطبيق لتوزيعه على الطلاب.

---

## 📋 المتطلبات

- ✅ Android Studio مثبت
- ✅ Java JDK مثبت
- ✅ المشروع يعمل بدون أخطاء
- ✅ تم اختبار التطبيق

---

## 🔧 الإعداد الأولي

### 1. تحديث معلومات التطبيق

افتح `android/app/build.gradle` وعدّل:

```gradle
android {
    defaultConfig {
        applicationId "com.smarthomeapp"  // معرف التطبيق
        minSdkVersion 21
        targetSdkVersion 33
        versionCode 1                      // رقم الإصدار (زده مع كل تحديث)
        versionName "1.0.0"                // اسم الإصدار
    }
}
```

### 2. تحديث اسم التطبيق

افتح `android/app/src/main/res/values/strings.xml`:

```xml
<resources>
    <string name="app_name">Smart Home</string>
</resources>
```

---

## 🔑 إنشاء Keystore (للتوقيع)

### الطريقة 1: باستخدام Command Line

```bash
cd android/app

keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

**ملاحظات مهمة:**
- احفظ كلمة المرور في مكان آمن!
- ستحتاجها لكل تحديث
- لا تشارك الـ keystore مع أحد

### الطريقة 2: باستخدام Android Studio

1. Build > Generate Signed Bundle / APK
2. اختر APK
3. Create new...
4. املأ البيانات:
   - Key store path: `android/app/my-release-key.keystore`
   - Password: اختر كلمة مرور قوية
   - Alias: `my-key-alias`
   - Validity: 25 years

---

## ⚙️ إعداد Gradle للتوقيع

### 1. إنشاء ملف gradle.properties

أنشئ/عدّل `android/gradle.properties`:

```properties
MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=my-key-alias
MYAPP_RELEASE_STORE_PASSWORD=كلمة_المرور_هنا
MYAPP_RELEASE_KEY_PASSWORD=كلمة_المرور_هنا
```

**⚠️ مهم:** لا ترفع هذا الملف على Git!

### 2. تحديث build.gradle

افتح `android/app/build.gradle` وأضف:

```gradle
android {
    ...
    signingConfigs {
        release {
            if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {
                storeFile file(MYAPP_RELEASE_STORE_FILE)
                storePassword MYAPP_RELEASE_STORE_PASSWORD
                keyAlias MYAPP_RELEASE_KEY_ALIAS
                keyPassword MYAPP_RELEASE_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

---

## 🏗️ بناء APK

### الطريقة 1: باستخدام Gradle (موصى بها)

```bash
cd SmartHomeApp
cd android
./gradlew assembleRelease
```

**على Windows:**
```bash
cd SmartHomeApp
cd android
gradlew assembleRelease
```

### الطريقة 2: باستخدام npm

```bash
cd SmartHomeApp
npm run android -- --mode="release"
```

### الطريقة 3: باستخدام React Native CLI

```bash
cd SmartHomeApp
npx react-native build-android --mode=release
```

---

## 📍 مكان ملف APK

بعد البناء الناجح، ستجد APK في:

```
SmartHomeApp/android/app/build/outputs/apk/release/app-release.apk
```

---

## 🎨 تخصيص الأيقونة

### 1. تحضير الأيقونات

احتاج أيقونات بأحجام مختلفة:
- 48x48 (mdpi)
- 72x72 (hdpi)
- 96x96 (xhdpi)
- 144x144 (xxhdpi)
- 192x192 (xxxhdpi)

### 2. استخدام أداة أونلاين

استخدم [App Icon Generator](https://appicon.co/) أو [Android Asset Studio](https://romannurik.github.io/AndroidAssetStudio/icons-launcher.html)

### 3. نسخ الأيقونات

ضع الأيقونات في:
```
android/app/src/main/res/
├── mipmap-mdpi/ic_launcher.png
├── mipmap-hdpi/ic_launcher.png
├── mipmap-xhdpi/ic_launcher.png
├── mipmap-xxhdpi/ic_launcher.png
└── mipmap-xxxhdpi/ic_launcher.png
```

---

## 🔍 اختبار APK

### 1. تثبيت على جهاز

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

### 2. اختبار شامل

- [ ] التطبيق يفتح بدون مشاكل
- [ ] جميع الشاشات تعمل
- [ ] الاتصال بـ API يعمل
- [ ] التحكم في ESP32 يعمل
- [ ] لا توجد أخطاء

---

## 📦 تصغير حجم APK

### 1. تفعيل ProGuard

في `android/app/build.gradle`:

```gradle
buildTypes {
    release {
        minifyEnabled true
        shrinkResources true
        proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
}
```

### 2. تفعيل App Bundle (AAB)

```bash
cd android
./gradlew bundleRelease
```

الملف سيكون في:
```
android/app/build/outputs/bundle/release/app-release.aab
```

### 3. إزالة المعماريات غير المستخدمة

في `android/app/build.gradle`:

```gradle
android {
    splits {
        abi {
            enable true
            reset()
            include "armeabi-v7a", "arm64-v8a"
            universalApk true
        }
    }
}
```

---

## 🚀 بناء APK للبيع

### خطوات سريعة:

```bash
# 1. انتقل للمشروع
cd d:/appsmart/SmartHomeApp

# 2. نظف البناء السابق
cd android
./gradlew clean

# 3. ابنِ APK
./gradlew assembleRelease

# 4. انسخ APK
copy app\build\outputs\apk\release\app-release.apk ..\SmartHomeApp.apk
```

---

## 📊 معلومات APK

### حجم APK المتوقع:
- **بدون تحسين**: ~30-40 MB
- **مع ProGuard**: ~20-25 MB
- **مع App Bundle**: ~15-20 MB

### الأذونات المطلوبة:
```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

---

## 🐛 حل المشاكل

### مشكلة: Build فشل

```bash
cd android
./gradlew clean
./gradlew assembleRelease --stacktrace
```

### مشكلة: Keystore لا يعمل

تأكد من:
- المسار صحيح
- كلمة المرور صحيحة
- الملف موجود في `android/app/`

### مشكلة: APK كبير جداً

- فعّل ProGuard
- استخدم App Bundle
- أزل المكتبات غير المستخدمة

### مشكلة: التطبيق يتوقف عند الفتح

- تحقق من ProGuard rules
- اختبر في Debug mode أولاً
- راجع Logcat للأخطاء

---

## 📱 توزيع APK

### للطلاب:

1. **عبر Google Drive**
   - ارفع APK
   - شارك الرابط

2. **عبر WhatsApp/Telegram**
   - أرسل الملف مباشرة

3. **عبر موقعك**
   - ارفع على استضافة
   - وفر رابط تحميل

### تعليمات التثبيت للطلاب:

```
1. حمّل ملف SmartHomeApp.apk
2. افتح الملف
3. اسمح بالتثبيت من مصادر غير معروفة
4. اضغط "تثبيت"
5. افتح التطبيق
```

---

## 🔐 الأمان

### نصائح مهمة:

1. **احفظ Keystore بأمان**
   - انسخه في عدة أماكن
   - لا تشاركه مع أحد
   - احفظ كلمة المرور

2. **لا ترفع على Git:**
   - `*.keystore`
   - `gradle.properties` (مع كلمات المرور)

3. **استخدم .gitignore:**
```
*.keystore
gradle.properties
```

---

## 📝 Checklist قبل البيع

- [ ] تم اختبار APK على عدة أجهزة
- [ ] الأيقونة مخصصة
- [ ] اسم التطبيق صحيح
- [ ] رقم الإصدار محدث
- [ ] لا توجد أخطاء
- [ ] الحجم مقبول
- [ ] تم التوقيع بـ Keystore
- [ ] تعليمات التثبيت جاهزة

---

## 🎓 نصائح للبيع

1. **وفر نسختين:**
   - APK عادي (للتثبيت المباشر)
   - AAB (للرفع على Play Store)

2. **أضف رقم الإصدار:**
   - `SmartHomeApp_v1.0.0.apk`

3. **وفر دليل:**
   - كيفية التثبيت
   - كيفية الاستخدام
   - حل المشاكل

4. **قدم دعم:**
   - ساعد في التثبيت
   - أجب على الأسئلة
   - حل المشاكل

---

## 🎉 تم!

الآن لديك APK جاهز للبيع! 🚀

**ملف APK موجود في:**
```
SmartHomeApp/android/app/build/outputs/apk/release/app-release.apk
```

**حجم متوقع:** ~20-30 MB

**جاهز للتوزيع!** 📱
