# كود ESP32 للتحكم في LED عبر ESP RainMaker

## المتطلبات
- ESP32 Development Board
- LED + مقاومة 220Ω
- كابل USB للبرمجة
- Arduino IDE مع مكتبة ESP RainMaker

## تثبيت المكتبات المطلوبة

1. افتح Arduino IDE
2. اذهب إلى Tools > Board > Boards Manager
3. ابحث عن "ESP32" وقم بتثبيته
4. اذهب إلى Sketch > Include Library > Manage Libraries
5. ابحث عن "RainMaker" وقم بتثبيت "ESP RainMaker"

## كود ESP32 الكامل

```cpp
#include "RMaker.h"
#include "WiFi.h"
#include "WiFiProv.h"

// GPIO للتحكم في LED
#define LED_PIN 2  // يمكنك تغيير الرقم حسب توصيل LED

// اسم الجهاز
const char *device_name = "Smart LED";
const char *service_name = "PROV_LED";
const char *pop = "12345678";  // Proof of Possession

// متغيرات RainMaker
static Switch my_switch("LED", &LED_PIN);

void sysProvEvent(arduino_event_t *sys_event)
{
    switch (sys_event->event_id) {
        case ARDUINO_EVENT_PROV_START:
            Serial.println("Provisioning Started");
            break;
        case ARDUINO_EVENT_PROV_CRED_RECV:
            Serial.println("Received Wi-Fi credentials");
            Serial.print("SSID: ");
            Serial.println((const char *) sys_event->event_info.prov_cred_recv.ssid);
            break;
        case ARDUINO_EVENT_PROV_CRED_SUCCESS:
            Serial.println("Provisioning Successful");
            break;
        case ARDUINO_EVENT_PROV_END:
            Serial.println("Provisioning Ended");
            break;
        default:
            break;
    }
}

void write_callback(Device *device, Param *param, const param_val_t val, void *priv_data, write_ctx_t *ctx)
{
    const char *device_name = device->getDeviceName();
    const char *param_name = param->getParamName();

    if (strcmp(param_name, "Power") == 0) {
        Serial.printf("Received value = %s for %s - %s\n", val.val.b ? "true" : "false", device_name, param_name);
        bool power_state = val.val.b;
        
        // التحكم في LED
        digitalWrite(LED_PIN, power_state);
        
        // تحديث الحالة في RainMaker
        param->updateAndReport(val);
    }
}

void setup()
{
    Serial.begin(115200);
    
    // إعداد GPIO
    pinMode(LED_PIN, OUTPUT);
    digitalWrite(LED_PIN, LOW);

    // تهيئة Node
    Node my_node;
    my_node = RMaker.initNode(device_name);

    // إضافة Switch device
    my_switch.addCb(write_callback);
    my_node.addDevice(my_switch);

    // بدء RainMaker
    RMaker.enableOTA(OTA_USING_PARAMS);
    RMaker.enableTZService();
    RMaker.enableSchedule();

    Serial.println("Starting ESP-RainMaker");
    RMaker.start();

    // بدء WiFi Provisioning
    WiFiProv.beginProvision(WIFI_PROV_SCHEME_BLE, WIFI_PROV_SCHEME_HANDLER_FREE_BTDM, 
                           WIFI_PROV_SECURITY_1, pop, service_name);
}

void loop()
{
    // يمكنك إضافة كود إضافي هنا إذا لزم الأمر
    delay(100);
}
```

## كود محسّن مع دعم السطوع (PWM)

```cpp
#include "RMaker.h"
#include "WiFi.h"
#include "WiFiProv.h"

#define LED_PIN 2
#define PWM_CHANNEL 0
#define PWM_FREQ 5000
#define PWM_RESOLUTION 8

const char *device_name = "Smart LED";
const char *service_name = "PROV_LED";
const char *pop = "12345678";

static LightBulb my_light("LED");
bool power_state = false;
int brightness = 100;

void sysProvEvent(arduino_event_t *sys_event)
{
    switch (sys_event->event_id) {
        case ARDUINO_EVENT_PROV_START:
            Serial.println("Provisioning Started");
            break;
        case ARDUINO_EVENT_PROV_CRED_SUCCESS:
            Serial.println("Provisioning Successful");
            break;
        default:
            break;
    }
}

void updateLED()
{
    if (power_state) {
        int pwm_value = map(brightness, 0, 100, 0, 255);
        ledcWrite(PWM_CHANNEL, pwm_value);
        Serial.printf("LED ON - Brightness: %d%%\n", brightness);
    } else {
        ledcWrite(PWM_CHANNEL, 0);
        Serial.println("LED OFF");
    }
}

void write_callback(Device *device, Param *param, const param_val_t val, void *priv_data, write_ctx_t *ctx)
{
    const char *param_name = param->getParamName();

    if (strcmp(param_name, "Power") == 0) {
        power_state = val.val.b;
        param->updateAndReport(val);
        updateLED();
    } 
    else if (strcmp(param_name, "Brightness") == 0) {
        brightness = val.val.i;
        param->updateAndReport(val);
        updateLED();
    }
}

void setup()
{
    Serial.begin(115200);
    
    // إعداد PWM
    ledcSetup(PWM_CHANNEL, PWM_FREQ, PWM_RESOLUTION);
    ledcAttachPin(LED_PIN, PWM_CHANNEL);
    ledcWrite(PWM_CHANNEL, 0);

    // تهيئة Node
    Node my_node;
    my_node = RMaker.initNode(device_name);

    // إضافة Light device مع السطوع
    my_light.addCb(write_callback);
    my_light.addPowerParam(power_state);
    my_light.addBrightnessParam(brightness);
    
    my_node.addDevice(my_light);

    // بدء RainMaker
    RMaker.enableOTA(OTA_USING_PARAMS);
    RMaker.enableTZService();
    RMaker.enableSchedule();

    Serial.println("Starting ESP-RainMaker");
    RMaker.start();

    WiFiProv.beginProvision(WIFI_PROV_SCHEME_BLE, WIFI_PROV_SCHEME_HANDLER_FREE_BTDM, 
                           WIFI_PROV_SECURITY_1, pop, service_name);
}

void loop()
{
    delay(100);
}
```

## خطوات التشغيل

### 1. رفع الكود إلى ESP32
1. افتح Arduino IDE
2. انسخ الكود أعلاه
3. اختر Board: "ESP32 Dev Module"
4. اختر المنفذ الصحيح
5. اضغط Upload

### 2. توصيل ESP32 بـ WiFi
1. حمّل تطبيق "ESP BLE Provisioning" من:
   - [Android](https://play.google.com/store/apps/details?id=com.espressif.provble)
   - [iOS](https://apps.apple.com/app/esp-ble-provisioning/id1473590141)

2. افتح التطبيق واضغط "Provision New Device"
3. اختر جهازك (PROV_LED)
4. أدخل POP: `12345678`
5. اختر شبكة WiFi وأدخل كلمة المرور
6. انتظر حتى يتم الاتصال

### 3. ربط الجهاز بحسابك
1. بعد الاتصال بـ WiFi، سيظهر الجهاز في حسابك على ESP RainMaker
2. افتح تطبيق SmartHomeApp الذي قمنا بتطويره
3. سجل الدخول بحسابك
4. ستجد الجهاز في قائمة الأجهزة
5. اضغط عليه للتحكم في LED

## توصيل الدوائر

### توصيل LED بسيط:
```
ESP32 GPIO2 ----[220Ω]----[LED]----GND
```

### توصيل LED مع PWM (للسطوع):
```
ESP32 GPIO2 ----[220Ω]----[LED]----GND
```

## استكشاف الأخطاء

### المشكلة: ESP32 لا يظهر في Bluetooth
**الحل:** 
- تأكد من تفعيل Bluetooth على هاتفك
- أعد تشغيل ESP32
- تأكد من رفع الكود بنجاح

### المشكلة: لا يتصل بـ WiFi
**الحل:**
- تأكد من صحة كلمة مرور WiFi
- تأكد أن WiFi يعمل على 2.4GHz (ESP32 لا يدعم 5GHz)
- تأكد من قوة الإشارة

### المشكلة: الجهاز لا يظهر في التطبيق
**الحل:**
- تأكد من تسجيل الدخول بنفس الحساب المستخدم في Provisioning
- انتظر دقيقة وحدّث قائمة الأجهزة
- تأكد من اتصال ESP32 بالإنترنت (LED على اللوحة يجب أن يكون ثابت)

## ملاحظات مهمة

1. **POP (Proof of Possession)**: يمكنك تغيير `12345678` إلى أي رقم تريده
2. **GPIO Pin**: يمكنك تغيير `LED_PIN` حسب توصيلك
3. **اسم الجهاز**: يمكنك تغيير `device_name` و `service_name`
4. **الأمان**: في الإنتاج، استخدم POP فريد لكل جهاز

## موارد إضافية

- [ESP RainMaker Documentation](https://rainmaker.espressif.com/docs/get-started.html)
- [ESP32 Arduino Core](https://github.com/espressif/arduino-esp32)
- [ESP RainMaker Examples](https://github.com/espressif/esp-rainmaker/tree/master/examples)
