import React from 'react';
import styles from './styles';
import {Text, TouchableOpacity, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {
  audioIcon,
  downloadFile,
  fileIcon,
  receiverAudioIcon,
  receiverFileIcon,
  senderAudioIcon,
  senderFileIcon,
} from '@assets/svgs/SvgConstants';

interface ChatInput {
  message?: string;
  time: string;
  name?: string;
  size?: string;
  isSender: boolean;
  showTime: boolean;
  file?: boolean;
  audio?: boolean;
}

const ChatBox = ({
  message,
  time,
  isSender,
  file,
  name,
  size,
  audio,
  showTime,
}: ChatInput) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.messageContainer,
          isSender ? styles.receiver : styles.sender,
        ]}>
        {message && (
          <View style={styles.textContainer}>
            <Text
              style={
                isSender ? styles.senderMessageText : styles.receiverMessageText
              }>
              {message}
            </Text>
          </View>
        )}

        {file && (
          <View style={styles.mainFileContainer}>
            <TouchableOpacity style={styles.fileContainer}>
              <View
                style={
                  isSender ? styles.senderIconStyle : styles.receiverIconStyle
                }>
                <SvgXml
                  xml={isSender ? senderFileIcon : receiverFileIcon}
                  width={24}
                  height={24}
                />
              </View>
              <View
                style={
                  isSender ? styles.senderTextStyle : styles.receiverTextStyle
                }>
                <Text
                  style={
                    isSender ? styles.senderFileText : styles.receiverFileText
                  }>
                  <Text>{name}</Text>{' '}
                  <Text
                    style={
                      isSender ? styles.senderFileSize : styles.receiverFileSize
                    }>
                    {size}
                  </Text>
                </Text>
              </View>
            </TouchableOpacity>
            {!isSender && (
              <View style={styles.downloadFileIcon}>
                <SvgXml xml={downloadFile} width={24} height={24} />
              </View>
            )}
          </View>
        )}

        {audio && (
          <TouchableOpacity style={styles.audioContainer}>
            <View
              style={
                isSender ? styles.senderIconStyle : styles.receiverIconStyle
              }>
              <SvgXml
                xml={isSender ? senderAudioIcon : receiverAudioIcon}
                width={24}
                height={24}
              />
            </View>
            <View
              style={
                isSender ? styles.senderAudioStyle : styles.receiverAudioStyle
              }>
              <View style={styles.audioWaveform} />
              <Text
                style={
                  isSender ? styles.senderFileText : styles.receiverFileText
                }>
                {audio.size} Kb
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
      {showTime && (
        <Text style={[isSender ? styles.senderText : styles.receiverText]}>
          {time}
        </Text>
      )}
    </View>
  );
};

export default ChatBox;
