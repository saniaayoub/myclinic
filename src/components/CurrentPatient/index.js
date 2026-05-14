import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import styles from '../../GlobalStyles';
import {AppStyles} from '../../AppStyles';
import {moderateScale} from 'react-native-size-matters';

const CurrentPatient = ({
  tokenNo,
  currentPatient,
  title,
  type,
  nextPatient,
}) => {
  // console.log('current', tokenNo);

  if (title === 'Current Patient') {
    return (
      <View
        style={[
          styles.tokenCon,
          styles.tokenCon1,
          {
            paddingTop: moderateScale(20),
            paddingVertical: moderateScale(20),
            marginBottom: 0,
          },
        ]}>
        <View style={[styles.row]}>
          <Text
            style={[
              styles.frontTxt,
              {paddingLeft: 0, color: AppStyles.color.textColor},
            ]}>
            {title}
          </Text>
          <Text
            style={[
              styles.frontTxt,
              {paddingLeft: 0, color: AppStyles.color.textColor},
            ]}>
            {tokenNo}
          </Text>
        </View>
      </View>
    );
  }
  return (
    <View
      style={[
        styles.tokenCon,
        styles.tokenCon1,
        {alignItems: 'center', justifyContent: 'center'},
      ]}>
      <View style={styles.row}>
        <Text style={[styles.H2, styles.tokenTxt]}>Token Number</Text>
        <Text style={[styles.H2, styles.tokenTxt]}>{tokenNo}</Text>
      </View>

      <View style={[styles.row, {marginVertical: moderateScale(6)}]}>
        <Text style={[styles.textSmall, {color: AppStyles.color.placeholder}]}>
          Current Patient
        </Text>
        <Text
          style={[
            styles.t1,
            styles.boldTxt,
            {
              width: '60%',
              textAlign: 'right',
            },
          ]}>
          {currentPatient}
        </Text>
      </View>
      <View style={[styles.row, {paddingBottom: moderateScale(15)}]}>
        <Text
          style={[
            styles.textSmall,
            {
              color: AppStyles.color.placeholder,
              marginLeft: 0,
            },
          ]}>
          Next Patient
        </Text>
        <Text
          style={[
            styles.textSmall,
            {
              color: AppStyles.color.placeholder,
              width: '60%',
              textAlign: 'right',
            },
          ]}>
          {nextPatient ? nextPatient : 'No next patient'}
        </Text>
      </View>
    </View>
  );
};

export default CurrentPatient;
