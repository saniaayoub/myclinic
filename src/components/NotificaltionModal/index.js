import React, {useState} from 'react';
import {
  TouchableOpacity,
  Modal,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import Octicons from 'react-native-vector-icons/Octicons';
import Feather from 'react-native-vector-icons/Feather';
import {moderateScale} from 'react-native-size-matters';
const NotificationModal = ({modalVisible, setModalVisible, navigation}) => {
  return (
    <View style={styless.centeredView}>
      <Modal
        animationType="none"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <TouchableWithoutFeedback
          onPress={() => {
            setModalVisible(!modalVisible);
          }}>
          <View style={styless.centeredView}>
            <View style={styless.modalView}>
              {[1, 2, 3].map(e => {
                return (
                  <View style={styless.listItem}>
                    <Octicons
                      name={'dot-fill'}
                      size={moderateScale(18)}
                      color={AppStyles.color.bluePrimary}
                      style={{marginTop: 4}}
                    />
                    <Text
                      style={[
                        {
                          fontFamily: AppStyles.fontTypes.regular,
                          color: AppStyles.color.placeholder,
                          textAlign: 'left',
                          paddingLeft: wp(2),
                          fontSize: AppStyles.fontSize.normalSmall,
                        },
                      ]}>
                      Subscription will expire in 12 days
                    </Text>
                  </View>
                );
              })}
              <View style={{marginTop: 20}}>
                <TouchableOpacity
                  style={[
                    {
                      justifyContent: 'center',
                      alignItems: 'center',
                      flexDirection: 'row',
                    },
                  ]}
                  onPress={() => {
                    setModalVisible(!modalVisible);
                    navigation.navigate('Notifications');
                  }}>
                  <Text style={styless.ViewAll}>View All</Text>
                  <View style={{marginTop: 5}}>
                    <Feather
                      name={'chevron-right'}
                      color={AppStyles.color.bluePrimary}
                      size={moderateScale(18)}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styless = StyleSheet.create({
  centeredView: {
    flex: 1,
    alignItems: 'flex-end',
  },
  modalView: {
    width: wp(60),
    margin: hp(3),
    marginTop: hp(7),
    backgroundColor: AppStyles.color.white,
    borderRadius: wp(1),
    padding: AppStyles.globalPads.all,
    paddingTop: 0,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  listItem: {
    //   width: '65%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    borderBottomWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    paddingVertical: hp(2),
  },
  ViewAll: {
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.bold,
    color: AppStyles.color.bluePrimary,
    alignSelf: 'center',
    fontWeight: '500',
    justifyContent: 'center',
  },
});

export default NotificationModal;
