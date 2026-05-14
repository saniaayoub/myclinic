import React from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Keyboard,
  Button,
  Platform,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import {AppStyles} from '../../AppStyles';
import {TouchableOpacity} from 'react-native';
import {Text} from 'react-native-paper';
import {moderateScale} from 'react-native-size-matters';

const SearchBar = ({
  clicked,
  searchPhrase,
  setSearchPhrase,
  setCLicked,
  length,
  onCancel,
}) => {
  return (
    <View>
      <View style={styles.container}>
        <View
          style={
            clicked ? styles.searchBar__clicked : styles.searchBar__unclicked
          }>
          {/* search Icon */}
          <MaterialIcons
            name="search"
            size={moderateScale(20)}
            color={AppStyles.color.bluePrimary}
            style={{marginLeft: 1}}
          />
          {/* Input field */}
          <TextInput
            style={[styles.input, {marginRight: moderateScale(10)}]}
            placeholder="Search"
            placeholderTextColor={AppStyles.color.placeholder}
            value={searchPhrase}
            onChangeText={setSearchPhrase}
            onFocus={() => {
              setCLicked(true);
            }}
          />
          {/* cross Icon, depending on whether the search bar is clicked or not */}
          {clicked && (
            <View>
              <Entypo
                name="cross"
                size={moderateScale(20)}
                color={AppStyles.color.bluePrimary}
                style={{padding: 1}}
                onPress={() => {
                  Keyboard.dismiss();
                  setCLicked(false);
                  setSearchPhrase(null);
                  // onCancel();
                }}
              />
            </View>
          )}
        </View>
        {/* cancel button, depending on whether the search bar is clicked or not */}
        {clicked && (
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'transparent',
            }}>
            <TouchableOpacity
              onPress={() => {
                Keyboard.dismiss();
                setCLicked(false);
                setSearchPhrase(null);
                // onCancel();
              }}>
              <Text style={styles.cancel}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      {length > 0 && (
        <View style={{marginLeft: moderateScale(35), marginTop: -10}}>
          <Text style={styles.found}>Found {length} items</Text>
        </View>
      )}
    </View>
  );
};
export default SearchBar;

// styles
const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    margin: moderateScale(15),
    flexDirection: 'row',
    width: '90%',
    paddingTop: moderateScale(10),
    justifyContent: 'space-between',
  },
  searchBar__unclicked: {
    // padding: 10,
    paddingVertical: Platform.OS === 'ios' ? moderateScale(10) : 0,
    paddingHorizontal: moderateScale(20),
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#F6F7F9',
    borderRadius: moderateScale(5),
    alignItems: 'center',
  },
  searchBar__clicked: {
    paddingVertical: Platform.OS === 'ios' ? moderateScale(10) : 0,
    paddingHorizontal: moderateScale(20),
    flexDirection: 'row',
    width: '80%',
    borderRadius: moderateScale(5),
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  input: {
    fontSize: AppStyles.fontSize.normal,
    marginLeft: moderateScale(10),
    width: '90%',
  },
  cancel: {
    fontSize: AppStyles.fontSize.normal,
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.bold,
  },
  found: {
    fontSize: AppStyles.fontSize.normalSmall,
    color: AppStyles.color.placeholder,
    fontFamily: AppStyles.fontTypes.regular,
  },
});
