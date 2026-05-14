import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../AppStyles';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

const AppointmentCard = ({onAddToQueue, onContact, onReschedule, onCancel}) => {
  return (
    <View style={styles.buttonsContainer}>
      <TouchableOpacity
        onPress={() => {
          onAddToQueue();
        }}
        style={styles.button}>
        <Icon
          name="plus-box-multiple-outline"
          size={moderateScale(20)}
          color={AppStyles.color.bluePrimary}
        />
        <Text style={styles.buttonText}>Add to queue</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          onContact();
        }}
        style={styles.button}>
        <Icon
          name="phone"
          size={moderateScale(20)}
          color={AppStyles.color.bluePrimary}
        />
        <Text style={styles.buttonText}>Contact</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          onReschedule();
        }}
        style={styles.button}>
        <FontAwesome6
          name="arrows-rotate"
          size={moderateScale(20)}
          color={AppStyles.color.bluePrimary}
        />
        <Text style={styles.buttonText}>Reschedule</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          onCancel();
        }}
        style={styles.button}>
        <Icon
          name="calendar-outline"
          size={moderateScale(20)}
          color={AppStyles.color.bluePrimary}
        />
        <Text style={styles.buttonText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: verticalScale(10),
  },
  button: {
    alignItems: 'center',
    paddingVertical: verticalScale(5),
    // paddingHorizontal:scale(10),
    // flexDirection: 'row',
    // backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    width: '23.5%',
    height: moderateScale(60),
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
  },
  buttonText: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: moderateScale(10),
  },
});

export default AppointmentCard;
