import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { apiService } from '../services/api';

const ContactForm = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    if (!email.trim() || !validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    if (!message.trim()) {
      Alert.alert('Error', 'Please enter a message');
      return;
    }

    setLoading(true);

    try {
      await apiService.sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });

      Alert.alert('Success', t('contact.success'));
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      Alert.alert('Error', t('contact.error'));
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, placeholder, value, onChangeText, multiline }) => (
    <View style={styles.fieldContainer}>
      <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.colors.backgroundLight,
            color: theme.colors.text,
            borderColor: theme.colors.border,
          },
          multiline && { height: 120, textAlignVertical: 'top' },
        ]}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textLighter}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        editable={!loading}
      />
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <InputField
          label={t('contact.name')}
          placeholder={t('contact.name')}
          value={name}
          onChangeText={setName}
        />

        <InputField
          label={t('contact.email')}
          placeholder={t('contact.email')}
          value={email}
          onChangeText={setEmail}
        />

        <InputField
          label={t('contact.message')}
          placeholder={t('contact.message')}
          value={message}
          onChangeText={setMessage}
          multiline
        />

        <TouchableOpacity
          style={[
            styles.submitButton,
            { backgroundColor: theme.colors.accent, opacity: loading ? 0.6 : 1 },
          ]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? t('contact.sending') : t('contact.send')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  submitButton: {
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ContactForm;
