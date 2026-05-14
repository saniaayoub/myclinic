import React from 'react';
import {Switch, Text, View} from 'react-native';
import {AppStyles} from '../../AppStyles';
import {moderateScale} from 'react-native-size-matters';

const SwitchComp = ({onValueChange, styles, value, title}) => {
  return (
    <View style={[styles.toggleWrapper, {alignItems: 'center'}]}>
      <Text
        style={[
          styles.H2,
          styles.heading,
          {marginVertical: 0, marginTop: moderateScale(10)},
        ]}>
        {title}
      </Text>
      <View style={styles.switch}>
        <Switch
          ios_backgroundColor={AppStyles.color.bluePrimary2}
          onValueChange={onValueChange}
          value={value}
          trackColor={{
            false: AppStyles.color.disableText,
            true: AppStyles.color.bluePrimary2,
          }}
          thumbColor={value ? AppStyles.color.bluePrimary : '#f4f3f4'}
        />
      </View>
    </View>
  );
};

export default SwitchComp;
