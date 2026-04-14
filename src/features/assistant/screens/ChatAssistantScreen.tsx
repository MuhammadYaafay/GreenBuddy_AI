import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, FlatList, TextInput, TouchableOpacity, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { Send } from 'lucide-react-native';
import { useChatStore } from '@/src/stores/chatStore';
import { ScreenContainer, AppHeader } from '@/src/shared/components';
import { useTheme } from '@/src/shared/theme/ThemeContext';
import { spacing, borderRadius } from '@/src/shared/theme/spacing';
import { typography } from '@/src/shared/theme/typography';
import { simulateChatResponse } from '@/src/shared/utils';

import type { Plant } from '@/src/features/plants/data/plants.mock';

interface ChatAssistantScreenProps {
  onBack: () => void;
  selectedPlant?: Plant;
}

export function ChatAssistantScreen({ onBack, selectedPlant }: ChatAssistantScreenProps) {
  const { colors, shadows } = useTheme();
  const messages = useChatStore((state) => state.messages);
  const addMessage = useChatStore((state) => state.addMessage);
  const loadMessages = useChatStore((state) => state.loadMessages);
  const sendMessage = useChatStore((state) => state.sendMessage);
  const error = useChatStore((state) => state.error);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  useEffect(() => {
    if (selectedPlant?.id) {
      loadMessages(selectedPlant.id);
    }
  }, [loadMessages, selectedPlant?.id]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');

    setIsLoading(true);
    try {
      if (selectedPlant?.id) {
        await sendMessage(selectedPlant.id, userMessage);
      } else {
        addMessage({
          sender: 'user',
          message: userMessage,
          timestamp: new Date().toISOString(),
        });
        const response = await simulateChatResponse(userMessage);
        addMessage({
          sender: 'assistant',
          message: response,
          timestamp: new Date().toISOString(),
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title={selectedPlant ? `Chat: ${selectedPlant.name}` : 'Plant Assistant'} onBack={onBack} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageContainer,
              item.sender === 'user' && styles.userMessageContainer,
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                { backgroundColor: colors.surfaceSecondary },
                item.sender === 'user' && { backgroundColor: colors.primary },
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  { color: colors.text },
                  item.sender === 'user' && { color: colors.textInverse },
                ]}
              >
                {item.message}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.messagesContent}
        scrollEnabled={true}
      />

      {isLoading && (
        <View style={[styles.typingContainer, { backgroundColor: colors.surfaceSecondary }]}>
          <Text style={[styles.typingText, { color: colors.textSecondary }]}>
            Assistant is typing...
          </Text>
        </View>
      )}

      {!!error && (
        <View style={[styles.typingContainer, { backgroundColor: colors.errorLight }]}> 
          <Text style={[styles.typingText, { color: colors.error }]}> 
            {error}
          </Text>
        </View>
      )}

      <View style={[styles.inputContainer, { backgroundColor: colors.surface, borderTopColor: colors.borderLight }]}>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: colors.surfaceSecondary, color: colors.text },
          ]}
          placeholder="Ask about plant care..."
          value={input}
          onChangeText={setInput}
          placeholderTextColor={colors.textTertiary}
          editable={!isLoading}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: colors.primary },
            (!input.trim() || isLoading) && styles.sendButtonDisabled,
          ]}
          onPress={handleSend}
          disabled={!input.trim() || isLoading}
        >
          <Send size={18} color={colors.textInverse} />
        </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  messagesContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  messageContainer: {
    marginBottom: spacing.md,
    alignItems: 'flex-start',
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  messageText: {
    ...typography.body,
    lineHeight: 22,
  },
  typingContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  typingText: {
    ...typography.small,
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    gap: spacing.sm,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    ...typography.body,
    minHeight: 44,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
});
