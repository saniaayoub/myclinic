import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {heightPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../AppStyles';
const Takenservice = ({
  title,
  value,
  tags,
  children,
  isOpen,
  onPressablePress,
}) => {
  return (
    <View style={[classes.accordionWrapper, isOpen && classes.activeContainer]}>
      <View style={[classes['innerWrapper']]}>
        <View style={classes.mainIndicator}>
          <View style={classes['me-12']}>{children}</View>
          <Text style={[classes['title']]}>{title}</Text>
        </View>
        <View>
          <Pressable onPress={onPressablePress}>
            <MaterialCommunityIcons
              name={'plus'}
              size={wp(3)}
              color={AppStyles?.color?.bluePrimary}
            />
          </Pressable>
        </View>
      </View>
      <View style={classes['mt18']}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          {tags &&
            tags?.map(tag => (
              <View style={classes.tag}>
                <Text style={classes['tagText']}>{tag}</Text>
              </View>
            ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default Takenservice;

const classes = StyleSheet.create({
  accordionWrapper: {
    padding: moderateScale(16),
    marginTop: moderateScale(10),
    borderRadius: moderateScale(8),
    height: moderateScale(56),
    borderWidth: 1,
    borderColor: AppStyles?.color?.greyoutline,
  },
  activeContainer: {
    height: 'auto',
  },
  innerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainIndicator: {
    flexDirection: 'row',
  },
  'me-12': {
    marginRight: 12,
  },
  mt18: {
    marginTop: moderateScale(22),
  },

  //   Here Styling tag bar
  tag: {
    backgroundColor: AppStyles?.color?.bluePrimary3,
    marginRight: moderateScale(16),
    borderRadius: moderateScale(40),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(6),
    justifyContent: 'flex-end',
    flex: 1, // Grow to fill available space
    alignItems: 'center',
  },
  tagText: {
    color: AppStyles?.color?.bluePrimary,
    lineHeight: moderateScale(24),
    fontWeight: '600',
    lineHeight: moderateScale(24),
  },
  title: {
    color: AppStyles?.color?.textColor,
    lineHeight: moderateScale(24),
    fontWeight: '600',
    lineHeight: moderateScale(24),
    fontSize: moderateScale(16),
  },
  valuetext: {
    lineHeight: moderateScale(24),
    fontSize: moderateScale(16),
  },
});
