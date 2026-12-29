#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
bt=${BT:-$ANDROID_HOME/build-tools/35.0.0}
jar=${PLATFORM:-$ANDROID_HOME/platforms/android-35/android.jar}
mkdir -p out
"$bt/aapt" package -f -M android/AndroidManifest.xml -S android/res -A web -I "$jar" -F out/raw.apk
if [ -n "${ECJ:-}" ];then
 java -jar "$ECJ" -8 -proc:none -warn:none -classpath "$jar" -d out android/Main.java
else
 javac --release 8 -cp "$jar" -d out android/Main.java
fi
"$bt/d8" --min-api 26 --lib "$jar" --output out out/ar/ruta/b1/*.class
(cd out && zip -q raw.apk classes.dex)
"$bt/zipalign" -f 4 out/raw.apk out/aligned.apk
if [ ! -f out/debug.jks ]; then
 keytool -genkeypair -alias debug -keyalg RSA -keysize 2048 -validity 10000 -keystore out/debug.jks -storepass android -keypass android -dname "CN=Ruta B1 Debug"
fi
"$bt/apksigner" sign --ks out/debug.jks --ks-pass pass:android --out out/Ruta-B1-debug.apk out/aligned.apk
"$bt/apksigner" verify --verbose out/Ruta-B1-debug.apk
