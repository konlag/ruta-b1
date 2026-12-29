package ar.ruta.b1;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.view.*;
public class Main extends Activity {
 public void onCreate(Bundle b){
  super.onCreate(b);
  WebView v=new WebView(this);
  setContentView(v);
  v.setOnApplyWindowInsetsListener((view,insets)->{
   view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
   return insets;
  });
  v.requestApplyInsets();
  v.getSettings().setJavaScriptEnabled(true);
  v.getSettings().setDomStorageEnabled(true);
  v.getSettings().setAllowFileAccess(false);
  v.getSettings().setAllowContentAccess(false);
  v.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request){return true;}
  });
  v.loadUrl("file:///android_asset/index.html");
 }
}
