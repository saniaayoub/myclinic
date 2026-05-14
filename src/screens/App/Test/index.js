import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';

const Test = () => {
  return (
    <View style={style.main}>
      <View style={style.result}>
        <Text></Text>
      </View>
      <View style={style.child}>
        <Text style={style.text}>Hello World</Text>
      </View>
      <View style={style.child}>
        <Text style={style.text}>Hello World</Text>
      </View>
    </View>
  );
};

export default Test;

const style = StyleSheet.create({
  main: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  result: {
    minHeight: moderateScale(100),
  },
  child: {
    minWidth: moderateScale(100),
    padding: moderateScale(20),
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
  },
  text: {
    textAlign: 'center',
  },
});
