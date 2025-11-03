import {creditArrow, debitArrow, download} from '@assets/svgs/SvgConstants.ts';
import PageWrapper from '@shared/components/page-wrapper';
import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import styles from './styles.ts';
import {useRoute} from '@react-navigation/native';
import PrimaryButton from '@shared/components/primary-button';

type DetailRowProps = {
  label: string;
  value: string;
  isBold?: boolean;
  statusStyle?: object;
};

const DetailRow: React.FC<DetailRowProps> = ({
  label,
  value,
  isBold,
  statusStyle,
}) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={[styles.value, statusStyle]}>{value}</Text>
  </View>
);

const Receipt = ({navigation}) => {
  const [showModal, setShowModal] = useState<boolean>(false);

  const route = useRoute();
  const {
    title,
    name,
    date,
    time,
    amount,
    transactionId,
    status,
    charges,
    description,
    total,
    type,
  } = route.params;

  return (
    <PageWrapper title={type !== 'withdraw' ? title : 'Your Receipt'} leftContent={<SvgXml xml={download} />}>
      <View>
        <View style={[styles.receiptCard]}>
          {type !== 'withdraw' && (
            <View style={styles.profileContainer}>
              <View style={styles.avatarBackgrround}>
                <View
                  style={
                    type === 'Debit' ? styles.debitCard : styles.creditCard
                  }>
                  <Text
                    style={
                      type === 'Debit'
                        ? styles.debitInitial
                        : styles.creditInitial
                    }>
                    {name?.charAt(0)}
                  </Text>
                </View>
              </View>
              <View style={styles.debitRow}>
                <SvgXml xml={type === 'Debit' ? debitArrow : creditArrow} />
                <Text
                  style={
                    type === 'Debit' ? styles.debitText : styles.creditText
                  }>
                  {type}
                </Text>
              </View>
            </View>
          )}

          <View style={[styles.secondSection, type === 'withdraw' && {marginTop: 10}]}>
            <View style={styles.nameDate}>
              <Text style={styles.name}>
                {type === 'withdraw' ? 'Wallet Top Up' : name}
              </Text>
              <View style={{alignItems: 'flex-end'}}>
                <Text style={styles.date}>{date}</Text>
                <Text style={styles.date}>{time}</Text>
              </View>
            </View>
            {
              type !== 'withdraw'&&(
                <View style={styles.bankContainer}>
                  <Text style={styles.accountNUmber}>******3475</Text>
                  <Text style={styles.bank}>UBA Bank</Text>
                </View>
              )
            }

            <View style={styles.divider} />

            <DetailRow label="Amount" value={`NGN ${amount}`} />
            <DetailRow label="Transaction ID" value={transactionId} />
            <DetailRow
              label="Status"
              value={status}
              statusStyle={
                status === 'Paid' ? styles.statusPaid : styles.statusPending
              }
            />
            <DetailRow label="Charges" value={`NGN ${charges}`} />
            <DetailRow label="Description" value={description} />

            <View style={styles.divider} />

            <DetailRow label="Total" value={`NGN ${total}`} isBold />

            <View style={styles.divider} />

            <Text style={styles.paymentText}>
              Paid with <Text style={styles.chatLink}>Remus</Text>
            </Text>

            <Text style={styles.helpText}>
              Need help? <Text style={styles.chatLink}>Chat with Us</Text>
            </Text>
          </View>
        </View>
        <PrimaryButton
          gradient={true}
          handlePress={() => {}}
          text="Share receipt"
        />


      </View>
    </PageWrapper>
  );
};

export default Receipt;
