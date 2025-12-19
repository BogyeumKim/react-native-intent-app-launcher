import { Text, View, StyleSheet, Alert } from 'react-native';
import { openAndroidApp, extractAndroidPackageName } from 'react-native-intent-app-launcher';

const intentUrl = 'intent://TID=25121900000000000000#Intent;scheme=ispmobile;package=kvp.jjy.MispAndroid320;end;';

export default function App() {

  openAndroidApp(intentUrl).then((result) => {
    console.log('App opened:', result);
  });

  extractAndroidPackageName(intentUrl).then((packageName) => {
    Alert.alert('Extracted package name:', packageName);
  });

  return (
    <View style={styles.container}>
      <Text>Test App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
