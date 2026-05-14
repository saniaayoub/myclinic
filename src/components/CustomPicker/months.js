import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {Picker} from '@react-native-picker/picker';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {months} from '../../utils/constants';

const MonthsPicker = ({
  style,
  selectedData,
  fullstring,
  show,
  textStyle,
  day,
  setSelectedMonth,
  disabled,
}) => {
  const [showMonth, setShowMonth] = useState(false);

  const onMonthPress = month => {
    setSelectedMonth(month);
    setShowMonth(false);
  };
  return (
    <View>
      <TouchableOpacity
        disabled={disabled}
        onPress={
          show
            ? show
            : () => {
                setShowMonth(true);
              }
        }
        style={[styless.header, style ? style : {width: moderateScale(50)}]}>
        <Text style={textStyle}>
          {day ? `${day}, ` : ''}
          {fullstring ? selectedData : selectedData.substring(0, 3)}
        </Text>
        {!day ? (
          <MaterialCommunityIcons
            name={style ? 'chevron-down' : 'menu-down'}
            size={day ? moderateScale(28) : moderateScale(20)}
          />
        ) : null}
      </TouchableOpacity>
      <Modal visible={showMonth} transparent={true}>
        <View style={styless.centeredView}>
          <View style={styless.modalView}>
            <TouchableOpacity
              style={styless.cancel}
              onPress={() => setShowMonth(false)}>
              <Text style={styless.btn}>X</Text>
            </TouchableOpacity>
            {months.map(m => {
              const month = m;
              return (
                <TouchableOpacity
                  style={styless.option}
                  onPress={() => onMonthPress(month)}>
                  <Text style={styless.textSmall}>{month}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default MonthsPicker;

const styless = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: moderateScale(15),
  },
  textSmall: {
    fontSize: AppStyles.fontSize.small,
    fontFamily: 'NotoSans-Regular',
    //  paddingLeft:AppStyles.globalPads.onlyLeft
  },
  cancel: {
    marginTop: moderateScale(-20),
    marginRight: moderateScale(-10),
    alignSelf: 'flex-end',
  },
  option: {
    width: '100%',
    marginVertical: moderateScale(10),
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    // margin: moderateScale(20),
    backgroundColor: AppStyles.color.bluePrimary3,
    borderRadius: moderateScale(10),
    padding: moderateScale(30),
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: moderateScale(300),
    height: moderateScale(550),
  },
});
