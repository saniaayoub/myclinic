const {StyleSheet, View, Text} = require('react-native');
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../AppStyles';

const SmallTag = ({title, textStyle, style}) => {
  return (
    <View style={[classes.tag, style]}>
      <Text style={[classes['tagText'], textStyle]}>{title}</Text>
    </View>
  );
};

export default SmallTag;

const classes = StyleSheet.create({
  tag: {
    backgroundColor: AppStyles?.color?.bluePrimary3,
    marginRight: moderateScale(16),
    borderRadius: moderateScale(40),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(6),
    justifyContent: 'flex-start',
    flex: 1, // Grow to fill available space
    alignItems: 'center',
  },
  tagText: {
    color: AppStyles?.color?.bluePrimary,
    lineHeight: moderateScale(24),
    fontWeight: '600',
    lineHeight: moderateScale(24),
  },
});
