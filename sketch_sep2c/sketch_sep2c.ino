#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>
#include <ArduinoJson.h>

const char* ssid = "Fahim";
const char* password = "asdfg12345";

const char* serverURL = "http://192.168.0.110/plant-monitoring/receive_data.php";

#define DHT_PIN 22
#define DHT_TYPE DHT11
#define SOIL_MOISTURE_PIN 34
#define LDR_PIN 32

DHT dht(DHT_PIN, DHT_TYPE);

const int dry_soil = 4095;
const int wet_soil = 1500;

float temperature = 0;
float humidity = 0;
int soilMoisture = 0;
int lightIntensity = 0;

void setup() {
  Serial.begin(115200);
  Serial.println("=== ESP32 Plant Monitoring System ===");
  dht.begin();
  Serial.println("DHT11 sensor initialized");
  pinMode(LDR_PIN, INPUT);
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println();
  Serial.print("WiFi connected successfully!");
  Serial.print("IP address: ");
  Serial.println(WiFi.localIP());
  Serial.print("Server URL: ");
  Serial.println(serverURL);
  Serial.println("=================================");
  testSensors();
}

void loop() {
  Serial.println("\n=== Reading Sensors ===");
  temperature = dht.readTemperature();
  humidity = dht.readHumidity();
  int soilMoistureRaw = analogRead(SOIL_MOISTURE_PIN);
  int lightIntensityRaw = analogRead(LDR_PIN);
  soilMoisture = map(soilMoistureRaw, dry_soil, wet_soil, 0, 100);
  soilMoisture = constrain(soilMoisture, 0, 100);
  lightIntensity = map(lightIntensityRaw, 0, 4095, 0, 100);
  lightIntensity = constrain(lightIntensity, 0, 100);
  if (isnan(temperature) || isnan(humidity)) {
    Serial.println("❌ Failed to read from DHT sensor!");
    temperature = 0;
    humidity = 0;
  }
  Serial.printf("🌡️  Temperature: %.1f°C\n", temperature);
  Serial.printf("💧 Humidity: %.1f%%\n", humidity);
  Serial.printf("🌱 Soil Moisture: %d%% (Raw: %d)\n", soilMoisture, soilMoistureRaw);
  Serial.printf("☀️  Light Intensity: %d%% (Raw: %d)\n", lightIntensity, lightIntensityRaw);
  checkSensorStatus();
  if (WiFi.status() == WL_CONNECTED) {
    sendDataToServer(temperature, humidity, soilMoisture, lightIntensity);
  } else {
    Serial.println("❌ WiFi not connected, attempting reconnection...");
    WiFi.reconnect();
  }
  Serial.println("======================");
  Serial.println("⏳ Waiting 30 seconds for next reading...\n");
  delay(30000);
}

void sendDataToServer(float temp, float hum, int soil, int light) {
  HTTPClient http;
  http.begin(serverURL);
  http.addHeader("Content-Type", "application/x-www-form-urlencoded");
  http.setTimeout(10000);
  String postData = "temperature=" + String(temp, 1) + 
                   "&humidity=" + String(hum, 1) + 
                   "&soil_moisture=" + String(soil) + 
                   "&light_intensity=" + String(light);
  Serial.println("📤 Sending data to server...");
  Serial.println("Data: " + postData);
  int httpResponseCode = http.POST(postData);
  if (httpResponseCode > 0) {
    String response = http.getString();
    Serial.printf("✅ Server response (%d): %s\n", httpResponseCode, response.c_str());
  } else {
    Serial.printf("❌ HTTP Error: %d\n", httpResponseCode);
    Serial.println("Check your server URL and network connection");
  }
  http.end();
}

void testSensors() {
  Serial.println("\n🔧 Testing sensors...");
  float testTemp = dht.readTemperature();
  float testHum = dht.readHumidity();
  if (!isnan(testTemp) && !isnan(testHum)) {
    Serial.println("✅ DHT11 sensor working");
  } else {
    Serial.println("❌ DHT11 sensor not working - check connections");
  }
  int testSoil = analogRead(SOIL_MOISTURE_PIN);
  if (testSoil > 0) {
    Serial.println("✅ Soil moisture sensor working");
  } else {
    Serial.println("❌ Soil moisture sensor not working - check connections");
  }
  int testLDR = analogRead(LDR_PIN);
  Serial.printf("✅ LDR sensor reading: %d\n", testLDR);
  Serial.println("🔧 Sensor test complete\n");
}

void checkSensorStatus() {
  if (temperature < 15) {
    Serial.println("🥶 Temperature too LOW - plant may be cold");
  } else if (temperature > 35) {
    Serial.println("🔥 Temperature too HIGH - plant may be overheating");
  } else {
    Serial.println("✅ Temperature is optimal");
  }
  if (humidity < 30) {
    Serial.println("🏜️  Humidity too LOW - air is too dry");
  } else if (humidity > 80) {
    Serial.println("🌊 Humidity too HIGH - air is too humid");
  } else {
    Serial.println("✅ Humidity is optimal");
  }
  if (soilMoisture < 20) {
    Serial.println("🌵 Soil too DRY - plant needs watering!");
  } else if (soilMoisture > 80) {
    Serial.println("🌊 Soil too WET - reduce watering");
  } else {
    Serial.println("✅ Soil moisture is optimal");
  }
  if (lightIntensity < 30) {
    Serial.println("🌙 Light too LOW - plant needs more light");
  } else if (lightIntensity > 90) {
    Serial.println("☀️  Light too HIGH - plant may need shade");
  } else {
    Serial.println("✅ Light intensity is optimal");
  }
}

void printNetworkInfo() {
  Serial.println("\n📶 Network Information:");
  Serial.print("ESP32 IP: ");
  Serial.println(WiFi.localIP());
  Serial.print("Gateway: ");
  Serial.println(WiFi.gatewayIP());
  Serial.print("Subnet: ");
  Serial.println(WiFi.subnetMask());
  Serial.print("DNS: ");
  Serial.println(WiFi.dnsIP());
  Serial.println();
}
