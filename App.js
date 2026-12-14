import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, Animated, Easing, StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const GOLD = '#E8C77A';
const LILAC = '#C5A1F5';

const stars = [
  [12, 15], [82, 12], [25, 30], [90, 38],
  [8, 55], [76, 62], [18, 78], [88, 82],
  [48, 10], [58, 90], [35, 92], [95, 22],
  [5, 38], [68, 27], [42, 70], [15, 48],
];

export default function App() {
  const [showHome, setShowHome] = useState(false);
  const fade = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0.4)).current;
  const fairyGlow = useRef(new Animated.Value(0)).current;
  const starsAnim = useRef(stars.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const animations = starsAnim.map((value, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 130),
          Animated.timing(value, {
            toValue: 1,
            duration: 1100 + (i % 4) * 300,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0.15,
            duration: 1100 + (i % 3) * 250,
            useNativeDriver: true,
          }),
        ])
      )
    );

    animations.forEach(animation => animation.start());

    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 1800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(glow, {
            toValue: 1,
            duration: 1600,
            useNativeDriver: true,
          }),
          Animated.timing(glow, {
            toValue: 0.4,
            duration: 1600,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.timing(fairyGlow, {
            toValue: 1,
            duration: 2200,
            useNativeDriver: true,
          }),
          Animated.timing(fairyGlow, {
            toValue: 0,
            duration: 2200,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();

    const timer = setTimeout(() => {
      Animated.timing(fade, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }).start(() => setShowHome(true));
    }, 5500);

    return () => {
      clearTimeout(timer);
      animations.forEach(animation => animation.stop());
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <LinearGradient
        colors={['#050308', '#12091F', '#080510', '#020204']}
        locations={[0, 0.42, 0.75, 1]}
        style={StyleSheet.absoluteFill}
      />

      {stars.map(([x, y], i) => (
        <Animated.View
          key={i}
          style={[
            styles.star,
            {
              left: `${x}%`,
              top: `${y}%`,
              opacity: starsAnim[i],
              transform: [{
                scale: starsAnim[i].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1.5],
                }),
              }],
            },
          ]}
        />
      ))}

      {!showHome ? (
        <Animated.View style={[styles.splash, { opacity: fade }]}>
          <Animated.View
            style={[
              styles.aura,
              {
                opacity: glow,
                transform: [{
                  scale: glow.interpolate({
                    inputRange: [0.4, 1],
                    outputRange: [0.88, 1.12],
                  }),
                }],
              },
            ]}
          />

          <Animated.Text
            style={[
              styles.moon,
              {
                opacity: fairyGlow.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.55, 1],
                }),
                transform: [{
                  rotate: fairyGlow.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['-12deg', '12deg'],
                  }),
                }],
              },
            ]}
          >
            ☾
          </Animated.Text>

          <Text style={styles.eyebrow}>THE MAGIC OF TAROT</Text>
          <Text style={styles.logo}>FAEORA</Text>
          <View style={styles.ornament}>
            <View style={styles.line} />
            <Text style={styles.diamond}>✧</Text>
            <View style={styles.line} />
          </View>
          <Text style={styles.subtitle}>Discover Your Inner Universe</Text>
          <Text style={styles.bottomText}>A LITTLE MAGIC IS WAITING FOR YOU</Text>
        </Animated.View>
      ) : (
        <View style={styles.home}>
          <Text style={styles.homeEyebrow}>WELCOME TO YOUR UNIVERSE</Text>
          <Text style={styles.homeLogo}>FAEORA</Text>
          <Text style={styles.homeSubtitle}>Discover the magic within.</Text>

          <View style={styles.homeDivider}>
            <Text style={styles.diamond}>✧</Text>
          </View>

          <Text style={styles.question}>What does the universe hold for you?</Text>
          <View style={styles.card}>
            <Text style={styles.cardSymbol}>☾</Text>
            <Text style={styles.cardTitle}>YOUR JOURNEY BEGINS</Text>
            <Text style={styles.cardDescription}>
              Listen to your intuition. Discover the messages within.
            </Text>
          </View>
          <Text style={styles.footer}>THE MAGIC IS WITHIN YOU</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050308' },
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  star: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 5,
    backgroundColor: '#F4D995',
    shadowColor: GOLD,
    shadowRadius: 9,
    shadowOpacity: 1,
  },
  aura: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#54247D',
    shadowColor: '#B77BFF',
    shadowOpacity: 0.8,
    shadowRadius: 90,
    elevation: 20,
  },
  moon: {
    color: LILAC,
    fontSize: 82,
    marginBottom: 25,
    textShadowColor: '#B77BFF',
    textShadowRadius: 28,
  },
  eyebrow: {
    color: '#B99A70',
    fontSize: 10,
    letterSpacing: 5,
    marginBottom: 18,
  },
  logo: {
    color: GOLD,
    fontSize: 48,
    letterSpacing: 12,
    fontFamily: 'serif',
    textShadowColor: '#D9A84F',
    textShadowRadius: 22,
  },
  ornament: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    gap: 15,
  },
  line: { width: 48, height: 1, backgroundColor: '#96734B' },
  diamond: { color: GOLD, fontSize: 23 },
  subtitle: {
    color: '#C5B4D6',
    fontSize: 12,
    letterSpacing: 2,
    marginTop: 20,
  },
  bottomText: {
    position: 'absolute',
    bottom: 55,
    color: '#8E789F',
    fontSize: 8,
    letterSpacing: 3,
  },
  home: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  homeEyebrow: {
    color: '#B99A70',
    fontSize: 9,
    letterSpacing: 3,
  },
  homeLogo: {
    color: GOLD,
    fontSize: 42,
    letterSpacing: 9,
    marginTop: 12,
    fontFamily: 'serif',
  },
  homeSubtitle: {
    color: '#C5B4D6',
    fontSize: 12,
    marginTop: 12,
    letterSpacing: 1,
  },
  homeDivider: { marginVertical: 35 },
  question: {
    color: '#F0E5D1',
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    width: '100%',
    minHeight: 230,
    borderWidth: 1,
    borderColor: '#987348',
    borderRadius: 18,
    backgroundColor: 'rgba(37, 20, 53, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  cardSymbol: { color: LILAC, fontSize: 55, marginBottom: 15 },
  cardTitle: {
    color: GOLD,
    fontSize: 12,
    letterSpacing: 3,
    textAlign: 'center',
  },
  cardDescription: {
    color: '#C5B4D6',
    fontSize: 12,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 14,
  },
  footer: {
    position: 'absolute',
    bottom: 35,
    color: '#8E789F',
    fontSize: 8,
    letterSpacing: 3,
  },
});
