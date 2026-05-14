import {StyleSheet, Text} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';
const InfoText = ({children, label, style}) => {
  return <Text style={[styles.text, style]}>{label || children}</Text>;
};

export default InfoText;

const styles = StyleSheet.create({
  text: {
    textAlign: 'right',
    fonrWeight: moderateScale(600),
    fontSize: AppStyles?.fontSize?.normal,
    lineHeight: moderateScale(20),
    fontFaimly: AppStyles?.fontTypes?.regular,
  },
});
