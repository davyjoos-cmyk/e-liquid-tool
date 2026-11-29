"""Past het door Capacitor gemaakte Android-project aan: deelmenu, snelkoppelingen, widget, tegel, permissies."""
import re, shutil, os

M = 'android/app/src/main/AndroidManifest.xml'
s = open(M, encoding='utf-8').read()

def ins_before(s, tag, text, marker):
    assert tag in s, tag
    if marker in s:
        return s
    i = s.index(tag)
    return s[:i] + text + '\n        ' + s[i:]

# 1. in de activity: deelmenu + snelkoppelingen
s = ins_before(s, '</activity>',
    '<intent-filter><action android:name="android.intent.action.SEND"/>'
    '<category android:name="android.intent.category.DEFAULT"/>'
    '<data android:mimeType="text/plain"/></intent-filter>\n'
    '        <meta-data android:name="android.app.shortcuts" android:resource="@xml/shortcuts"/>',
    'android.intent.action.SEND')

# 2. in de application: widget, tegel, scanner-module
s = ins_before(s, '</application>',
    '<receiver android:name=".ElabWidget" android:exported="false">'
    '<intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE"/></intent-filter>'
    '<meta-data android:name="android.appwidget.provider" android:resource="@xml/elab_widget_info"/></receiver>\n'
    '        <service android:name=".FillTileService" android:icon="@drawable/ic_tile" '
    'android:label="@string/tile_fill" android:permission="android.permission.BIND_QUICK_SETTINGS_TILE" '
    'android:exported="true"><intent-filter><action android:name="android.service.quicksettings.action.QS_TILE"/></intent-filter></service>\n'
    '        <meta-data android:name="com.google.mlkit.vision.DEPENDENCIES" android:value="barcode_ui"/>',
    '.ElabWidget')

# 2b. horloge: ontvangt vullingen van de Wear OS-app
s = ins_before(s, '</application>',
    '<service android:name=".WatchListenerService" android:exported="true">'
    '<intent-filter><action android:name="com.google.android.gms.wearable.DATA_CHANGED"/>'
    '<data android:scheme="wear" android:host="*" android:pathPrefix="/fill"/>'
    '<data android:scheme="wear" android:host="*" android:pathPrefix="/undo"/></intent-filter></service>',
    '.WatchListenerService')

s = ins_before(s, '</application>',
    '<receiver android:name=".SteepWidget" android:exported="false">'
    '<intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE"/></intent-filter>'
    '<meta-data android:name="android.appwidget.provider" android:resource="@xml/steep_widget_info"/></receiver>\n'
    '        <receiver android:name=".StockWidget" android:exported="false">'
    '<intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE"/></intent-filter>'
    '<meta-data android:name="android.appwidget.provider" android:resource="@xml/stock_widget_info"/></receiver>',
    '.SteepWidget')

# 3. permissies
perms = ['POST_NOTIFICATIONS', 'SCHEDULE_EXACT_ALARM', 'RECEIVE_BOOT_COMPLETED', 'CAMERA',
         'REQUEST_INSTALL_PACKAGES', 'READ_CALENDAR', 'WRITE_CALENDAR',
         'ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION']
add = ''.join('    <uses-permission android:name="android.permission.%s" />\n' % p
              for p in perms if 'android.permission.%s"' % p not in s)
if add:
    i = s.rindex('</manifest>')
    s = s[:i] + add + s[i:]
open(M, 'w', encoding='utf-8').write(s)

# 4. minSdk 23 voor de scanner
V = 'android/variables.gradle'
v = open(V, encoding='utf-8').read()
v = re.sub(r'minSdkVersion\s*=\s*\d+', 'minSdkVersion = 23', v)
open(V, 'w', encoding='utf-8').write(v)

# 5. Java en resources kopiëren
J = 'android/app/src/main/java/be/eliquidlab/app/'
for f in ['MainActivity', 'FolderBackupPlugin', 'WidgetBridgePlugin', 'ElabWidget', 'FillTileService',
          'AppUpdatePlugin', 'OcrPlugin', 'LabelPrintPlugin', 'ElabCalendarPlugin', 'TextWidget', 'SteepWidget', 'StockWidget',
          'WatchBridgePlugin', 'WatchListenerService']:
    shutil.copy('android-extra/%s.java' % f, J + f + '.java')
R = 'android/app/src/main/res/'
for root, _, files in os.walk('android-extra/res'):
    for f in files:
        src = os.path.join(root, f)
        dst = R + os.path.relpath(src, 'android-extra/res')
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy(src, dst)

# 6. gradle: tekstherkenning, versie en vaste handtekening (zodat updates over de oude apk heen kunnen)
G = 'android/app/build.gradle'
g = open(G, encoding='utf-8').read()
if 'text-recognition' not in g:
    g, n = re.subn(r'(?m)^dependencies \{', 'dependencies {\n    implementation "com.google.mlkit:text-recognition:16.0.0"', g, count=1)
    assert n == 1, 'dependencies-blok niet gevonden'
if 'play-services-wearable' not in g:
    g, n = re.subn(r'(?m)^dependencies \{', 'dependencies {\n    implementation "com.google.android.gms:play-services-wearable:18.2.0"', g, count=1)
    assert n == 1, 'dependencies-blok niet gevonden (wearable)'
ver = os.environ.get('APP_VER', '')
code = os.environ.get('APP_CODE', '')
if ver:
    g = re.sub(r'versionName\s+"[^"]*"', 'versionName "%s"' % ver, g)
if code.isdigit():
    g = re.sub(r'versionCode\s+\d+', 'versionCode %s' % code, g)
ks_b64 = os.environ.get('ELAB_KS_B64', '').strip()
KS = 'android/app/elab.keystore'
if ks_b64:
    import base64
    open(KS, 'wb').write(base64.b64decode(ks_b64))
elif os.path.exists('android-extra/elab.keystore'):
    shutil.copy('android-extra/elab.keystore', KS)
if os.path.exists(KS) and 'signingConfigs.elab' not in g:
    pw = os.environ.get('ELAB_KS_PASS', '').strip() or 'elablab-hobby'
    g, n = re.subn(r'(?m)^android \{', 'android {\n    signingConfigs {\n        elab {\n            storeFile file("elab.keystore")\n'
                   '            storePassword "%s"\n            keyAlias "elab"\n            keyPassword "%s"\n        }\n    }' % (pw, pw), g, count=1)
    assert n == 1, 'android-blok niet gevonden'
    g, n = re.subn(r'(?m)^(\s*)buildTypes \{', r'\1buildTypes {\n\1    debug { signingConfig signingConfigs.elab }', g, count=1)
    assert n == 1, 'buildTypes niet gevonden'
open(G, 'w', encoding='utf-8').write(g)
print('android aangepast')
