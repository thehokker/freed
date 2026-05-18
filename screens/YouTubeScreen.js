import React, { useRef } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { youtubeScript } from '../scripts/youtube';

const CHROME_USER_AGENT =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';

export default function YouTubeScreen({ settings }) {
  const webViewRef = useRef(null);

  const activeSettings = settings || {
    showHomeFeed: false,
    showSubscriptions: true,
    showShorts: false,
    showComments: true,
    showRecommended: false,
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <WebView
        ref={webViewRef}
        source={{ uri: 'https://m.youtube.com' }}
        userAgent={CHROME_USER_AGENT}
        injectedJavaScript={youtubeScript(activeSettings)}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        renderLoading={() => (
          <ActivityIndicator
            style={styles.loader}
            size="large"
            color="#FF0000"
          />
        )}
        onError={(e) => console.log('Error WebView:', e.nativeEvent)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
  },
});