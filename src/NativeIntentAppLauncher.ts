import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  openAndroidApp(intentUrl: string): boolean;
  extractAndroidPackageName(intentUrl: string): string | null;
}

export default TurboModuleRegistry.getEnforcing<Spec>('IntentAppLauncher');
