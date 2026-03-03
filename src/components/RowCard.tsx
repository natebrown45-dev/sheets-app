import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SheetRow } from '../services/sheets';

interface Props {
  row: SheetRow;
  headers: SheetRow;
}

export default function RowCard({ row, headers }: Props) {
  return (
    <View style={styles.card}>
      {row.map((cell, i) => (
        <View key={i} style={styles.field}>
          <Text style={styles.label}>{headers[i] ?? `Column ${i + 1}`}</Text>
          <Text style={styles.value}>{cell}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  field: { marginBottom: 8 },
  label: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: { fontSize: 15, color: '#222', marginTop: 2 },
});
