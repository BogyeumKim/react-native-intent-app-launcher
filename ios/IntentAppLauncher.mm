#import "IntentAppLauncher.h"

@implementation IntentAppLauncher
- (NSNumber *)openAndroidApp:(NSString *)intentUrl { return @(NO); }
- (NSString *)extractAndroidPackageName:(NSString *)intentUrl { return nil; }

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeIntentAppLauncherSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"IntentAppLauncher";
}

@end
