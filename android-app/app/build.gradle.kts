plugins {
 id("com.android.application") version "8.7.3"
 id("org.jetbrains.kotlin.android") version "2.0.21"
 id("org.jetbrains.kotlin.plugin.compose") version "2.0.21"
}
android {
 namespace = "com.babekilla.aimusicclub"
 compileSdk = 35
 defaultConfig {
  applicationId = "com.babekilla.aimusicclub"
  minSdk = 24
  targetSdk = 35
  versionCode = 1
  versionName = "0.1.0"
 }
 buildFeatures { compose = true }
 compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
 kotlinOptions { jvmTarget = "17" }
}
dependencies {
 implementation(platform("androidx.compose:compose-bom:2024.12.01"))
 implementation("androidx.activity:activity-compose:1.9.3")
 implementation("androidx.compose.material3:material3")
 implementation("androidx.media3:media3-exoplayer:1.5.1")
}
