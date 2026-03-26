import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProductReview } from '../../types';
import { StarRating } from '../ui/StarRating';

interface ReviewCardProps {
  review: ProductReview;
}

function maskEmail(email: string): string {
  const atIndex = email.indexOf('@');
  if (atIndex <= 0) return '***';
  const username = email.substring(0, atIndex);
  if (username.length <= 3) return `${username}***`;
  return `${username.substring(0, 3)}***`;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

export function ReviewCard({ review }: ReviewCardProps) {
  const initial = review.user_email.charAt(0).toUpperCase();

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <View style={styles.meta}>
          <View style={styles.metaTop}>
            <Text style={styles.username}>{maskEmail(review.user_email)}</Text>
            <Text style={styles.date}>{formatDate(review.created_at)}</Text>
          </View>
          <StarRating rating={review.rating} size={14} />
        </View>
      </View>
      {review.title ? (
        <Text style={styles.title}>{review.title}</Text>
      ) : null}
      {review.content ? (
        <Text style={styles.content}>{review.content}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ede8e2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    color: '#302e2b',
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  meta: {
    flex: 1,
    gap: 4,
  },
  metaTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  username: {
    fontSize: 13,
    color: '#302e2b',
    fontFamily: 'BeVietnamPro_500Medium',
  },
  date: {
    fontSize: 11,
    color: '#5e5b57',
    fontFamily: 'BeVietnamPro_400Regular',
  },
  title: {
    fontSize: 14,
    color: '#302e2b',
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  content: {
    fontSize: 14,
    color: '#5e5b57',
    fontFamily: 'BeVietnamPro_400Regular',
    lineHeight: 20,
  },
});
