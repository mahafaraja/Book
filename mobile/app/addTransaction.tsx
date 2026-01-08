import { TextInput, View, StyleSheet,Text } from "react-native";
import {useState} from "react";

// from my small design tokens called (constants)
import { PrimaryButton } from "@/src/components/primaryButton";
import { typography, colors, spacing } from "@/src/constants";
import { Button } from "@react-navigation/elements";

// logic behind the natural language data entry
import { parsedTransaction } from "@/src/utils/parsetransaction";
import { useSpeechRecognitionEvent } from "expo-speech-recognition";

// for the icons in expo
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { TouchableOpacity } from "react-native";


export default function addTransactionSCreen (){

    const [amount, setAmount] = useState('');
    const [note, setNote ]= useState('');
    const [transcript, setTranscript] = useState('');

    const [isListening,setIsListening] = useState(false);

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
    // taggle fanction for the recording button
    const toggleVoice = async () => {
      if(isListening){
        await stopVoice();
        setIsListening(false);
      }else{
        await startVoice();
        setIsListening(true);
      }
    };
     
    // speech recognition event handler

    useSpeechRecognitionEvent("result", (event) => {
  const text = event.results[0]?.transcript;
  if (!text) return;

  setNote(text);

  const parsed = parsedTransaction(text);

  if (parsed.amount) {
    setAmount(parsed.amount.toString());
  }

  console.log("Parsed voice transaction:", parsed);
});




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


        {/* recording button icon  */}
          <TouchableOpacity
  onPress={toggleVoice}
  style={{
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: isListening ? "#E53935" : "#1E88E5",
    alignItems: "center",
    justifyContent: "center", 
  }}
>
  <MaterialIcons
    name={isListening ? "stop" : "mic"}
    size={24}
    color="#fff"
  />
</TouchableOpacity>


        <Text>Voice Input: {transcript}</Text>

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


