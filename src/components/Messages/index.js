import React from 'react';
import {View, Text} from 'react-native';
import {Layout} from '@ui-kitten/components';
import styles from '../../GlobalStyles';
import {AppStyles} from '../../AppStyles';
import {moderateScale} from 'react-native-size-matters';

const Message = ({mess, pad}) => {
  return (
    <View
      style={[
        styles.mess,
        {
          marginBottom: 10,
          marginTop: 0,
          borderColor: AppStyles.color.lightpurple,
          marginVertical: 20,
          paddingVertical: moderateScale(20),
        },
      ]}>
      <Text style={[styles.t1]}>{mess}</Text>
    </View>
  );
};

export default Message;
