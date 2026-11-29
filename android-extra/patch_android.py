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

# 3. permissies
perms = ['POST_NOTIFICATIONS', 'SCHEDULE_EXACT_ALARM', 'RECEIVE_BOOT_COMPLETED', 'CAMERA']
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
for f in ['MainActivity', 'FolderBackupPlugin', 'WidgetBridgePlugin', 'ElabWidget', 'FillTileService']:
    shutil.copy('android-extra/%s.java' % f, J + f + '.java')
R = 'android/app/src/main/res/'
for root, _, files in os.walk('android-extra/res'):
    for f in files:
        src = os.path.join(root, f)
        dst = R + os.path.relpath(src, 'android-extra/res')
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy(src, dst)
print('android aangepast')
