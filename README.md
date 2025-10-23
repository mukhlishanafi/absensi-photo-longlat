# Siabuh

repository projek siabuh - absensi subuh

link playstore: https://play.google.com/store/apps/details?id=com.absensi.siabuh

link appstore: `in progress`

## Instruksi

clone repository inim kemudian jalankan perintah berikut
```
$ yarn
atau
$ npm install

$ npx pod-install ios
atau
$ cd ios/ && pod install && cd ..
```

## Troubleshooting

### 'folly/folly-config.h' file not found
jika terjadi error seperti ini:
```
'folly/folly-config.h' file not found 
atau
'folly/Portability.h' file not found
```

hapus folder /ios/pods dan install ulang pods, atau jalankan perintah berikut:
```
$ rm -rf $TMPDIR/metro-* && rm -rf $TMPDIR/haste-* && watchman watch-del-all && npm cache clean --force && npm cache verify && rm -rf ios/build && rm -rf node_modules/ && yarn

$ rm -rf pods && pod install
```
sumber : https://stackoverflow.com/questions/56407435/folly-folly-config-h-file-not-found

### react-native-vector-icons
jika terjadi error saat running ios yang disebabkan file `*.ttf`, contoh error:
```
error: Multiple commands produce '/Users/UserName/Library/Developer/Xcode/DerivedData/siabuh-cbtysdsdwsywyiftnemcunrnhagb/Build/Products/Debug-iphonesimulator/siabuh.app/Entypo.ttf':
```

lakukan:
```
1. buka xcode 
2. klik 'siabuh.xcworkspace'
3. pilih project 'siabuh'
4. buka tab 'Build Phase' 
5. buka 'Copy Bundle Resources'
6. hapus semua file *.ttf
```
sumber: https://github.com/oblador/react-native-vector-icons/issues/1074

untuk error sejenis: https://github.com/facebook/react-native/issues/20492
