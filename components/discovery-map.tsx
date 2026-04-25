import { Ionicons } from '@expo/vector-icons';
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
      <View style={[styles.road, { top: 44, left: -28, transform: [{ rotate: '-10deg' }] }]} />
      <View style={[styles.road, { top: 124, left: -28, transform: [{ rotate: '8deg' }] }]} />
      <View style={[styles.roadThin, { top: 82, left: -28, transform: [{ rotate: '-2deg' }] }]} />
      <View style={styles.radiusRing} />
      {RAPID_CITY_TASK_DOTS.map((dot, index) => (
        <View
          key={dot.id}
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
      <View style={styles.centerPuck}>
        <Ionicons name="navigate" size={18} color="#FFFFFF" />
      </View>
      <View style={styles.topPill}>
        <Text style={styles.topPillText}>Rapid City - {radiusMiles} mi</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapFrame: {
    backgroundColor: '#DDE5DA',
    height: 250,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
  },
  road: {
    position: 'absolute',
    width: '128%',
    height: 12,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C7D2C6',
  },
  roadThin: {
    position: 'absolute',
    width: '128%',
    height: 7,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    opacity: 0.82,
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
