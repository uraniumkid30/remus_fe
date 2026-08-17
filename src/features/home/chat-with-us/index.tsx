import {
  attachmentIcon,
  blackBackArrow,
  call,
  chatWithUs,
  deleteRecord,
  emojiIcon,
  pauseRecord,
  record,
  sendIcon,
  sendRecordIcon
} from '@assets/svgs/SvgConstants';
import ChatBox from '@shared/components/chat-box';
import SecondaryButton from '@shared/components/secondary-button';
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Keyboard,
  Linking,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { SvgXml } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles';
import Sound from 'react-native-nitro-sound';
import EmojiPicker from 'rn-emoji-keyboard';
import { Platform, PermissionsAndroid } from 'react-native';
import RNFS from 'react-native-fs';
import { launchCamera, launchImageLibrary, types as ImagePickerTypes } from 'react-native-image-picker';
import DocumentPicker, { isCancel, isInProgress } from '@react-native-documents/picker';

const ChatHeader = ({ navigation, screenType }) => {
  // Support phone number - update this with actual support number
  const SUPPORT_PHONE_NUMBER = '+1234567890';

  const handleCall = async () => {
    try {
      const phoneUrl = `tel:${SUPPORT_PHONE_NUMBER}`;

      // Check if the device can make calls
      const canOpen = await Linking.canOpenURL(phoneUrl);

      if (canOpen) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert(
          'Unable to Make Call',
          'Your device cannot make phone calls or the phone app is not available.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error opening phone dialer:', error);
      Alert.alert(
        'Error',
        'Failed to open the phone dialer. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <SvgXml xml={blackBackArrow} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>
        {screenType === 'support' ? 'Agent Chuks' : 'Chat with Us'}
      </Text>
      {screenType === 'support' ? (
        <TouchableOpacity onPress={handleCall}>
          <SvgXml xml={call} />
        </TouchableOpacity>
      ) : (
        <View />
      )}
    </View>
  );
};

interface Attachment {
  type: 'document' | 'image';
  uri: string;
  name: string;
  size: number;
}

const ChatScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [screenType, setScreenType] = useState('');
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasRecordedAudio, setHasRecordedAudio] = useState(false);
  const [audioFilePath, setAudioFilePath] = useState('');
  const [recordTime, setRecordTime] = useState('00:00');
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  // Track which message audio is currently playing
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  const [isEmojiOpen, setIsEmojiOpen] = useState(false);

  // Attachment states
  const [showAttachmentOptions, setShowAttachmentOptions] = useState(false);
  const [selectedAttachment, setSelectedAttachment] = useState<Attachment | null>(null);

  // Toggle emoji picker visibility
  const toggleEmojiPicker = () => {
    Keyboard.dismiss(); // Dismiss keyboard before showing emoji picker
    setIsEmojiOpen(true);
  };

  // Add emoji to message input
  const handleEmojiSelect = (emoji) => {
    setMessage(prev => prev + emoji.emoji);
  };

  // Attachment handlers
  const handleAttachmentPress = () => {
    Keyboard.dismiss();
    setShowAttachmentOptions(true);
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B';
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
  };

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.pick({
        allowMultiSelection: false,
        type: [DocumentPicker.types.allFiles],
        copyTo: 'cachesDirectory',
      });

      console.log('Document picker result:', result);

      // In v11.x, result is always an array
      const file = Array.isArray(result) ? result[0] : result;

      if (file && file.uri) {
        console.log('Setting attachment:', {
          type: 'document',
          uri: file.uri,
          name: file.name || 'document',
          size: file.size || 0,
        });

        setSelectedAttachment({
          type: 'document',
          uri: file.uri,
          name: file.name || 'document',
          size: file.size || 0,
        });
      } else {
        console.warn('No valid file selected');
      }
    } catch (err: any) {
      // Check if user cancelled
      if (isCancel(err)) {
        console.log('User cancelled document picker');
      } else if (isInProgress(err)) {
        console.log('Document picker already in progress');
      } else {
        console.error('Document picker error details:', {
          message: err?.message,
          code: err?.code,
          error: err,
        });
        Alert.alert(
          'Error Picking Document',
          `Failed to pick document: ${err?.message || 'Unknown error'}. Please try again.`
        );
      }
    } finally {
      setShowAttachmentOptions(false);
    }
  };

  const handlePickImage = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
      });

      if (result.didCancel) {
        console.log('User cancelled image picker');
      } else if (result.errorCode) {
        console.error('Image picker error:', result.errorMessage);
      } else if (result.assets && result.assets[0]) {
        const asset = result.assets[0];
        setSelectedAttachment({
          type: 'image',
          uri: asset.uri || '',
          name: asset.fileName || 'image.jpg',
          size: asset.fileSize || 0,
        });
      }
    } catch (err) {
      console.error('Image picker error:', err);
    } finally {
      setShowAttachmentOptions(false);
    }
  };

  const handleTakePhoto = async () => {
    try {
      const result = await launchCamera({
        mediaType: 'photo',
        quality: 0.8,
        saveToPhotos: true,
      });

      if (result.didCancel) {
        console.log('User cancelled camera');
      } else if (result.errorCode) {
        console.error('Camera error:', result.errorMessage);
      } else if (result.assets && result.assets[0]) {
        const asset = result.assets[0];
        setSelectedAttachment({
          type: 'image',
          uri: asset.uri || '',
          name: asset.fileName || 'photo.jpg',
          size: asset.fileSize || 0,
        });
      }
    } catch (err) {
      console.error('Camera error:', err);
    } finally {
      setShowAttachmentOptions(false);
    }
  };

  const defaultMessages = [
    {
      id: '1',
      message:
        'Hi, Dauda. Thank you for contacting Us.\nPlease, choose among the list below, what we can help you with today…',
      time: '09:15 AM',
      date: '2025-04-24',
      isSender: false,
    },
    {
      id: '2',
      message: '1. Transfer dispute',
      time: '09:51 AM',
      date: '2025-04-24',
      isSender: false,
    },
    {
      id: '3',
      message: '2. Fund account',
      time: '09:51 AM',
      date: '2025-04-24',
      isSender: false,
    },
    {
      id: '4',
      message: '3. Confirm a transaction',
      time: '09:51 AM',
      date: '2025-04-24',
      isSender: false,
    },
    {
      id: '5',
      message: '4. How to change PIN',
      time: '09:51 AM',
      date: '2025-04-30',
      isSender: false,
    },
    {
      id: '6',
      message: '5. My problem is not among the optns',
      time: '09:51 AM',
      date: '2025-04-30',
      isSender: false,
    },
    {
      id: '7',
      message: '3',
      time: '10:17 AM',
      date: '2025-04-30',
      isSender: true,
    },
    {
      id: '8',
      message: 'Please, enter transaction ID',
      time: '10:18 AM',
      date: '2025-04-30',
      isSender: false,
    },
    {
      id: '9',
      message: 'Rem308427',
      time: '10:19 AM',
      date: '2025-04-30',
      isSender: true,
    },
    {
      id: '10',
      message:
        'Below is the transaction status for transaction ID you provided:\n\nTransaction ID: Rem308427\nStatus: Unpaid',
      time: '10:20 AM',
      date: '2025-05-01',
      isSender: false,
    },
    {
      id: '11',
      message: 'Was my answer helpful,\nYes or No?',
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: false,
    },
    {
      id: '12',
      message: 'No',
      time: '10:22 AM',
      date: '2025-05-01',
      isSender: true,
    },
    {
      id: '13',
      message:
        'Okay. You are now being referred to a customer care representative.\nClick “Start Chat” to begin.',
      time: '10:23 AM',
      date: '2025-08-01',
      isSender: false,
    },
  ];
  const supportMessages = [
    {
      id: '1',
      message: 'Hello',
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: true,
    },
    {
      id: '2',
      message:
        'Hi, Dauda. Thank you for  contacting Us. How may I help you today?',
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: false,
    },
    {
      id: '3',
      message:
        'I made a transaction 1 sec, but the beneficiary has not been credited. Should I be afraid?',
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: true,
    },
    {
      id: '4',
      message:
        'Not at all, Dauda. You should not be afraid. A typical transaction on Remus takes between 1 - 3 seconds to reflect. Meanwhile, could you share your transaction receipt with me?',
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: false,
    },
    {
      id: '5',
      file: true,
      name: 'Receipt. PDF',
      size: '15 Mb',
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: true,
    },
    {
      id: '6',
      audio: true,
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: true,
    },
    {
      id: '7',
      file: true,
      name: 'Receipt. PDF',
      size: '15 Mb',
      time: '10:21 AM',
      date: '2025-05-01',
      isSender: false,
    },
  ];

  // const [chatMessages, setChatMessages] = useState(
  //   screenType === 'support' ? supportMessages : defaultMessages,
  // );

  const sortedChatMessages = [...chatMessages].sort((a, b) => {
    const parseTime = timeStr => {
      const [time, meridian] = timeStr.split(' ');
      let [hours, minutes] = time?.split(':')?.map(Number);

      if (meridian === 'PM' && hours !== 12) {
        hours += 12;
      }
      if (meridian === 'AM' && hours === 12) {
        hours = 0;
      }

      return hours * 60 + minutes;
    };

    return parseTime(a.time) - parseTime(b.time);
  });

  const getCurrentDate = () => {
    const now = new Date();
    return now.toISOString().split('T')[0]; // 'YYYY-MM-DD'
  };

  const getCurrentTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const paddedMinutes = minutes < 10 ? `0${minutes}` : minutes;

    return `${hours}:${paddedMinutes} ${ampm}`;
  };
  const handleSendMessage = () => {
    if (message?.trim() === '' && !selectedAttachment) return;

    const newMessage = {
      id: (chatMessages?.length + 1)?.toString(),
      time: getCurrentTime(),
      date: getCurrentDate(),
      isSender: true,
      // Add message text if present
      ...(message?.trim() && { message: message.trim() }),
      // Add attachment data if present - ChatBox only recognizes 'file' prop
      ...(selectedAttachment && {
        file: true, // Always use 'file: true' for both documents and images
        name: selectedAttachment.name,
        size: formatFileSize(selectedAttachment.size),
        uri: selectedAttachment.uri,
      }),
    };

    setChatMessages(prev => [...prev, newMessage]);
    setMessage(''); // clear input
    setSelectedAttachment(null); // clear attachment
  };
  // Start recording
  const handleStartRecording = async () => {
    try {
      // Request permissions first for Android
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Audio Recording Permission',
            message: 'This app needs access to your microphone to record voice messages.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Audio permission denied');
          return;
        }
      }

      const path = Platform.select({
        ios: `audio_${Date.now()}.m4a`,
        android: `${RNFS.CachesDirectoryPath}/audio_${Date.now()}.mp3`,
      });

      const uri = await Sound.startRecorder(path);

      Sound.addRecordBackListener((e) => {
        setRecordTime(Sound.mmssss(Math.floor(e.currentPosition)));
      });

      setAudioFilePath(uri);
      setIsRecording(true);
      setIsPaused(false);
      setHasRecordedAudio(false);
    } catch (error) {
      console.error('Failed to start recording:', error);
    }
  };

  // Stop recording
  const handleStopRecording = async () => {
    try {
      const result = await Sound.stopRecorder();
      Sound.removeRecordBackListener();

      setAudioFilePath(result);
      setIsRecording(false);
      setIsPaused(false);
      setHasRecordedAudio(true);
    } catch (error) {
      console.error('Failed to stop recording:', error);
    }
  };

  // Pause recording
  const handlePauseRecording = async () => {
    try {
      await Sound.pauseRecorder();
      setIsPaused(true);
    } catch (error) {
      console.error('Failed to pause recording:', error);
    }
  };

  // Resume recording
  const handleResumeRecording = async () => {
    try {
      await Sound.resumeRecorder();
      setIsPaused(false);
    } catch (error) {
      console.error('Failed to resume recording:', error);
    }
  };

  // Delete recording
  const handleDeleteRecording = async () => {
    try {
      await Sound.stopRecorder();
      Sound.removeRecordBackListener();

      // Delete file if exists
      if (audioFilePath && await RNFS.exists(audioFilePath)) {
        await RNFS.unlink(audioFilePath);
      }

      setIsRecording(false);
      setIsPaused(false);
      setHasRecordedAudio(false);
      setAudioFilePath('');
      setRecordTime('00:00');
    } catch (error) {
      console.error('Failed to delete recording:', error);
    }
  };

  // Play audio preview
  const handlePlayPreview = async () => {
    try {
      if (!audioFilePath) return;

      await Sound.startPlayer(audioFilePath);
      setIsPlayingPreview(true);

      Sound.addPlayBackListener((e) => {
        if (e.currentPosition === e.duration) {
          Sound.stopPlayer();
          setIsPlayingPreview(false);
        }
      });
    } catch (error) {
      console.error('Failed to play audio:', error);
    }
  };

  // Pause audio preview
  const handlePausePreview = async () => {
    try {
      await Sound.pausePlayer();
      setIsPlayingPreview(false);
    } catch (error) {
      console.error('Failed to pause audio:', error);
    }
  };

  // Send audio message
  const handleSendAudio = async () => {
    if (!audioFilePath) return;

    // Stop playing if currently playing
    if (isPlayingPreview) {
      await Sound.stopPlayer();
      Sound.removePlayBackListener();
      setIsPlayingPreview(false);
    }

    const newMessage = {
      id: (chatMessages?.length + 1)?.toString(),
      audio: true,
      audioPath: audioFilePath,
      audioDuration: recordTime,
      time: getCurrentTime(),
      date: getCurrentDate(),
      isSender: true,
    };

    setChatMessages(prev => [...prev, newMessage]);

    // Reset states
    setAudioFilePath('');
    setHasRecordedAudio(false);
    setRecordTime('00:00');
  };

  // Handle audio message playback
  const handleAudioMessagePress = async (messageId: string, audioPath?: string) => {
    try {
      if (!audioPath) {
        console.error('No audio path provided');
        return;
      }

      // If this audio is already playing, pause it
      if (playingAudioId === messageId) {
        await Sound.stopPlayer();
        Sound.removePlayBackListener();
        setPlayingAudioId(null);
        return;
      }

      // Stop any currently playing audio
      if (playingAudioId) {
        await Sound.stopPlayer();
        Sound.removePlayBackListener();
      }

      // Start playing the new audio
      await Sound.startPlayer(audioPath);
      setPlayingAudioId(messageId);

      Sound.addPlayBackListener((e) => {
        // When audio finishes playing
        if (e.currentPosition === e.duration) {
          Sound.stopPlayer();
          Sound.removePlayBackListener();
          setPlayingAudioId(null);
        }
      });
    } catch (error) {
      console.error('Failed to play audio message:', error);
      setPlayingAudioId(null);
    }
  };

  useEffect(() => {
    if (screenType === 'support') {
      setChatMessages(supportMessages);
    } else {
      setChatMessages(defaultMessages);
    }
  }, [screenType]);

  // Cleanup audio recorder and player on component unmount
  useEffect(() => {
    return () => {
      Sound.removeRecordBackListener();
      Sound.removePlayBackListener();
      Sound.stopRecorder();
      Sound.stopPlayer();
    };
  }, []);
  const handleChatWithUs = () => {
    setScreenType('support');
  };

  const groupMessagesByDate = messages => {
    const grouped = [];
    let lastDate = '';

    messages.forEach(msg => {
      if (msg.date !== lastDate) {
        grouped?.push({
          id: `header-${msg.date}`,
          type: 'header',
          date: msg.date,
        });
        lastDate = msg?.date;
      }

      grouped?.push({
        ...msg,
        type: 'message',
      });
    });

    return grouped;
  };

  const renderItem = ({ item }) => {
    if (item?.type === 'header') {
      return (
        <View style={styles.todayContainer}>
          <Text style={styles.todayText}>{formatHeaderDate(item?.date)}</Text>
        </View>
      );
    }

    const index = groupedMessages.findIndex(i => i?.id === item?.id);
    const isLastOfGroup =
      index === groupedMessages?.length - 1 ||
      groupedMessages[index + 1]?.time !== item?.time ||
      groupedMessages[index + 1]?.isSender !== item?.isSender;

    return (
      <ChatBox
        message={item?.message}
        time={item?.time}
        isSender={item?.isSender}
        file={item?.file}
        audio={item?.audio}
        audioDuration={item?.audioDuration}
        audioPath={item?.audioPath}
        onAudioPress={() => handleAudioMessagePress(item?.id, item?.audioPath)}
        isPlayingAudio={playingAudioId === item?.id}
        name={item?.name}
        size={item?.size}
        showTime={isLastOfGroup}
      />
    );
  };

  const formatHeaderDate = dateStr => {
    const messageDate = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const isSameDate = (d1, d2) =>
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();

    if (isSameDate(messageDate, today)) return 'Today';
    if (isSameDate(messageDate, yesterday)) return 'Yesterday';

    return messageDate?.toLocaleDateString('en-US', { weekday: 'long' }); // e.g., 'Wednesday'
  };

  const groupedMessages = groupMessagesByDate(sortedChatMessages);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View>
        <ChatHeader navigation={navigation} screenType={screenType} />
        {/* <View style={styles.todayContainer}>
          <Text style={styles.todayText}>Today</Text>
        </View> */}
      </View>

      <View style={{ flex: 1 }}>
        <FlatList
          data={groupedMessages}
          renderItem={renderItem}
          keyExtractor={item => item?.id}
          contentContainerStyle={styles.chatList}
          ListFooterComponent={
            screenType === 'support' ? null : (
              <SecondaryButton
                text="Start Chat"
                width='fit'
                textStyles={{ fontWeight: '400' }}
                icon={chatWithUs}
                handlePress={handleChatWithUs}
              />
            )
          }
        />
      </View>

      {/* Chat Input Box */}
      <View
        style={isRecording ? styles.recordContainer : styles.inputContainer}>
        {isRecording ? (
          <View style={styles.recordingControls}>
            {/* Delete button */}
            <TouchableOpacity
              style={styles.deleteIconWrapper}
              onPress={handleDeleteRecording}
            >
              <SvgXml xml={deleteRecord} />
            </TouchableOpacity>

            {/* Recording duration */}
            <View style={styles.recordingTimer}>
              <View style={styles.recordingDot} />
              <Text style={styles.recordingText}>{recordTime}</Text>
            </View>

            {/* Pause/Resume button */}
            <TouchableOpacity
              style={styles.pauseIconWrapper}
              onPress={isPaused ? handleResumeRecording : handlePauseRecording}
            >
              <SvgXml xml={isPaused ? record : pauseRecord} />
            </TouchableOpacity>

            {/* Stop & Save button */}
            <TouchableOpacity
              style={styles.sendRecordIcon}
              onPress={handleStopRecording}
            >
              <SvgXml xml={sendRecordIcon} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.emojiIcon}
            onPress={toggleEmojiPicker}>
            <SvgXml xml={emojiIcon} />
          </TouchableOpacity>
        )}

        {!isRecording && (
          <View style={styles.subInputContainer}>
            <TextInput
              placeholder="Write a message..."
              style={styles.input}
              value={message}
              onChangeText={setMessage}
            />
            <TouchableOpacity onPress={handleAttachmentPress}>
              <SvgXml xml={attachmentIcon} />
            </TouchableOpacity>
          </View>
        )}

        {screenType === 'support' && message?.trim() === '' && !isRecording ? (
          hasRecordedAudio ? (
            <TouchableOpacity
              onPress={handleSendAudio}
              style={styles.sendIcon}>
              <SvgXml xml={sendIcon} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={handleStartRecording}
              style={styles.sendIcon}>
              <SvgXml xml={record} />
            </TouchableOpacity>
          )
        ) : !isRecording ? (
          <TouchableOpacity onPress={handleSendMessage} style={styles.sendIcon}>
            <SvgXml xml={sendIcon} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Audio Preview - shown after recording is stopped */}
      {hasRecordedAudio && !isRecording && (
        <View style={styles.audioPreview}>
          <TouchableOpacity onPress={handleDeleteRecording}>
            <Text style={styles.removeAttachment}>×</Text>
          </TouchableOpacity>

          <View style={styles.audioInfo}>
            <TouchableOpacity
              onPress={isPlayingPreview ? handlePausePreview : handlePlayPreview}
              style={styles.playButton}
            >
              <Text style={styles.audioIcon}>{isPlayingPreview ? '⏸️' : '▶️'}</Text>
            </TouchableOpacity>
            <Text style={styles.audioDuration}>{recordTime}</Text>
          </View>
        </View>
      )}

      {/* Attachment Preview */}
      {selectedAttachment && (
        <View style={styles.attachmentPreview}>
          <View style={styles.attachmentInfo}>
            <Text style={styles.attachmentName} numberOfLines={1}>
              {selectedAttachment.type === 'image' ? '📷 ' : '📄 '}
              {selectedAttachment.name}
            </Text>
            <Text style={styles.attachmentSize}>
              {formatFileSize(selectedAttachment.size)}
            </Text>
          </View>
          <TouchableOpacity onPress={() => setSelectedAttachment(null)}>
            <Text style={styles.removeAttachment}>×</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Attachment Options Modal */}
      <Modal
        visible={showAttachmentOptions}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAttachmentOptions(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowAttachmentOptions(false)}
        >
          <View style={styles.attachmentOptionsContainer}>
            <Text style={styles.attachmentOptionsTitle}>Choose Attachment</Text>

            <TouchableOpacity
              style={styles.attachmentOption}
              onPress={handlePickDocument}
            >
              <View style={styles.optionIconContainer}>
                <Text style={styles.optionIcon}>📄</Text>
              </View>
              <Text style={styles.optionText}>Document</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.attachmentOption}
              onPress={handleTakePhoto}
            >
              <View style={styles.optionIconContainer}>
                <Text style={styles.optionIcon}>📷</Text>
              </View>
              <Text style={styles.optionText}>Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.attachmentOption}
              onPress={handlePickImage}
            >
              <View style={styles.optionIconContainer}>
                <Text style={styles.optionIcon}>🖼️</Text>
              </View>
              <Text style={styles.optionText}>Gallery</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <EmojiPicker
        onEmojiSelected={handleEmojiSelect}
        open={isEmojiOpen}
        onClose={() => setIsEmojiOpen(false)}
        enableSearchBar
        enableRecentlyUsed
      />
    </SafeAreaView>
  );
};

export default ChatScreen;
