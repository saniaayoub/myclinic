import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';

const ActionRBSheet = ({
  data,
  ActionRBSheetRef,
  nextHandler,
  editHandler,
  deleteHandler,
}) => {
  return (
    <RBSheet
      ref={ActionRBSheetRef}
      closeOnPressBack={true}
      closeOnPressMask={true}
      closeOnDragDown
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.5)',
        },
        container: {
          backgroundColor: '#fff',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: '35%',
        },
      }}>
      <ScrollView contentContainerStyle={{paddingBottom: verticalScale(100)}}>
        <TouchableOpacity
          style={styless.actionWrapper}
          onPress={() => {
            ActionRBSheetRef.current.close();
            nextHandler(data?.item);
          }}>
          <MaterialCommunityIcons
            name={'calendar-outline'}
            size={moderateScale(23)}
            color={AppStyles.color.neutral}
          />
          <Text style={styless.actionName}>Send Patient</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styless.actionWrapper}
          onPress={() => {
            editHandler(data?.item);
            ActionRBSheetRef.current.close();
          }}>
          <MaterialCommunityIcons
            name="pencil-outline"
            size={moderateScale(23)}
            color={AppStyles.color.neutral}
          />
          <Text style={styless.actionName}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styless.actionWrapper}
          onPress={() => {
            // Alert.alert('hii');
            console.log(data?.item);
            deleteHandler(data?.item);
            ActionRBSheetRef.current.close();
          }}>
          <MaterialCommunityIcons
            name="trash-can-outline"
            size={moderateScale(23)}
            color={AppStyles.color.neutral}
          />
          <Text style={styless.actionName}>Delete</Text>
        </TouchableOpacity>
      </ScrollView>
    </RBSheet>
  );
};

export default ActionRBSheet;

const styless = StyleSheet.create({
  actionWrapper: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    margin: moderateScale(7),
    borderRadius: moderateScale(5),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(15),
  },
  actionName: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    marginTop: moderateScale(-5),
  },
});
