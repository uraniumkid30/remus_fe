import Share from 'react-native-share';
import {showMessage} from 'react-native-flash-message';

/**
 * Opens the native share sheet with an image (and optional caption).
 *
 * @param uri     A local file uri (e.g. the result of a ViewShot capture).
 * @param message Optional text caption shared alongside the image.
 * @param title   Optional title for the share dialog (Android).
 */
export const shareImage = async (
  uri: string,
  message?: string,
  title?: string,
) => {
  try {
    await Share.open({
      url: normalizeFileUri(uri),
      message,
      title,
      type: 'image/png',
      failOnCancel: false,
    });
  } catch (error) {
    // The library throws when the user dismisses the sheet; only surface a
    // message for genuine failures.
    if (!isUserCancellation(error)) {
      showMessage({
        message: 'Share failed',
        description: 'Could not open the share sheet. Please try again.',
        type: 'danger',
      });
    }
  }
};

/**
 * Opens the native share sheet with a plain text message.
 */
export const shareText = async (message: string, title?: string) => {
  try {
    await Share.open({message, title, failOnCancel: false});
  } catch (error) {
    if (!isUserCancellation(error)) {
      showMessage({
        message: 'Share failed',
        description: 'Could not open the share sheet. Please try again.',
        type: 'danger',
      });
    }
  }
};

// ViewShot may return a bare filesystem path; react-native-share expects a
// proper uri for local files.
const normalizeFileUri = (uri: string) => {
  if (/^(file|content|http|https):\/\//.test(uri)) {
    return uri;
  }
  return `file://${uri}`;
};

const isUserCancellation = (error: unknown) => {
  const message = (error as {message?: string})?.message?.toLowerCase() ?? '';
  return message.includes('cancel') || message.includes('dismiss');
};
