import {Platform, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {AppStyles} from '../../AppStyles';
import {windowHeight} from '../../utils/Dimensions';
import {moderateScale} from 'react-native-size-matters';
import UserAvatar from 'react-native-user-avatar';
import styles from '../../GlobalStyles';

const WelcomeText = ({tag, userName}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        // paddingVertical: windowHeight * 0.02,
        // paddingBottom: windowHeight * 0.02,
        paddingTop: windowHeight * 0.02,
        marginLeft: AppStyles.globalPads.onlyLeft,
      }}>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <UserAvatar
          bgColor={AppStyles.color.bluePrimary3}
          textColor={AppStyles.color.bluePrimary}
          size={moderateScale(60)}
          name={userName}
        />
      </View>
      <View
        style={{
          alignItems: 'flex-start',
          justifyContent: 'center',
          flexDirection: 'column',
          marginLeft: -moderateScale(5),
          width: '85%',
        }}>
        <Text
          style={[
            styles.t1,
            {
              marginBottom: Platform.OS == 'ios' ? moderateScale(5) : 0,
              color: AppStyles.color.placeholder,
              fontSize: AppStyles.fontSize.normal,
            },
          ]}>
          Welcome
        </Text>
        <Text style={[styles.H1, {fontSize: AppStyles.fontSize.content}]}>
          {tag}
          {userName}
        </Text>
      </View>
    </View>
  );
};

export default WelcomeText;
