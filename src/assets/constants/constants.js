import {Dimensions} from 'react-native';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export const height = screenHeight < screenWidth ? screenWidth : screenHeight;
export const width = screenWidth < screenHeight ? screenWidth : screenHeight;

//! Url for Production
export const baseUrl = 'https://adminsiabuh.com/siabuh-adonis/api/v2';
export const storageUrl = 'https://adminsiabuh.com';

export const baseUrl2 = 'https://adminsiabuh.com/siabuh-adonis/api/v2';
export const storageUrl2 = 'https://adminsiabuh.com/siabuh-adonis';
export const storageUrl3 = 'https://adminsiabuh.com';

//! Url for testing / staging
// export const baseUrl = "https://sanberhost.ip-dynamic.com/siabuh-adonis/api/v2";
// export const storageUrl = "https://sanberhost.ip-dynamic.com/siabuh/public/";

// export const baseUrl2 = "https://sanberhost.ip-dynamic.com/siabuh-adonis/api/v2";
// export const storageUrl2 = "https://sanberhost.ip-dynamic.com/siabuh-adonis";
// export const storageUrl3 = "https://sanberhost.ip-dynamic.com/siabuh/public/";
// export const storageUrl5 = 'https://sanberhost.ip-dynamic.com/siabuh/public/';
