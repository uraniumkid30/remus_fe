/** @type {import('tailwindcss').Config} */
// const { palette } = require('./src/styles/palette');

// console.log("PALETTE: ", palette);
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // fontFamily: {
      //   'Lato-900': ['Lato-Black', {
      //     uri: require('./src/assets/fonts/Lato-Black.ttf'), // Or './public/fonts/Lato-Black.ttf'
      //     file: require('./src/assets/fonts/Lato-Black.ttf'), // For react-native-web
      //     weight: '900',
      //   }],
      //   'Lato-700': ['Lato-Bold', {
      //     uri: require('./src/assets/fonts/Lato-Bold.ttf'), // Or './public/fonts/Lato-Bold.ttf'
      //     file: require('./src/assets/fonts/Lato-Bold.ttf'), // For react-native-web
      //     weight: '700',
      //   }],
      //   'Lato-400': ['Lato-Regular', {
      //     uri: require('./src/assets/fonts/Lato-Regular.ttf'),
      //     file: require('./src/assets/fonts/Lato-Regular.ttf'),
      //     weight: '400',
      //   }],
      //   'Lato-300': ['Lato-Light', {
      //     uri: require('./src/assets/fonts/Lato-Light.ttf'),
      //     file: require('./src/assets/fonts/Lato-Light.ttf'),
      //     weight: '300',
      //   }],
      //   'Lato-100': ['Lato-Thin', {
      //     uri: require('./src/assets/fonts/Lato-Thin.ttf'),
      //     file: require('./src/assets/fonts/Lato-Thin.ttf'),
      //     weight: '100',
      //   }],
      //   'Lato': ['Lato-Regular', {
      //     uri: require('./src/assets/fonts/Lato-Regular.ttf'),
      //     file: require('./src/assets/fonts/Lato-Regular.ttf'),
      //     weight: '400',
      //   }],
      // },
      colors: {
        white: '#ffffff',
        secondaryOutline: '#A1E2F7',
        darkAccent: '#007CCF',
        accent: '#0099FF',
        icon: '#555555',
        text: '#000915',
        receive: '#32F900',
        notification: '#FF005C',
        timeDate: '#999999',
        veryLightBlueBg: '#EFF8FF',
        deeperAccent: '#1077FF',
        completeRegBlue: '#004572',
        completeRegWine: '#66002D',
        completeRegBrown: '#735C00',
        lightRedBg: '#FF7CCB33',
        veryLightRedBg: '#FFEEF4',
        lightBlueBg: '#E2F1FC',
        success: '#24B500',
        lightAccent: '#007CCF4D',
        buttonBorderColor: '#A1E2F780',
        veryLightBlue: '#FBFDFF',
        lightBlueGeneralBg: '#EEF7FD',
        lightRed: '#FFE7F3',
        lightBlack: '#333333',
        pending: '#FF8A00',
        inputBorderInactive: '#99999980',
        inputBorderFocused: '#0090E1',
      },
    },
  },
  plugins: [],
}

