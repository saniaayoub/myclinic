import React, {useState} from 'react';
import {
  Icon,
  IconElement,
  Layout,
  MenuItem,
  OverflowMenu,
  TopNavigation,
  TopNavigationAction,
} from '@ui-kitten/components';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppStyles} from '../AppStyles';
import Octicons from 'react-native-vector-icons/Octicons';
import {
  useNavigation,
  NavigationContainer,
  DrawerActions,
} from '@react-navigation/native';
import {moderateScale} from 'react-native-size-matters';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import {widthPercentageToDP} from 'react-native-responsive-screen';

const BackIcon = () => (
  <Octicons
    name="arrow-left"
    color={AppStyles.color.white}
    size={moderateScale(20)}
  />
);

const Hamburger = () => (
  <MaterialIcons
    size={moderateScale(20)}
    name={'menu'}
    color={AppStyles.color.white}
  />
);

// const BackIcon = (style) => (
//   <Icon {...style} name='arrow-back'/>
// );
const EditIcon = (props): IconElement => <Icon {...props} name="edit" />;

const MenuIcon = (props): IconElement => (
  <Icon {...props} name="more-vertical" />
);

const InfoIcon = (props): IconElement => <Icon {...props} name="info" />;

const LogoutIcon = (props): IconElement => <Icon {...props} name="log-out" />;

export const TopNavigationAccessoriesShowcase = ({
  title,
  navigation,
  show,
  func,
  hamburger,
}): React.ReactElement => {
  // const {nav}= Nav
  const [menuVisible, setMenuVisible] = React.useState(false);
  const {navigate} = useNavigation();
  const toggleMenu = (): void => {
    setMenuVisible(!menuVisible);
  };

  const renderMenuAction = (): React.ReactElement => (
    <TopNavigationAction icon={MenuIcon} onPress={toggleMenu} />
  );

  const renderRightActions = (): React.ReactElement => (
    <>
      <TopNavigationAction icon={EditIcon} />
      <OverflowMenu
        anchor={renderMenuAction}
        visible={menuVisible}
        onBackdropPress={toggleMenu}>
        <MenuItem accessoryLeft={InfoIcon} title="About" />
        <MenuItem accessoryLeft={LogoutIcon} title="Logout" />
      </OverflowMenu>
    </>
  );

  const renderBackAction = (disabled, setDisabled) => (
    // <TopNavigationAction onPress={()=>func}  icon={BackIcon} />

    // <TouchableOpacity
    //   disabled={disabled}
    //   onPress={() => {
    //     func();
    //     setDisabled(true);
    //   }}>
    //   <View
    //     style={{
    //       alignItems: 'center',
    //       justifyContent: 'center',
    //       marginTop: moderateScale(4),
    //     }}>
    //     <MaterialCommunityIcons
    //       size={moderateScale(20)}
    //       color={AppStyles.color.white}
    //       name={'arrow-left'}
    //     />
    //   </View>
    // </TouchableOpacity>
    <TopNavigationAction
      onPress={func}
      icon={hamburger ? Hamburger : BackIcon}
    />
  );
  // const [disabled, setDisabled] = useState(false);
  // console.log(disabled, 'dis');
  return (
    <Layout style={styles.container} level="1">
      <TopNavigation
        alignment="center"
        // justifyContent="center"
        title={title}
        titleStyle={styles.textStyle}
        style={styles.topStyle}
        // subtitle='Subtitle'
        leftControl={[show ? renderBackAction() : <View></View>]}
        // accessoryLeft={renderBackAction}
        accessoryRight={renderRightActions}
      />
    </Layout>
  );
};

const styles = StyleSheet.create({
  _container: {
    minHeight: moderateScale(35),
    backgroundColor: AppStyles.color.bluePrimary,
  },
  get container() {
    return this._container;
  },
  set container(value) {
    this._container = value;
  },
  textStyle: {
    color: AppStyles.color.white,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  topStyle: {
    backgroundColor: AppStyles.color.bluePrimary,
    paddingLeft: moderateScale(15),
    alignItems: 'center',
  },
  main: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    paddingRight: widthPercentageToDP(5),
  },
  menu: {
    width: 50,
    margin: widthPercentageToDP(5),
    justifyContent: 'flex-start',
  },
  bellIcon: {
    width: 50,
    margin: widthPercentageToDP(5),
    justifyContent: 'flex-start',
  },
});
