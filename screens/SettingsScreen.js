import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Switch,
  ScrollView,
} from 'react-native';

const SettingRow = ({ label, description, value, onValueChange }) => (
  <View style={styles.row}>
    <View style={styles.rowText}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowDescription}>{description}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: '#ddd', true: '#4CAF50' }}
      thumbColor={value ? '#fff' : '#fff'}
    />
  </View>
);

export default function SettingsScreen({ settings, onSettingChange }) {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.sectionTitle}>YouTube</Text>
      <View style={styles.card}>
        <SettingRow
          label="Feed de inicio"
          description="Videos recomendados al abrir YouTube"
          value={settings.youtube.showHomeFeed}
          onValueChange={(v) => onSettingChange('youtube', 'showHomeFeed', v)}
        />
        <SettingRow
          label="Shorts"
          description="Videos cortos estilo TikTok"
          value={settings.youtube.showShorts}
          onValueChange={(v) => onSettingChange('youtube', 'showShorts', v)}
        />
        <SettingRow
          label="Recomendados"
          description="Videos sugeridos mientras ves uno"
          value={settings.youtube.showRecommended}
          onValueChange={(v) => onSettingChange('youtube', 'showRecommended', v)}
        />
        <SettingRow
          label="Suscripciones"
          description="Sección de canales que sigues"
          value={settings.youtube.showSubscriptions}
          onValueChange={(v) => onSettingChange('youtube', 'showSubscriptions', v)}
        />
        <SettingRow
          label="Comentarios"
          description="Sección de comentarios en videos"
          value={settings.youtube.showComments}
          onValueChange={(v) => onSettingChange('youtube', 'showComments', v)}
        />
      </View>

      <Text style={styles.sectionTitle}>Instagram</Text>
      <View style={styles.card}>
        <SettingRow
          label="Feed principal"
          description="Publicaciones de cuentas que sigues"
          value={settings.instagram.showFeed}
          onValueChange={(v) => onSettingChange('instagram', 'showFeed', v)}
        />
        <SettingRow
          label="Explorar"
          description="Sección de descubrimiento de contenido"
          value={settings.instagram.showExplore}
          onValueChange={(v) => onSettingChange('instagram', 'showExplore', v)}
        />
        <SettingRow
          label="Reels"
          description="Videos cortos"
          value={settings.instagram.showReels}
          onValueChange={(v) => onSettingChange('instagram', 'showReels', v)}
        />
        <SettingRow
          label="Sugerencias"
          description="Cuentas sugeridas para seguir"
          value={settings.instagram.showSuggestions}
          onValueChange={(v) => onSettingChange('instagram', 'showSuggestions', v)}
        />
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginTop: 24,
    marginBottom: 8,
    marginLeft: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  rowText: {
    flex: 1,
    marginRight: 12,
  },
  rowLabel: {
    fontSize: 15,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  rowDescription: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  footer: {
    height: 32,
  },
});