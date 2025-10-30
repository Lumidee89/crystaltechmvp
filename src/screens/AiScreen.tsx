// screens/AiScreen.tsx

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import {AppText, Spacer} from '@app/components'; // Assuming these components exist
import {AppColors} from '@app/utils'; // Assuming this color utility exists

// Define the structure for a chat message
interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const AiScreen = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {role: 'assistant', content: 'Hi! My name is Precious - your AI Assistant, How can I help you today?'},
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const OPENAI_API_KEY = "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";

  const handleSendPrompt = async () => {
    if (!prompt.trim() || isLoading) {
      return;
    }

    setIsLoading(true);

    setChatHistory(prevHistory => [
      ...prevHistory,
      {role: 'user', content: prompt},
    ]);
    setPrompt(''); // Clear input field

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo', 
          messages: [
            {role: 'system', content: 'You are a helpful assistant.'},
            ...chatHistory.slice(1), 
            {role: 'user', content: prompt},
          ],
          temperature: 0.7,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${OPENAI_API_KEY}`,
          },
        },
      );

      const aiResponse = response.data.choices[0].message.content;

      // Add AI's response to chat history
      setChatHistory(prevHistory => [
        ...prevHistory,
        {role: 'assistant', content: aiResponse},
      ]);
    } catch (error) {
      console.error('Error fetching response from OpenAI:', error);
      setChatHistory(prevHistory => [
        ...prevHistory,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again later.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Spacer space={27} />
      <AppText fontSize="large" fontFamily="ManropeBold" style={styles.headerText}>
        Support
      </AppText>
      <Spacer space={20} />

      <ScrollView style={styles.chatContainer}>
        {chatHistory.map((message, index) => (
          <View
            key={index}
            style={[
              styles.messageBubble,
              message.role === 'user'
                ? styles.userMessage
                : styles.assistantMessage,
            ]}>
            <AppText color={message.role === 'user' ? 'PureWhite' : 'GreyDark'}>
              {message.content}
            </AppText>
          </View>
        ))}
        {isLoading && (
          <View style={styles.loadingIndicator}>
            <ActivityIndicator size="small" color={AppColors.PrimaryBlue} />
            <AppText color="GreyDark"> AI is typing...</AppText>
          </View>
        )}
        <Spacer space={20} />
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask me anything..."
          placeholderTextColor={AppColors.GreyLightest}
          value={prompt}
          onChangeText={setPrompt}
          multiline
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSendPrompt}
          disabled={isLoading}>
          <AppText color="PureWhite">Send</AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.PureWhite,
    padding: 20,
  },
  headerText: {
    textAlign: 'center',
    color: AppColors.PrimaryBlue,
  },
  chatContainer: {
    flex: 1,
    marginBottom: 10,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    maxWidth: '80%',
  },
  userMessage: {
    backgroundColor: AppColors.PrimaryBlue,
    alignSelf: 'flex-end',
  },
  assistantMessage: {
    backgroundColor: AppColors.GreyLightest,
    alignSelf: 'flex-start',
  },
  loadingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: AppColors.GreyLightest,
    paddingTop: 10,
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: AppColors.GreyLightest,
    borderRadius: 25,
    paddingHorizontal: 15,
    marginRight: 10,
    color: "#A9A9A9",
  },
  sendButton: {
    backgroundColor: AppColors.PrimaryBlue,
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
});

export default AiScreen;
