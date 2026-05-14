import React from 'react';
import {Alert, Pressable, StyleSheet, Text, View} from 'react-native';
import Modal from 'react-native-modal';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';

const ActionBar = ({
  data,
  modalVisible,
  setModalVisible,
  editHandler,
  deleteHandler,
  nextHandler,
}) => {
  return (
    <Modal
      isVisible={modalVisible}
      animationIn="fadeInDown"
      animationOut="fadeOutUp"
      coverScreen={true}
      hasBackdrop={true}
      backdropColor={AppStyles.color.white}
      backdropOpacity={0}
      onBackButtonPress={() => setModalVisible(false)}
      onBackdropPress={() => setModalVisible(false)}
      style={styless.modal}>
      <View style={styless.centeredView}>
        <View style={styless.modalView}>
          <View style={styless.close}>
            <Pressable
              style={styless.button}
              onPress={() => setModalVisible(false)}>
              <Entypo
                name="cross"
                size={moderateScale(30)}
                color={AppStyles.color.white}
              />
            </Pressable>
          </View>
          <View style={styless.actions}>
            <Pressable
              style={styless.button}
              onPress={() => {
                nextHandler(data?.item);
                setModalVisible(false);
              }}>
              <MaterialIcons
                name={'queue-play-next'}
                size={moderateScale(25)}
                color={AppStyles.color.white}
              />
            </Pressable>
            <Pressable
              style={styless.button}
              onPress={() => {
                editHandler(data?.item);
                setModalVisible(false);
              }}>
              <MaterialCommunityIcons
                name="pencil-outline"
                size={moderateScale(23)}
                color={AppStyles.color.white}
              />
            </Pressable>
            <Pressable
              style={styless.button}
              onPress={() => {
                // Alert.alert('hii');
                deleteHandler(data?.item);
                setModalVisible(false);
              }}>
              <MaterialCommunityIcons
                name="trash-can-outline"
                size={moderateScale(23)}
                color={AppStyles.color.white}
              />
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ActionBar;

const styless = StyleSheet.create({
  modal: {
    margin: 0,
    // height: moderateScale(20),
  },
  centeredView: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  modalView: {
    backgroundColor: AppStyles.color.bluePrimary,
    height: moderateScale(55),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: moderateScale(25),
    paddingHorizontal: moderateScale(15),
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  button: {},
});
