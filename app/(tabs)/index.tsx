import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../../api/axiosConfig';
import { useAuth } from '../_layout';

export default function DirectoryScreen() {
  const router = useRouter();
  const { currentUser, setCurrentUser, usersTable, setUsersTable } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const response = await api.get('/api/users');
      if (response.data.success) {
        setUsersTable(response.data.users);
      }
    } catch (error) {
      console.error('Failed to sync directory updates:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUsersTable([]);
    router.replace('/auth/login');
  };

  if (!currentUser) {
    return (
      <View style={styles.guestContainer}>
        <Text style={styles.guestTitle}>Access Restricted</Text>
        <Text style={styles.guestSubtitle}>Please authenticate to view the registered user records database.</Text>
        <TouchableOpacity style={styles.primaryLinkButton} onPress={() => router.push('/auth/login')}>
          <Text style={styles.linkButtonText}>Go to Login Screen</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeBanner}>Welcome, {currentUser.name} 👋</Text>
      <Text style={styles.tableLegend}>Global Registered Users Directory</Text>

      <FlatList
        data={usersTable}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.tableLayoutWrapper}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#007AFF" />
        }
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <Text style={[styles.headerCell, { flex: 1 }]}>ID</Text>
            <Text style={[styles.headerCell, { flex: 3 }]}>Name</Text>
            <Text style={[styles.headerCell, { flex: 4 }]}>Email</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.dataRow}>
            <Text style={[styles.dataCell, { flex: 1 }]}>{item.id}</Text>
            <Text style={[styles.dataCell, { flex: 3 }]} numberOfLines={1}>{item.name}</Text>
            <Text style={[styles.dataCell, { flex: 4 }]} numberOfLines={1}>{item.email}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.logoutActionBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, backgroundColor: '#f8f9fa', paddingTop: 20 },
  guestContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40, backgroundColor: '#f8f9fa' },
  guestTitle: { fontSize: 24, fontWeight: 'bold', color: '#343a40', marginBottom: 12 },
  guestSubtitle: { fontSize: 15, color: '#6c757d', textAlign: 'center', marginBottom: 30, lineHeight: 22 },
  primaryLinkButton: { height: 48, backgroundColor: '#007AFF', borderRadius: 8, justifyContent: 'center', paddingHorizontal: 24 },
  linkButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  welcomeBanner: { fontSize: 22, fontWeight: 'bold', color: '#212529', marginBottom: 4 },
  tableLegend: { fontSize: 14, color: '#6c757d', marginBottom: 20 },
  tableLayoutWrapper: { backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#dee2e6', overflow: 'hidden', marginBottom: 20 },
  headerRow: { flexDirection: 'row', backgroundColor: '#e9ecef', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 1, borderColor: '#dee2e6' },
  dataRow: { flexDirection: 'row', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 1, borderColor: '#f1f3f5' },
  headerCell: { fontWeight: 'bold', color: '#495057', fontSize: 13 },
  dataCell: { color: '#212529', fontSize: 13 },
  logoutActionBtn: { height: 50, backgroundColor: '#dc3545', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginBottom: 25 },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});