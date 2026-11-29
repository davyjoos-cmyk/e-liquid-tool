plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

// Zelfde app-ID en dezelfde sleutel als de telefoon-apk: anders weigert Wear OS de verbinding.
val ksPass = (System.getenv("ELAB_KS_PASS") ?: "").ifBlank { "elablab-hobby" }
val ksFile = file("elab.keystore").takeIf { it.exists() } ?: rootProject.file("../android-extra/elab.keystore")

android {
    namespace = "be.eliquidlab.app"
    compileSdk = 34
    defaultConfig {
        applicationId = "be.eliquidlab.app"
        minSdk = 30
        targetSdk = 34
        versionCode = (System.getenv("APP_CODE") ?: "1").toIntOrNull() ?: 1
        versionName = (System.getenv("APP_VER") ?: "dev") + "-wear"
    }
    signingConfigs {
        create("elab") {
            storeFile = ksFile
            storePassword = ksPass
            keyAlias = "elab"
            keyPassword = ksPass
        }
    }
    buildTypes {
        getByName("debug") { signingConfig = signingConfigs.getByName("elab") }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    buildFeatures { compose = true }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.06.00"))
    implementation("androidx.activity:activity-compose:1.9.2")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.4")
    implementation("androidx.wear.compose:compose-material:1.3.1")
    implementation("androidx.wear.compose:compose-foundation:1.3.1")
    implementation("androidx.wear.tiles:tiles:1.4.0")
    implementation("androidx.wear.protolayout:protolayout:1.2.0")
    implementation("androidx.wear.protolayout:protolayout-expression:1.2.0")
    implementation("com.google.guava:guava:33.2.1-android")
    implementation("com.google.android.gms:play-services-wearable:18.2.0")
    implementation("com.google.android.gms:play-services-location:21.3.0")
    implementation("androidx.health:health-services-client:1.0.0-beta03")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-play-services:1.8.1")
    testImplementation("junit:junit:4.13.2")
}
