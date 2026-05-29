import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { SvgXml } from "react-native-svg";
import styles from "./styles";
import { dateofBirth } from "@assets/svgs/SvgConstants";

export interface DateFieldProps {
  selectedDate: string;
  onDateSelect: (date: string) => void;
  containerStyles?: any;
  fieldStyles?: any;
  icon?: React.ReactElement;
}

const DateField: React.FC<DateFieldProps> = ({
  selectedDate,
  onDateSelect,
  containerStyles,
  fieldStyles,
  icon,
}) => {
  const [showPicker, setShowPicker] = useState(false);

  const handleDateChange = (event: any, selected?: Date) => {
    setShowPicker(false);
    if (event.type === "set" && selected) {
      // Emit ISO string — avoids Hermes date-parsing bugs with localised strings
      const iso = selected.toISOString().split("T")[0];
      onDateSelect(iso);
    }
  };

  return (
    <View style={[styles.container, containerStyles]}>
      <Pressable
        onPress={() => setShowPicker(true)}
        style={[styles.field, fieldStyles]}
      >
        <View style={styles.iconContainer}>
          {icon}
          <Text style={styles.label}>
            {selectedDate ? selectedDate : "Date Of Birth"}
          </Text>
        </View>
      </Pressable>

      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display="spinner"
          onChange={handleDateChange}
        />
      )}
    </View>
  );
};

export default DateField;

