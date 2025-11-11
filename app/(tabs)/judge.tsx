
import React, { useRef, useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { Image } from 'expo-image';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const doors = [
  { id: 1, uri: 'https://www.thespruce.com/thmb/fYP8p62d2_V3_2-2i5v5Y_a_f8o=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/SPR-HOME-EXT-DOOR-STYLES-56a195973df78cf7726c74b3.jpg' },
  { id: 2, uri: 'https://i.pinimg.com/736x/d8/2a/1a/d82a1a61cb27a9305d2b5c2a245ed337.jpg' },
  { id: 3, uri: 'https://i.pinimg.com/originals/5d/1c/51/5d1c5151456b7a2798ce5de01f7e3a3c.jpg' },
];

export default function JudgeScreen() {
  const swiperRef = useRef<Swiper<any>>(null);
  const [swipeResult, setSwipeResult] = useState('');

  const onSwiped = (index: number, direction: string) => {
    if (direction === 'right') {
      setSwipeResult('PASSED');
    } else {
      setSwipeResult('SLAMMED');
    }
    setTimeout(() => setSwipeResult(''), 1000);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Judge the Door</ThemedText>
      <Swiper
        ref={swiperRef}
        cards={doors}
        renderCard={(card) => (
          <View style={styles.card}>
            <Image source={{ uri: card.uri }} style={styles.doorImage} />
          </View>
        )}
        onSwipedRight={(index) => onSwiped(index, 'right')}
        onSwipedLeft={(index) => onSwiped(index, 'left')}
        cardIndex={0}
        backgroundColor={'transparent'}
        stackSize={3}
        stackSeparation={15}
        overlayLabels={{
          left: {
            title: 'SLAMMED',
            style: {
              label: {
                backgroundColor: 'red',
                borderColor: 'red',
                color: 'white',
                borderWidth: 1,
                fontSize: 24,
              },
              wrapper: {
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'flex-start',
                marginTop: 30,
                marginLeft: -30,
              },
            },
          },
          right: {
            title: 'PASSED',
            style: {
              label: {
                backgroundColor: 'green',
                borderColor: 'green',
                color: 'white',
                borderWidth: 1,
                fontSize: 24,
              },
              wrapper: {
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                marginTop: 30,
                marginLeft: 30,
              },
            },
          },
        }}
      />
      {swipeResult ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{swipeResult}</Text>
        </View>
      ) : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E8E8E8',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  doorImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  resultContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -100 }, { translateY: -50 }],
    width: 200,
    height: 100,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
});
