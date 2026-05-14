import {View, StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';
const CommonCard = ({style, children}) => {
  return <View style={[classes['commoncard'], style]}>{children}</View>;
};
export default CommonCard;
const classes = StyleSheet.create({
  commoncard: {
    padding: moderateScale(16),
    borderColor: '#DCDEE6',
    borderWidth: 1,
    borderRadius: moderateScale(8),
  },
});
