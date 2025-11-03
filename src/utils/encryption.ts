import CryptoJS from 'react-native-crypto-js';

const AES_KEY = CryptoJS.enc.Utf8.parse('TheBestSecretKey');

// const AES_KEY = CryptoJS.enc.Utf8.parse(SECRET_KEY);

// Function to encrypt data
export const encryptData = (data: any) => {
  const dataStr = JSON.stringify(data);
  const encryptedData = CryptoJS.AES.encrypt(dataStr, AES_KEY, {
    iv: AES_KEY,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return encryptedData.toString();
};

// Function to decrypt data
export const decryptData = (encryptedData: any) => {
  if (typeof encryptedData !== 'string') {
    return {}; // Return an empty object if not a string
  }

  const bytes = CryptoJS.AES.decrypt(encryptedData, AES_KEY, {
    iv: AES_KEY,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
  console.log('Decrypted Data:', decryptedData);
  return JSON.parse(decryptedData);
};
