import IntentAppLauncher from './NativeIntentAppLauncher';

export async function openAndroidApp(intentUrl: string): Promise<boolean> {
  return IntentAppLauncher.openAndroidApp(intentUrl);
}

export async function extractAndroidPackageName(
  intentUrl: string
): Promise<string | null> {
  return IntentAppLauncher.extractAndroidPackageName(intentUrl);
}
