package com.intentapplauncher
import android.content.Intent

import android.net.Uri
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = IntentAppLauncherModule.NAME)
class IntentAppLauncherModule(reactContext: ReactApplicationContext) :
  NativeIntentAppLauncherSpec(reactContext) {

  override fun getName(): String {
    return NAME
  }

  override fun openAndroidApp(intentUrl: String): Boolean {
    return try {
      val intent = Intent.parseUri(intentUrl, Intent.URI_INTENT_SCHEME)
      intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
      reactApplicationContext.startActivity(intent)
      true
    } catch (e: Exception) {
      false
    }
  }

  override fun extractAndroidPackageName(intentUrl: String): String? {
    return try {
      val intent = Intent.parseUri(intentUrl, Intent.URI_INTENT_SCHEME)
      intent.`package`
    } catch (e: Exception) {
      null
    }
  }

  companion object {
    const val NAME = "IntentAppLauncher"
  }
}
