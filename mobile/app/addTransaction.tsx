import { TextInput, View, StyleSheet,Text } from "react-native";
import {useState} from "react";

import { PrimaryButton } from "@/src/components/primaryButton";
import { typography, colors, spacing } from "@/src/constants";
import { Button } from "@react-navigation/elements";

export default function addTransactionSCreen (){

    const [amount, setAmount] = useState('');
    const [note, setNote ]= useState('');
    const [transcript, setTranscript] = useState('');

    function handleSave(){
        console.log(
            {
                amount,
            note,
            createdAt: new Date(),
            }
        )};

    // start and stop recording functions
    function startVoice(){
        setTranscript('recording...');
    }
    function stopVoice(){
        setTranscript('stopped recording....');
    }


        return (
    <View style={styles.container}>
      <Text style={typography.heading}>
        Add Transaction
        </Text>

      <View style={styles.field}>
        <Text style={typography.caption}>
            Amount
            </Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          placeholder="e.g. 45000"
          keyboardType="numeric"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
      </View>

      <View style={styles.field}>
        <Text style={typography.caption}>
            Note
            </Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="e.g. Spent on shoes"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />

        <Text>Voice Input: {transcript}</Text>

<PrimaryButton label="Start Voice" onPress={startVoice} />
<PrimaryButton label="Stop Voice" onPress={stopVoice} />

      </View>


      <PrimaryButton label="Save Transaction" onPress={handleSave} />
    </View>)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.Background,
    padding: spacing.lg,
  },

  field: {
    marginTop: spacing.lg,
  },

  input: {
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderRadius: 10,
    padding: spacing.md,
    marginTop: spacing.xs,
    color: colors.textPrimary,
  },
});


