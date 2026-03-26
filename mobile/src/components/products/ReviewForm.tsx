import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useCreateReview } from '../../hooks/useProducts';
import { StarRating } from '../ui/StarRating';
import { GradientButton } from '../ui/GradientButton';

interface ReviewFormProps {
  productId: number;
  onSuccess?: () => void;
}

export function ReviewForm({ productId, onSuccess }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<{ rating?: string; content?: string }>({});

  const createReview = useCreateReview(productId);

  const validate = () => {
    const e: typeof errors = {};
    if (rating === 0) e.rating = '请选择评分';
    if (content && content.length > 0 && content.length < 10) e.content = '评论至少10个字';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      await createReview.mutateAsync({ rating, title: title || undefined, content: content || undefined });
      setRating(0);
      setTitle('');
      setContent('');
      Alert.alert('成功', '评论已提交！');
      onSuccess?.();
    } catch (err: unknown) {
      const error = err as { response?: { status?: number } };
      if (error.response?.status === 409) {
        Alert.alert('提示', '你已经评价过这个产品了');
      } else {
        Alert.alert('出错了', '提交失败，请稍后重试');
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>写评论</Text>

      {/* Star rating */}
      <View style={styles.field}>
        <Text style={styles.label}>评分 *</Text>
        <StarRating rating={rating} size={32} interactive onRatingChange={setRating} />
        {errors.rating && <Text style={styles.error}>{errors.rating}</Text>}
      </View>

      {/* Title */}
      <View style={styles.field}>
        <Text style={styles.label}>标题（选填）</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="一句话概括…"
          placeholderTextColor="#9c9790"
          style={styles.input}
        />
      </View>

      {/* Content */}
      <View style={styles.field}>
        <Text style={styles.label}>评论内容（选填，至少10字）</Text>
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="分享你的使用体验…"
          placeholderTextColor="#9c9790"
          style={[styles.input, styles.textarea]}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
        {errors.content && <Text style={styles.error}>{errors.content}</Text>}
      </View>

      <GradientButton
        title={createReview.isPending ? '提交中…' : '提交评论'}
        onPress={handleSubmit}
        disabled={createReview.isPending || rating === 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#302e2b',
    fontFamily: 'Nunito_700Bold',
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5e5b57',
    fontFamily: 'NunitoSans_400Regular',
  },
  input: {
    backgroundColor: '#ece8e2',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#302e2b',
    fontFamily: 'NunitoSans_400Regular',
  },
  textarea: {
    height: 96,
    paddingTop: 10,
  },
  error: {
    fontSize: 11,
    color: '#b02500',
    fontFamily: 'NunitoSans_400Regular',
  },
});
