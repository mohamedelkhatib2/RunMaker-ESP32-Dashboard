import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { getNodes } from '../services/rainmakerApi';

const DevicesScreen = ({ route, navigation }) => {
  const { token } = route.params;
  const [nodes, setNodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchDevices = useCallback(async () => {
    try {
      setError(null);
      const response = await getNodes(token);

      // The API returns an array of node IDs
      // If node_details=true is passed (as we did in Api), we might get objects
      // Format depends on response structure. Assuming array of objects or IDs.
      let fetchedNodes = [];

      if (response && response.node_details) {
        fetchedNodes = response.node_details; // if API nests under node_details
      } else if (Array.isArray(response)) {
        fetchedNodes = response;
      } else if (response && response.nodes) {
        fetchedNodes = response.nodes;
      }

      setNodes(fetchedNodes);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch devices. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDevices();
  };

  const renderItem = ({ item }) => {
    // Determine node ID and name based on possible API structures
    const nodeId = typeof item === 'string' ? item : item.id || item.node_id;
    const nodeName = item.config?.info?.name || item.name || `جهاز ${nodeId}`;
    const status = item.status?.connectivity?.connected ? 'متصل' : 'غير متصل';
    const isOnline = item.status?.connectivity?.connected;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Control', { nodeId, token, nodeName })}
      >
        <View style={styles.cardContent}>
          <View style={styles.deviceIcon}>
            <Text style={styles.deviceIconText}>💡</Text>
          </View>
          <View style={styles.deviceInfo}>
            <View style={styles.cardHeader}>
              <Text style={styles.deviceName}>{nodeName}</Text>
              <View
                style={[
                  styles.statusIndicator,
                  { backgroundColor: isOnline ? '#4CAF50' : '#F44336' },
                ]}
              />
            </View>
            <Text style={styles.deviceId}>المعرف: {nodeId}</Text>
            <View style={styles.statusContainer}>
              <Text style={[styles.deviceStatus, { color: isOnline ? '#4CAF50' : '#F44336' }]}>
                {status}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>جاري تحميل الأجهزة...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchDevices}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={nodes}
          keyExtractor={(item, index) => {
            return typeof item === 'string' ? item : item.id || item.node_id || index.toString();
          }}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📱</Text>
              <Text style={styles.emptyText}>لا توجد أجهزة مسجلة</Text>
              <Text style={styles.emptySubtext}>قم بإضافة جهاز ESP32 الخاص بك</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  deviceId: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
  },
  deviceStatus: {
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    fontSize: 16,
    marginTop: 50,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007AFF20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  deviceIconText: {
    fontSize: 24,
  },
  deviceInfo: {
    flex: 1,
  },
  statusContainer: {
    marginTop: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    textAlign: 'center',
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  emptySubtext: {
    textAlign: 'center',
    color: '#888',
    fontSize: 14,
  },
  errorText: {
    color: '#F44336',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default DevicesScreen;
