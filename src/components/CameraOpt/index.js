import React, {useState} from 'react';
import {
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import Camera from '../../assets/images/Camera.svg';
import Gallery from '../../assets/images/Gallery.svg';
import {check} from 'react-native-permissions';
import {checkCameraPermission} from '../../utils/functions';
import {useDispatch} from 'react-redux';

const CameraOpt = ({setFilePath}) => {
  const dispatch = useDispatch();

  const openCamera = async c => {
    if (c == 'g') {
      launchImageLibrary({
        width: moderateScale(300),
        height: moderateScale(400),
        quality: 0.7,
        saveToPhotos: true,
      })
        .then(image => {
          if (image?.assets) {
            console.log(image);
            setFilePath(image?.assets[0]?.uri);
          }
        })
        .catch(error => {
          console.log(error);
        });
    } else if (c == 'c') {
      let isCameraPermitted = await checkCameraPermission(dispatch);
      if (isCameraPermitted) {
        launchCamera({
          quality: 0.7,
          mediaType: 'photo',
          saveToPhotos: true,
        })
          .then(image => {
            if (image?.assets) {
              setFilePath(image?.assets[0]?.uri);
            }
          })
          .catch(error => {
            console.log(error);
          });
      }
    }
  };
  const CamerOpt = () => {
    return (
      <View style={[styles.btns, {marginVertical: moderateScale(20)}]}>
        <TouchableOpacity
          onPress={() => openCamera('c')}
          style={styless.borderBtn}>
          <Camera />
          <Text style={[styles.minutes, {color: AppStyles.color.textColor}]}>
            Camera
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => openCamera('g')}
          style={styless.borderBtn}>
          <Gallery />
          <Text style={[styles.minutes, {color: AppStyles.color.textColor}]}>
            Gallery
          </Text>
        </TouchableOpacity>
      </View>
      //   <View style={s.camerOpt}>
      //     {/* {open ? ( */}
      //     <View style={[s.camerbtn, s.imgBtn]}>
      //       <TouchableOpacity
      //         style={s.cameraBtnContainer}
      //         onPress={() => openCamera('c')}>
      //         <FontAwesome5
      //           name={'camera'}
      //           size={moderateScale(20)}
      //           color={Colors.primary}
      //           solid
      //         />
      //         <Text style={[s.cameraBtnText, {color: Colors.primary}]}>
      //           Camera
      //         </Text>
      //       </TouchableOpacity>
      //       <TouchableOpacity
      //         style={s.cameraBtnContainer}
      //         onPress={() => openCamera('g')}>
      //         <FontAwesome5
      //           name={'image'}
      //           size={moderateScale(20)}
      //           color={Colors.primary}
      //           solid
      //         />
      //         <Text style={[s.cameraBtnText, {color: Colors.primary}]}>
      //           Gallery
      //         </Text>
      //       </TouchableOpacity>
      //     </View>
      //     {/* ) } */}
      //   </View>
    );
  };
  return <CamerOpt />;
};

export default CameraOpt;

const styless = StyleSheet.create({
  camerOpt: {
    backgroundColor: '#fff',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    // paddingHorizontal: moderateScale(5, 0.1),
    borderRadius: moderateScale(25, 0.1),
  },

  borderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(8),
    borderWidth: moderateScale(1),
    borderColor: AppStyles.color.greyoutline,
    width: '48%',
    paddingVertical: moderateScale(10),
  },
  img: {
    width: '40%',
    height: '40%',
  },
  imgBtn: {
    backgroundColor: '#fff',
    width: moderateScale(140, 0.1),
    height: moderateScale(130, 0.1),
    borderRadius: moderateScale(25, 0.1),
    justifyContent: 'center',
    alignItems: 'center',
  },
  camerbtn: {
    marginVertical: moderateScale(10, 0.1),
  },
  cameraBtnContainer: {
    flexDirection: 'row',
    marginVertical: moderateScale(10, 0.1),
  },
  cameraBtnText: {
    fontSize: moderateScale(14, 0.1),
    // fontFamily: MonteseratBold,
    marginLeft: moderateScale(10, 0.1),
  },
});
