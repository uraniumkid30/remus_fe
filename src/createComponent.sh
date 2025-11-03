#!/bin/bash

# Check if a component name is provided
if [ -z "$1" ]; then
  echo "Please provide a component name."
  exit 1
fi

function to_pascal_case() {
  local input_string="$1"
  local pascal_case

      # Convert to PascalCase
      pascal_case=$(echo "$input_string" | awk -F'[_-]' '{
          for (i=1; i<=NF; i++) {
              $i = toupper(substr($i, 1, 1)) substr($i, 2);
          }
          # Join the parts without spaces
          print $0;
      }' | tr -d ' ')

      echo "$pascal_case"
}

# Original name for the folder (e.g., animate-text-input)
FOLDER_NAME=$1

# Convert to PascalCase (e.g., AnimateTextInput)
COMPONENT_NAME=$(to_pascal_case "$FOLDER_NAME")

# Create the folder in the current directory
mkdir -p "$FOLDER_NAME"

# Create index.tsx with the PascalCase component name
echo "import React from 'react';
import styles from './styles'
import {View} from 'react-native';


const $COMPONENT_NAME= () => {

  return (
    <View style={styles.container}>

    </View>
  )
};

export default $COMPONENT_NAME;" > "$FOLDER_NAME/index.tsx"

# Create styles.ts in the folder
echo "import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default styles;" > "$FOLDER_NAME/styles.ts"

echo "$COMPONENT_NAME component and styles created successfully in $(pwd)/$FOLDER_NAME"
