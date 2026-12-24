package org.marginalia.reader;

import android.app.Activity;
import android.os.Bundle;
import android.os.Build;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import androidx.webkit.WebViewAssetLoader;
import java.io.*;
import java.util.*;
import android.util.Base64;

public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/assets/index.html";
    private static final int IMPORT = 101, EXPORT = 102;
    private WebView web;
    private boolean readingImmersive;
    private void applyReadingMode() {
        if (Build.VERSION.SDK_INT >= 30) {
            android.view.WindowInsetsController controller = getWindow().getInsetsController();
            if(controller != null) {
                controller.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                if(readingImmersive) controller.hide(WindowInsets.Type.systemBars());
                else controller.show(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(readingImmersive ?
                android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | android.view.View.SYSTEM_UI_FLAG_FULLSCREEN : 0);
        }
    }
    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) applyReadingMode();
    }

    private ValueCallback<Uri[]> fileCallback;
    private final ExportBridge bridge = new ExportBridge();

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xff241f1a);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(-1,-1));
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, i) -> {
                Insets b = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                Insets ime = i.getInsets(WindowInsets.Type.ime());
                v.setPadding(b.left,b.top,b.right,Math.max(b.bottom,ime.bottom));
                return i;
            });
            root.requestApplyInsets();
        }
        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportMultipleWindows(false);
        web.addJavascriptInterface(bridge,"MarginaliaAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (HOST.equals(url.getHost())) return loader.shouldInterceptRequest(url);
                return null;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if ("https".equals(url.getScheme()) && HOST.equals(url.getHost()) && "/assets/index.html".equals(url.getPath())) return false;
                if (request.isForMainFrame() && "https".equals(url.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW,url)); } catch (Exception e) { toast("No browser available"); }
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("*/*").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try { startActivityForResult(i, IMPORT); }
                catch (Exception e) { fileCallback.onReceiveValue(null); fileCallback=null; toast("Could not open file picker"); }
                return true;
            }
        });
        web.loadUrl(HOME);
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("window.marginaliaAndroidBack ? window.marginaliaAndroidBack() : false", result -> {
            if (!"true".equals(result)) moveTaskToBack(true);
        });
    }
    private void toast(String text) { runOnUiThread(() -> Toast.makeText(this,text,Toast.LENGTH_LONG).show()); }

    @Override protected void onActivityResult(int req, int result, Intent data) {
        super.onActivityResult(req,result,data);
        if (req == IMPORT && fileCallback != null) {
            ArrayList<Uri> selected=new ArrayList<>();
            if (result==RESULT_OK && data!=null) {
                if(data.getClipData()!=null) for(int j=0;j<data.getClipData().getItemCount();j++) {
                    Uri u=data.getClipData().getItemAt(j).getUri(); if("content".equals(u.getScheme())) selected.add(u);
                } else if (data.getData()!=null && "content".equals(data.getData().getScheme())) selected.add(data.getData());
            }
            fileCallback.onReceiveValue(selected.isEmpty()?null:selected.toArray(new Uri[0]));
            fileCallback=null;
        } else if(req==EXPORT) {
            Uri dest=result==RESULT_OK && data!=null ? data.getData():null;
            bridge.saveTo(dest);
        }
    }

    private final class ExportBridge {
        @JavascriptInterface public void readingMode(boolean enabled) {
            runOnUiThread(() -> {
                if(readingImmersive != enabled) {
                    readingImmersive = enabled;
                    applyReadingMode();
                }
            });
        }
        @JavascriptInterface public void pageHaptic() {
            runOnUiThread(() -> {
                if(web != null) web.performHapticFeedback(android.view.HapticFeedbackConstants.CLOCK_TICK);
            });
        }
        @JavascriptInterface public boolean wifiReady() {
            android.net.ConnectivityManager m = getSystemService(android.net.ConnectivityManager.class);
            android.net.NetworkCapabilities n = m.getNetworkCapabilities(m.getActiveNetwork());
            return n != null && n.hasTransport(android.net.NetworkCapabilities.TRANSPORT_WIFI) && n.hasCapability(android.net.NetworkCapabilities.NET_CAPABILITY_NOT_METERED);
        }
        private String token, name, mime;
        private File temp;
        private OutputStream stream;
        private long expected, received;
        private boolean pending;
        @JavascriptInterface public synchronized String beginExport(String suggested,String type,long size) {
            if(token!=null || size<0 || size>536870912L) return "";
            try {
                name=suggested.replaceAll("[^a-zA-Z0-9._ -]","_");
                if(name.isEmpty()) name="Marginalia-backup.json";
                if(name.length()>150) name=name.substring(0,150);
                mime=type.matches("[a-zA-Z0-9.+-]+/[a-zA-Z0-9.+-]+")?type:"application/octet-stream";
                temp=File.createTempFile("marginalia-export-",".tmp",getCacheDir());
                stream=new BufferedOutputStream(new FileOutputStream(temp));
                expected=size; received=0; pending=false;
                token=UUID.randomUUID().toString();
                return token;
            } catch(Exception e) { clear(); return ""; }
        }
        @JavascriptInterface public synchronized boolean appendExport(String t,String chunk) {
            if(token==null || !token.equals(t) || pending || chunk.length()>300000) return false;
            try {
                byte[] bytes=Base64.decode(chunk,Base64.DEFAULT);
                if(received+bytes.length>expected) return false;
                stream.write(bytes); received+=bytes.length; return true;
            } catch(Exception e) { clear(); return false; }
        }
        @JavascriptInterface public synchronized boolean finishExport(String t) {
            if(token==null || !token.equals(t) || pending || received!=expected) return false;
            try {
                stream.close(); stream=null; pending=true;
                runOnUiThread(() -> {
                    try {
                        Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime);
                        i.putExtra(Intent.EXTRA_TITLE,name); startActivityForResult(i,EXPORT);
                    } catch(Exception e) { synchronized(this){clear();} toast("Could not open save dialog"); }
                });
                return true;
            } catch(Exception e) { clear(); return false; }
        }
        @JavascriptInterface public synchronized void cancelExport(String t) {
            if(token!=null && token.equals(t) && !pending) clear();
        }
        synchronized void saveTo(Uri dest) {
            if(!pending || temp==null) return;
            if(dest==null || !"content".equals(dest.getScheme())) { clear(); return; }
            File source=temp;
            new Thread(() -> {
                try (InputStream in=new BufferedInputStream(new FileInputStream(source));
                     OutputStream out=getContentResolver().openOutputStream(dest,"w")) {
                    if(out==null) throw new IOException("No destination");
                    byte[] buf=new byte[65536]; int n;
                    while((n=in.read(buf))!=-1) out.write(buf,0,n);
                    out.flush(); toast("Marginalia export saved");
                } catch(Exception e) { toast("Export failed. Please try again."); }
                finally { synchronized(this){clear();} }
            }).start();
        }
        synchronized void clear() {
            if(stream!=null) try {stream.close();} catch(IOException ignored){}
            stream=null; if(temp!=null) temp.delete(); temp=null; token=null; pending=false;
        }
    }
    @Override protected void onDestroy() {
        if(fileCallback!=null) {fileCallback.onReceiveValue(null); fileCallback=null;}
        if(web!=null) {web.removeJavascriptInterface("MarginaliaAndroid"); web.destroy();}
        super.onDestroy();
    }
}
