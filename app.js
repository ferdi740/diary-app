import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import DiaryListScreen from './src/screens/DiaryListScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <DiaryListScreen />
    </SafeAreaView>
  );
}