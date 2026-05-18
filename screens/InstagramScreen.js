import React, { useRef } from 'react';
import { StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { instagramScript } from '../scripts/instagram';

const CHROME_USER_AGENT =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';

export default function InstagramScreen({ settings }) {
  const webViewRef = useRef(null);

  const activeSettings = settings || {
    showFeed: false,
    showExplore: false,
    showReels: false,
    showSuggestions: false,
  };

  // A small script that runs before content loads to immediately hide any
  // feed container and potential loading spinners to avoid flicker. The
  // full script (instagramScript) will manage toggling this off when a
  // login form is detected.
  const beforeScript = `(function(){
    try{
      const s = document.createElement('style');
      s.id = 'freed-before-style';
      s.textContent = '\n        html, body, #react-root, main { visibility: hidden !important; opacity: 0 !important; height: 1px !important; overflow: hidden !important; }\n        main article, main [role="feed"], [data-testid="post-container"], [aria-busy="true"], [role="status"], [class*="spinner"], [class*="loading"], svg { display: none !important; visibility: hidden !important; opacity: 0 !important; }\n        body { background: #fff !important; }\n      ';
      document.head && document.head.appendChild(s);
      // overlay to hide any initial content flash; pointer-events none so it
      // doesn't block interaction (we will remove it on login detection).
      const overlay = document.createElement('div');
      overlay.id = 'freed-overlay';
      overlay.style.cssText = 'position:fixed; inset:0; background:#fff; z-index:2147483647; pointer-events:none;';
      document.documentElement && document.documentElement.appendChild(overlay);
    }catch(e){}
  })();`;

  // Also provide network interception to block common feed/graphql requests
  // before they fetch data (helps prevent initial feed content from flashing).
  // This runs very early and only blocks likely feed endpoints.
  const networkBlocker = `(function(){
    try{
      // simple matcher for feed/graphql endpoints
      const blockRE = /(\/graphql\/query\/|graphql\/query|\/api\/v1\/feed|\/api\/v1\/home|\/feed\?|timeline|rank_token)/i;

      if (window.fetch) {
        window.__freed_fetch = window.fetch;
        window.fetch = function(input, init) {
          try{
            const url = (typeof input === 'string') ? input : (input && input.url) || '';
            if (blockRE.test(url)) {
              return Promise.resolve(new Response(JSON.stringify({}), { status: 200, headers: { 'Content-Type': 'application/json' } }));
            }
          }catch(e){}
          return window.__freed_fetch.apply(this, arguments);
        };
      }

      // XMLHttpRequest shim
      (function(){
        const origOpen = XMLHttpRequest.prototype.open;
        const origSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.open = function(method, url) {
          try{ this.__freed_url = url; }catch(e){}
          return origOpen.apply(this, arguments);
        };
        XMLHttpRequest.prototype.send = function() {
          try{
            const url = this.__freed_url || '';
            if (blockRE.test(url)) {
              // simulate a successful empty response
              this.readyState = 4;
              this.status = 200;
              this.responseText = '{}';
              if (typeof this.onreadystatechange === 'function') try{ this.onreadystatechange(); }catch(e){}
              if (typeof this.onload === 'function') try{ this.onload(); }catch(e){}
              return;
            }
          }catch(e){}
          return origSend.apply(this, arguments);
        };
      })();
    }catch(e){}
  })();`;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <WebView
        ref={webViewRef}
        source={{
          uri: 'https://www.instagram.com',
          headers: {
            'Accept-Language': 'es-MX,es;q=0.9',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          }
        }}
        userAgent={CHROME_USER_AGENT}
        injectedJavaScriptBeforeContentLoaded={beforeScript + networkBlocker}
        injectedJavaScript={instagramScript(activeSettings)}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        sharedCookiesEnabled={true}
        thirdPartyCookiesEnabled={true}
        mixedContentMode="always"
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        startInLoadingState={false}
        forceDarkOn={false}
        backgroundColor="#ffffff"
        renderLoading={() => null}
        onError={(e) => console.log('Error WebView:', e.nativeEvent)}
        onHttpError={(e) => console.log('HTTP Error:', e.nativeEvent)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
  },
});
