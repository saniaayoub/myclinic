import React, { useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';

const SwipableListItem = ({ item }) => {
  const translateX = useRef(new Animated.Value(0)).current;
  let offsetX = 0;

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: false }
  );

  const onHandlerStateChange = event => {
    if (event.nativeEvent.state === State.ACTIVE) {
      offsetX = event.nativeEvent.translationX;
    }
    if (event.nativeEvent.state === State.END) {
      if (offsetX < -50) {
        Animated.timing(translateX, {
          toValue: -100,
          duration: 200,
          useNativeDriver: false,
        }).start();
      } else {
        Animated.timing(translateX, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }).start();
      }
    }
  };

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}>
      <Animated.View
        style={[
          styles.listItem,
          { transform: [{ translateX }] },
        ]}>
        <Text>{item.title}</Text>
      </Animated.View>
    </PanGestureHandler>
  );
};

const SwipableList = ({ data }) => {
  return (
    <View style={styles.container}>
      {data.map(item => (
        <SwipableListItem key={item.id} item={item} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  listItem: {
    height: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
});

export default SwipableList;
