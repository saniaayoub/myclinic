import React from 'react';
import { View, Animated, StyleSheet } from 'react-native';

const Loader = () => {
  const animationValue = new Animated.Value(0);

  React.useEffect(() => {
    Animated.loop(
      Animated.timing(animationValue, {
        toValue: 1,
        duration: 2400,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const firstBlockStyle = {
    transform: [
      {
        translateX: animationValue.interpolate({
          inputRange: [0, 0.25, 0.5, 0.75, 1],
          outputRange: [0, -100, -100, 0, 0],
        }),
      },
      {
        translateY: animationValue.interpolate({
          inputRange: [0, 0.25, 0.5, 0.75, 1],
          outputRange: [0, 0, -100, -100, 0],
        }),
      },
    ],
  };

  const secondBlockStyle = {
    transform: [
      {
        translateX: animationValue.interpolate({
          inputRange: [0, 0.25, 0.5, 0.75, 1],
          outputRange: [0, 100, 100, 0, 0],
        }),
      },
      {
        translateY: animationValue.interpolate({
          inputRange: [0, 0.25, 0.5, 0.75, 1],
          outputRange: [0, 0, 100, 100, 0],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.block, styles.firstBlock, firstBlockStyle]} />
      <Animated.View style={[styles.block, styles.secondBlock, secondBlockStyle]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ccc', // Replace with your secondary color
  },
  block: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 50,
    height: 50,
    borderRadius: 5,
  },
  firstBlock: {
    backgroundColor: '#333', // Replace with your main color dark
  },
  secondBlock: {
    backgroundColor: '#ffa07a', // Replace with your orange color
    top: 'calc(50% - 50px)',
    left: 'calc(50% - 50px)',
  },
});

export default Loader;