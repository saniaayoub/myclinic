import {View, Text} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native-gesture-handler';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppStyles} from '../../AppStyles';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const BlueHeader = ({navigation, title}) => {
  return (
    <View
      style={{
        width: '100%',
        justifyContent: 'flex-start',
        backgroundColor: AppStyles.color.bluePrimary,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
      }}>
      <View
        style={{
          width: '10%',
        }}>
        <TouchableOpacity
          onPress={() => {
            navigation.openDrawer();
          }}
          style={{
            width: 50,
            margin: wp(5),
            justifyContent: 'flex-start',
          }}>
          <View>
            <MaterialIcons
              size={wp(6)}
              name={'arrow-back'}
              color={AppStyles.color.white}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BlueHeader;
