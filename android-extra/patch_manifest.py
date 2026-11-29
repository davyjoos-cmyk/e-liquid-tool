import sys
p = 'android/app/src/main/AndroidManifest.xml'
s = open(p, encoding='utf-8').read()
f = ('<intent-filter><action android:name="android.intent.action.SEND"/>'
     '<category android:name="android.intent.category.DEFAULT"/>'
     '<data android:mimeType="text/plain"/></intent-filter>\n        ')
assert 'android.intent.action.SEND' not in s
i = s.index('</activity>')
s = s[:i] + f + s[i:]
open(p, 'w', encoding='utf-8').write(s)
print('manifest gepatcht')
