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
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SvgXml } from 'react-native-svg';
import styles from './styles';
// import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import { Picker } from 'emoji-mart-native';
import { Platform } from 'react-native';
import RNFS from 'react-native-fs';

const ChatHeader = ({ navigation, screenType }) => (
  <View style={styles.headerContainer}>
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <SvgXml xml={blackBackArrow} />
    </TouchableOpacity>
    <Text style={styles.headerTitle}>
      {screenType === 'support' ? 'Agent Chuks' : 'Chat with Us'}
    </Text>
    <View>
      <SvgXml xml={screenType === 'support' ? call : null} />
    </View>
  </View>
);

const ChatScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [screenType, setScreenType] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecordedAudio, setHasRecordedAudio] = useState(false);

  const [audioFilePath, setAudioFilePath] = useState('');

  // const audioRecorderPlayer = new AudioRecorderPlayer();

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Toggle emoji picker visibility
  const toggleEmojiPicker = () => {
    console.log('EMOJI CLICKED');

    Keyboard.dismiss(); // Dismiss keyboard before showing emoji picker
    setShowEmojiPicker(prev => !prev);
  };

  // Add emoji to message input
  const addEmoji = emoji => {
    setMessage(prev => prev + emoji.native);
    setShowEmojiPicker(false);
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
    if (message?.trim() === '') return;

    const newMessage = {
      id: (chatMessages?.length + 1)?.toString(),
      message: message?.trim(),
      time: getCurrentTime(),
      date: getCurrentDate(),
      isSender: true,
    };

    setChatMessages(prev => [...prev, newMessage]);
    setMessage(''); // clear input
  };
  const handleRecordMessage = async () => {
    console.log('I AM RECORDING.....');

    if (!isRecording) {
      console.log('I AM RECORDING NOW.....');

      // Start recording
      const path = Platform.select({
        ios: `${RNFS.DocumentDirectoryPath}/hello.m4a`, // for iOS
        android: `${RNFS.ExternalDirectoryPath}/hello.m4a`, // for Android
      });
      // await audioRecorderPlayer.startRecorder(path);
      setIsRecording(true);
      setHasRecordedAudio(false);
    } else {
      // Stop recording and save the file
      // const result = await audioRecorderPlayer.stopRecorder();
      // setAudioFilePath(result);
      setIsRecording(false);
      setHasRecordedAudio(true);
    }
  };

  const handleSendAudio = () => {
    const newMessage = {
      id: (chatMessages?.length + 1)?.toString(),
      audio: true,
      // file: audioFilePath,
      time: getCurrentTime(),
      date: getCurrentDate(),
      isSender: true,
    };

    setChatMessages(prev => [...prev, newMessage]);
    setAudioFilePath(''); // Clear audio file path
    setHasRecordedAudio(false);
  };

  useEffect(() => {
    if (screenType === 'support') {
      setChatMessages(supportMessages);
    } else {
      setChatMessages(defaultMessages);
    }
  }, [screenType]);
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
    <View style={styles.screen}>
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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.deleteIconWrapper}>
              <SvgXml xml={deleteRecord} />
            </View>
            <View style={styles.pauseIconWrapper}>
              <SvgXml xml={pauseRecord} />
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.emojiIcon}
            onPress={toggleEmojiPicker}>
            <SvgXml xml={emojiIcon} />
          </TouchableOpacity>
        )}

        <View style={styles.subInputContainer}>
          <TextInput
            placeholder="Write a message..."
            style={styles.input}
            value={message}
            onChangeText={setMessage}
          />
          <SvgXml xml={attachmentIcon} />
        </View>
        {screenType === 'support' && message?.trim() === '' ? (
          <TouchableOpacity
            onPress={hasRecordedAudio ? handleSendAudio : handleRecordMessage}
            style={isRecording ? styles.sendRecordIcon : styles.sendIcon}>
            <SvgXml
              xml={
                hasRecordedAudio
                  ? sendIcon
                  : isRecording
                    ? sendRecordIcon
                    : record
              }
              color="black"
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleSendMessage} style={styles.sendIcon}>
            <SvgXml xml={sendIcon} />
          </TouchableOpacity>
        )}
        {/* {screenType === 'support'  && (
          <TouchableOpacity style={styles.sendIcon} onPress={isRecording ? handleRecordMessage : handleSendAudio}>
          <SvgXml xml={ isRecording ? record : sendIcon} />
          </TouchableOpacity>
        )}
        {screenType != 'support'  && (
          <TouchableOpacity style={styles.sendIcon} onPress={handleSendMessage}>
          <SvgXml xml={sendIcon} />
          </TouchableOpacity>
        )} */}

        {/* <TouchableOpacity style={styles.sendIcon} onPress={screenType === 'support' ? handleRecordMessage :handleSendMessage}>
        <SvgXml xml={screenType === 'support' ? record : sendIcon} />
        </TouchableOpacity> */}
      </View>
      <Modal visible={showEmojiPicker} transparent animationType="slide">
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.3)',
          }}>
          <View style={{ backgroundColor: 'white', height: 'auto', width: 'auto' }}>
            <Picker
              style={{ backgroundColor: 'green', height: 'auto', width: '100%', }}
              onSelect={addEmoji}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ChatScreen;
