import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale} from 'react-native-size-matters';

const RBSheeet = ({
  refRBSheet,
  height,
  children,
  onClose,
  closeOnPressBack,
  onOpen,
}) => {
  return (
    <RBSheet
      ref={refRBSheet}
      onOpen={onOpen}
      onClose={onClose}
      closeOnPressBack={closeOnPressBack ? closeOnPressBack : true}
      closeOnPressMask={closeOnPressBack ? closeOnPressBack : true}
      closeOnDragDown={closeOnPressBack ? closeOnPressBack : true}
      animationType="fade"
      customStyles={{
        wrapper: {
          backgroundColor: 'rgba(0,0,0,0.5)',
        },
        container: {
          backgroundColor: '#fff',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: height,
        },
      }}>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{paddingBottom: moderateScale(40)}}>
        {children}
      </ScrollView>
    </RBSheet>
  );
};

export default RBSheeet;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
});
