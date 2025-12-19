# react-native-intent-app-launcher

Android intent주소를 파싱하여 실행하는 런처 유틸리티

## Installation


```sh
npm install react-native-intent-app-launcher
```


## Usage


```js
import { openAndroidApp, extractAndroidPackageName } from 'react-native-intent-app-launcher';

// ...

openAndroidApp(intentUrl).then((result) => {
    console.log('App opened:', result);
  });

extractAndroidPackageName(intentUrl).then((packageName) => {
Alert.alert('Extracted package name:', packageName);
});
```


## License

MIT
