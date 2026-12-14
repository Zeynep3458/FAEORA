import { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
} from 'react-native';

const GOLD = '#D9B66F';
const PURPLE = '#9B72C8';
const MUTED = '#A69AAF';

export default function App() {
  const [cardCount, setCardCount] = useState(3);

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#09070E" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>FAEORA</Text>
            <Text style={styles.subtitle}>THE MAGIC OF TAROT</Text>
          </View>
          <Text style={styles.moon}>☾</Text>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.eyebrow}>✦  YOUR JOURNEY BEGINS HERE  ✦</Text>
          <Text style={styles.heading}>Discover Your</Text>
          <Text style={styles.headingGold}>Inner Universe</Text>
          <Text style={styles.description}>
            Let the ancient symbols guide you through
            a journey of self-discovery.
          </Text>
        </View>

        <View style={styles.cardArea}>
          <View style={styles.cardGlow}>
            <View style={styles.tarotCard}>
              <View style={styles.cardInner}>
                <Text style={styles.cardTop}>✧ F A E O R A ✧</Text>
                <View style={styles.symbolCircle}>
                  <Text style={styles.star}>☾</Text>
                  <Text style={styles.centerStar}>✧</Text>
                  <Text style={styles.smallStars}>✦  ·  ✧  ·  ✦</Text>
                </View>
                <Text style={styles.cardName}>THE UNKNOWN</Text>
                <Text style={styles.cardNumber}>✦  0  ✦</Text>
              </View>
            </View>
          </View>
          <Text style={styles.cardCaption}>
            ✧  EVERY CARD HOLDS A STORY  ✧
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Your Reading</Text>
          <Text style={styles.sectionSubtitle}>
            How many cards will you draw?
          </Text>

          <View style={styles.options}>
            {[1, 3, 5, 7].map((number) => (
              <Pressable
                key={number}
                onPress={() => setCardCount(number)}
                style={[
                  styles.option,
                  cardCount === number && styles.selectedOption,
                ]}
              >
                <Text
                  style={[
                    styles.optionNumber,
                    cardCount === number && styles.selectedText,
                  ]}
                >
                  {number}
                </Text>
                <Text
                  style={[
                    styles.optionLabel,
                    cardCount === number && styles.selectedText,
                  ]}
                >
                  {number === 1 ? 'SINGLE' : 'CARDS'}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            style={styles.drawButton}
            onPress={() => {}}
          >
            <Text style={styles.drawButtonText}>
              ✧  DRAW {cardCount} {cardCount === 1 ? 'CARD' : 'CARDS'}  ✧
            </Text>
          </Pressable>
        </View>

        <View style={styles.dailyCard}>
          <View>
            <Text style={styles.dailyEyebrow}>YOUR DAILY GUIDANCE</Text>
            <Text style={styles.dailyTitle}>Card of the Day</Text>
            <Text style={styles.dailyDescription}>
              A little moment of magic, every day.
            </Text>
          </View>
          <Text style={styles.dailySymbol}>✧</Text>
        </View>

        <Text style={styles.footer}>
          FOR REFLECTION • NOT DESTINY
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09070E',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: GOLD,
    fontSize: 25,
    letterSpacing: 7,
    fontWeight: '300',
  },
  subtitle: {
    color: MUTED,
    fontSize: 8,
    letterSpacing: 3,
    marginTop: 6,
  },
  moon: {
    color: GOLD,
    fontSize: 38,
  },
  welcome: {
    alignItems: 'center',
    marginTop: 48,
  },
  eyebrow: {
    color: PURPLE,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 18,
  },
  heading: {
    color: '#F5EFF8',
    fontSize: 29,
    fontWeight: '300',
    letterSpacing: 1,
  },
  headingGold: {
    color: GOLD,
    fontSize: 31,
    fontWeight: '500',
    marginTop: 3,
  },
  description: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 14,
    maxWidth: 280,
  },
  cardArea: {
    alignItems: 'center',
    marginTop: 35,
  },
  cardGlow: {
    padding: 7,
    borderRadius: 15,
    backgroundColor: '#21152D',
    shadowColor: PURPLE,
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
  tarotCard: {
    width: 190,
    height: 275,
    borderWidth: 1.5,
    borderColor: GOLD,
    borderRadius: 10,
    padding: 8,
    backgroundColor: '#100B19',
  },
  cardInner: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#80643C',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  cardTop: {
    color: GOLD,
    fontSize: 10,
    letterSpacing: 2,
  },
  symbolCircle: {
    width: 125,
    height: 125,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: '#76549A',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1028',
  },
  star: {
    color: GOLD,
    fontSize: 48,
  },
  centerStar: {
    color: '#D5B8F4',
    fontSize: 25,
    position: 'absolute',
    top: 38,
  },
  smallStars: {
    color: PURPLE,
    fontSize: 12,
    marginTop: 4,
  },
  cardName: {
    color: GOLD,
    fontSize: 11,
    letterSpacing: 3,
  },
  cardNumber: {
    color: MUTED,
    fontSize: 10,
  },
  cardCaption: {
    color: MUTED,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 17,
  },
  section: {
    marginTop: 38,
  },
  sectionTitle: {
    color: '#F5EFF8',
    fontSize: 20,
    textAlign: 'center',
  },
  sectionSubtitle: {
    color: MUTED,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
  options: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 22,
  },
  option: {
    width: 62,
    height: 65,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#493753',
    backgroundColor: '#130E1B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedOption: {
    borderColor: GOLD,
    backgroundColor: '#292035',
  },
  optionNumber: {
    color: '#F5EFF8',
    fontSize: 20,
  },
  optionLabel: {
    color: MUTED,
    fontSize: 7,
    marginTop: 4,
    letterSpacing: 1,
  },
  selectedText: {
    color: GOLD,
  },
  drawButton: {
    backgroundColor: '#B38B4D',
    borderRadius: 7,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 23,
  },
  drawButtonText: {
    color: '#100B12',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 2,
  },
  dailyCard: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: '#493753',
    borderRadius: 10,
    backgroundColor: '#130E1B',
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dailyEyebrow: {
    color: PURPLE,
    fontSize: 8,
    letterSpacing: 2,
  },
  dailyTitle: {
    color: '#F5EFF8',
    fontSize: 18,
    marginTop: 9,
  },
  dailyDescription: {
    color: MUTED,
    fontSize: 10,
    marginTop: 7,
  },
  dailySymbol: {
    color: GOLD,
    fontSize: 38,
  },
  footer: {
    color: '#756B7D',
    fontSize: 8,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 30,
  },
});
