// ListItem.js

import React, { useState } from 'react';
import {Animated, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

const ListItem = ({ item, onDelete }) => {
  const [translateX] = useState(new Animated.Value(0));
  const [isSwiped, setIsSwiped] = useState(false);

  const handleDelete = () => {
    // Perform the delete action here
    onDelete(item.id);
  };

  const swipeLeft = () => {
    Animated.timing(translateX, {
      toValue: -100,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setIsSwiped(true));
  };

  const swipeRight = () => {
    Animated.timing(translateX, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setIsSwiped(false));
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.listItem,
          {
            transform: [
              {
                translateX: translateX.interpolate({
                  inputRange: [0, -100],
                  outputRange: [0, -100],
                }),
              },
            ],
          },
        ]}
      >
        <Text>{item.title}</Text>
      </Animated.View>

      {isSwiped ? (
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text>Delete</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.swipeButton} onPress={swipeLeft}>
          <Text>Swipe Left</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  listItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    height: 50,
    justifyContent: 'center',
    paddingLeft: 16,
  },
  swipeButton: {
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 50,
  },
  deleteButton: {
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 50,
  },
});

export default ListItem;
