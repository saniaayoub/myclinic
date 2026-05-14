import React from 'react';
import {StyleSheet, View} from 'react-native';
import Swiping from './swipeList';

const notifications = [
  {
    id: 1,
    text: 'Mr. Umer',
    description: 'You have a new notification',
  },
  {
    id: 2,
    text: 'Mr. Ali',
    description: 'You have a new notification',
  },
  {
    id: 3,
    text: 'Mr. Shahzaib',
    description: 'You have a new notification',
  },
  {
    id: 4,
    text: 'Mr. Ali',
    description: 'You have a new notification',
  },
  {
    id: 5,
    text: 'Mr. Ali',
    description: 'You have a new notification',
  },
  {
    id: 6,
    text: 'Mr. Shahzaib',
    description: 'You have a new notification',
  },
  {
    id: 7,
    text: 'Mr. Ali',
    description: 'You have a new notification',
  },
];
const Notifications = () => {
  return (
    <View>
      <Swiping data={notifications} />
    </View>
  );
};

export default Notifications;

const styles = StyleSheet.create({});
