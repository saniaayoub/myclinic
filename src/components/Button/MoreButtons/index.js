import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import {Layout} from '@ui-kitten/components';

const CustomButtonSmall = ({
  title,
  onPress,
  disabled,
  Height,
  Width,
  MarginL,
  align,
  marginT,
}) => {
  return (
    //  <Layout style={{paddingBottom:0}}>

    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.button,
        {alignSelf: align, marginTop: marginT},
        Width && Height ? {width: Width, height: Height} : null,
      ]}
      onPress={onPress}>
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
    // </Layout>
  );
};

export default CustomButtonSmall``;
