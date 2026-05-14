import React, {useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import Feather from 'react-native-vector-icons/Feather';
import {AppStyles} from '../../AppStyles';

const data = Array.from({length: 100000}, (_, i) => {
  return {
    label: `Medicine ${i + 1}`,
    value: `${i + 1}`,
    code: `RX${(i + 1).toString().padStart(5, '0')}`,
    description: `Description for Medicine ${i + 1}`,
    category: `Category ${Math.floor((i + 1) / 100)}`,
    price: 10 * (i + 1),
    quantity: 1000 - (i + 1),
  };
});

const DropdownComponent = ({
  labelTitle,
  dropdownStyle,
  placeholder,
  filteredMedications,
  searchQuery,
  handleSearchQueryChange,
  onPress,
  label,
  viewStyle,
  downStyle,
  dropdownHeight,
  steric,
  type,
  onEndReached,
  onSubmitEditing,
  disabled,
  isEditable = true,
  isMedicine = false,
}) => {
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const inputRef = useRef();

  return (
    <View
      style={{
        flexDirection: 'column',
        justifyContent: 'flex-start',
        marginBottom: moderateScale(10),
      }}>
      <View style={[viewStyle]}>
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            setIsFocus(true);
          }}>
          {labelTitle ? (
            <Text
              style={{
                color: AppStyles.color.textColor,
                fontSize: AppStyles.fontSize.normal,
                fontFamily: AppStyles.fontTypes.semiBold,
              }}>
              {labelTitle}
            </Text>
          ) : (
            <View>
              {steric ? null : (
                <Text style={[styles.labelStyle]}>
                  {label}
                  <Text style={{color: AppStyles.color.fullred}}>*</Text>
                </Text>
              )}
            </View>
          )}
          <TextInput
            ref={inputRef}
            placeholderTextColor={AppStyles.color.placeholder}
            placeholderStyle={{fontSize: AppStyles.fontSize.normal}}
            onSubmitEditing={onSubmitEditing}
            editable={isEditable && !disabled}
            style={[
              styles.input,
              {
                fontSize: AppStyles.fontSize.normalSmall,
                paddingVertical:
                  isFocus && searchQuery
                    ? moderateScale(15)
                    : moderateScale(13),
                backgroundColor:
                  isFocus || (isFocus && searchQuery) || searchQuery
                    ? AppStyles.color.bluePrimary3
                    : AppStyles.color.inputbg,

                borderColor:
                  isFocus || (isFocus && searchQuery) || searchQuery
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.inputbg,
                borderWidth:
                  isFocus || (isFocus && searchQuery) || searchQuery ? 1 : 0,
                borderRadius: moderateScale(8),
              },
            ]}
            value={searchQuery}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChangeText={val => {
              setIsFocus(true);
              handleSearchQueryChange(val);
            }}
            placeholder={placeholder}
          />
          <TouchableOpacity
            disabled={disabled}
            onPress={() => {
              // handleSearchQueryChange('');
              setIsFocus(!isFocus);
            }}>
            <Feather
              style={[
                {
                  position: 'absolute',
                  right: moderateScale(10),
                  bottom: moderateScale(15),
                },
                downStyle,
              ]}
              name={'chevron-down'}
              size={moderateScale(20)}
              color={AppStyles.color.placeholder}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
      {isFocus && filteredMedications?.length > 0 ? (
        <View
          style={[
            dropdownHeight,
            styles.flatlist,
            {maxHeight: moderateScale(200)},
          ]}>
          {isMedicine ? (
            <TouchableOpacity disabled>
              <Text
                style={[
                  styles.text,
                  {
                    color: AppStyles.color.greyoutline,
                    fontFamily: AppStyles.fontTypes.bold,
                  },
                ]}>
                Select a medicine from the list or enter a new one if it's not
                available.
              </Text>
            </TouchableOpacity>
          ) : null}

          <FlatList
            keyboardShouldPersistTaps={'handled'}
            data={filteredMedications}
            renderItem={({item}) => (
              <TouchableOpacity>
                <Text
                  style={[styles.text]}
                  onPress={() => {
                    onPress(item);
                    setIsFocus(false);
                  }}>
                  {item?.medicineName ||
                    item?.dosageUnitName ||
                    item?.medicineType ||
                    item?.testName ||
                    item?.label}
                </Text>
              </TouchableOpacity>
            )}
            keyExtractor={item => item?.value}
            contentContainerStyle={{paddingBottom: moderateScale(50)}}
            showsVerticalScrollIndicator={true}
            windowSize={10}
            initialNumToRender={10}
            nestedScrollEnabled
            onEndReached={onEndReached}
            getItemLayout={(data, index) => ({
              length: moderateScale(40),
              offset: moderateScale(40) * index,
              index,
            })}
          />
        </View>
      ) : null}
    </View>
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: moderateScale(20),
  },
  input: {
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.textColor,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'NotoSans-Regular',
    borderColor: 'transparent',
    // backgroundColor: AppStyles.color.inputbg,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(10),
    paddingBottom: verticalScale(12),
    // backgroundColor: 'red',
  },
  text: {
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
    padding: moderateScale(10),
    color: '#191919',
  },
  dropdown: {
    height: moderateScale(50),
    borderColor: 'gray',
    borderWidth: moderateScale(0.5),
    borderRadius: moderateScale(4),
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
  },
  icon: {
    marginRight: 5,
  },
  labelStyle: {
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.semiBold,
    color: '#141519',
    marginBottom: verticalScale(3),
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: moderateScale(48),
    fontSize: AppStyles.fontSize.normal,
    fontFamily: AppStyles.fontTypes.regular,
    borderRadius: moderateScale(4),
  },
  flatlist: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: moderateScale(5),
    marginTop: verticalScale(10),
  },
});
