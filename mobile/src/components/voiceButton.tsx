import { useSpeechRecognitionEvent, ExpoSpeechRecognitionModule} from "expo-speech-recognition";
import {Platform} from "react-native";
import { Pressable, Text, StyleSheet } from "react-native";
import { useState } from "react";

import { colors, spacing } from "@/src/constants";

//register event 
const [transcript, setTranscript] = useState("");

useSpeechRecognitionEvent("start", () => {
  console.log("Voice started");
});

useSpeechRecognitionEvent("result", (event) => {
  setTranscript(event.results[0]?.transcript ?? "");
});

useSpeechRecognitionEvent("end", () => {
  console.log("Voice stopped");
});

//Start and stop recognition
async function startVoice() {
  const { granted } = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
  if (!granted) return;

  ExpoSpeechRecognitionModule.start({
    lang: "en-US",
    interimResults: true,
    continuous: false,
  });
}

function stopVoice() {
  ExpoSpeechRecognitionModule.stop();
}


//
