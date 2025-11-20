import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import { initDatabase } from './src/services/database';
import { seedRealData } from './src/utils/seedRealData';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    const initApp = async () => {
      // 初始化本地数据库
      initDatabase();
      
      // 插入真实场景测试数据
      await seedRealData();
    };
    
    initApp();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FFF',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: '#E8E8E8',
            height: 120, // 👈 设置标题栏高度，与首页保持一致（paddingVertical: 12 * 2 + 40 = 64）
          },
          headerTintColor: '#333',
          headerTitleStyle: {
            fontWeight: '600',
            fontSize: 18,
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: '想法详情',
            headerBackTitle: '返回',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
