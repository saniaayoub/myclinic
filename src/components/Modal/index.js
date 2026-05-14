import React, { useState } from "react";

import { View,Text } from "react-native";

import { Layout,Modal } from "@ui-kitten/components";
import styles from "../../GlobalStyles";
import FormInput from "../form";

const ModalPop =({type,message})=>{
    const [show,setShow]=useState(false)
return(
    <Modal onBackdropPress={()=>setShow(false)} visible={show} >
        <View style={[styles.Modal]}>
        {(type ==='input')?
        <FormInput/>
        :null
        }
        <Text style={[styles.t1]}>{message}</Text>
        </View>
    </Modal>
)

}

export default ModalPop