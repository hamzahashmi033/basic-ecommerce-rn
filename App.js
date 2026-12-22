// App.js

import React from 'react';

import { StatusBar } from 'expo-status-bar';





import AppNavigator from './src/navigation/AppNavigator';

import { AuthProvider } from './src/context/AuthContext';

import { CartProvider } from './src/context/CartContext';

import AppProviders from './src/context/AppProviders';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default function App() {

  return (

    <AppProviders>

    

        <StatusBar style="auto" />

        <AppNavigator />

    </AppProviders>

   

  );

};
