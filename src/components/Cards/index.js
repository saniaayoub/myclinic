import React, {useState} from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import Swiper from 'react-native-deck-swiper';
const initialCardsData = [
  {src: require('../../assets/images/appointmentstarter.png')},
  {src: require('../../assets/images/appointment-schedule.png')},
  {src: require('../../assets/images/appointmentstarter.png')},
  {src: require('../../assets/images/appointment-schedule.png')},
];

const DeckSwiperLoop = () => {
  const [cardIndex, setCardIndex] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.swiperWrapper}>
        <Swiper
          cards={initialCardsData}
          cardIndex={cardIndex}
          renderCard={card => (
            <View style={styles.card}>
              <TouchableOpacity
                onPress={() => {
                  Alert.alert('hi');
                }}>
                <Text>Hello jsa</Text>
              </TouchableOpacity>
              <Image style={styles.cardImg} source={card.src} />
            </View>
          )}
          stackSize={2}
          onSwipedAll={() => {
            setCardIndex(0); // Reset index for looping
          }}
          infinite
          backgroundColor="transparent"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  swiperWrapper: {
    width: 300, // Set desired width of the swipeable area
    height: 400, // Set desired height of the swipeable area
    borderRadius: 10,
    overflow: 'hidden', // Ensures cards are clipped within the bounds
    backgroundColor: '#fff', // Background color for clarity
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4, // For Android shadow
  },
  card: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4, // For Android shadow
  },
  cardImg: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
});

export default DeckSwiperLoop;
