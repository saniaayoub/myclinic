import React from "react";
import { View, Text, Modal } from "@ui-kitten/components";

const Snackbar = ({ type = "success", message = "Success", shown = false }) => {
  return (
    <Modal visible={shown} backdropStyle={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          padding: 16,
          width: "100%",
          zIndex: 40,
        }}
      >
        <View
          style={{
            padding: 16,
            width: "100%",
            backgroundColor: "#333",
            color: "#fff",
            fontWeight: "bold",
            borderRadius: 4,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.23,
            shadowRadius: 2.62,
            elevation: 4,
            opacity: shown ? 1 : 0,
          }}
        >
          <Text category="s1" style={{ color: "#fff" }}>
            {message}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default Snackbar;
