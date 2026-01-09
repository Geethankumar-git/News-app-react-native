import React from 'react';
import { StyleSheet, ImageBackground, View } from 'react-native';

const Background = ({ children }:{ children: React.ReactNode }) => {
  return (
    <ImageBackground
      source={require('./images/start.jpg')}
      style={styles.background}
    >
      <View style={styles.overlay}>
        {children}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
});

export default Background;
