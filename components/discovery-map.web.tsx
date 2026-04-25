import { Ionicons } from '@expo/vector-icons';
import { createElement } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { RAPID_CITY_TASK_DOTS } from '@/lib/geo';
import type { Coordinates } from '@/lib/gig-types';

type DiscoveryMapProps = {
  center: Coordinates;
  radiusMiles: number;
};

export function DiscoveryMap({ radiusMiles }: DiscoveryMapProps) {
  return (
    <View style={styles.mapFrame}>
      {createElement('iframe', {
        src: 'https://www.google.com/maps?q=Rapid%20City%2C%20SD&z=11&output=embed',
        style: iframeStyle,
        loading: 'lazy',
        referrerPolicy: 'no-referrer-when-downgrade',
        title: 'Rapid City Google Map',
      })}

      <View style={styles.mapScrim} pointerEvents="none" />
      <View style={styles.radiusRing} pointerEvents="none" />

      {RAPID_CITY_TASK_DOTS.map((dot, index) => (
        <View
          key={dot.id}
          pointerEvents="none"
          style={[
            styles.randomDot,
            {
              backgroundColor: index === 0 ? '#10B981' : '#F59E0B',
              left: `${dot.xPercent}%`,
              top: `${dot.yPercent}%`,
            },
          ]}>
          <Text style={styles.randomDotText}>{index + 1}</Text>
        </View>
      ))}

      <View style={styles.centerPuck} pointerEvents="none">
        <Ionicons name="navigate" size={18} color="#FFFFFF" />
      </View>

      <View style={styles.topPill} pointerEvents="none">
        <Text style={styles.topPillText}>Rapid City - Google Maps - {radiusMiles} mi</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapFrame: {
    height: 250,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
    backgroundColor: '#E5E7EB',
  },
  mapScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
  },
  radiusRing: {
    position: 'absolute',
    alignSelf: 'center',
    top: 40,
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: '#8B5CF6',
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
  },
  centerPuck: {
    position: 'absolute',
    alignSelf: 'center',
    top: 93,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B5CF6',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  randomDot: {
    position: 'absolute',
    width: 30,
    height: 30,
    marginLeft: -15,
    marginTop: -15,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  randomDotText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },
  topPill: {
    position: 'absolute',
    top: 12,
    left: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  topPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
});

const iframeStyle = {
  border: 0,
  height: '100%',
  pointerEvents: 'none',
  width: '100%',
};
