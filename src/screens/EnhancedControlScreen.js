import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Switch,
    ScrollView,
    RefreshControl,
    Alert,
    TouchableOpacity,
    Slider,
} from 'react-native';
import { getParams, setParam, updateParams } from '../services/rainmakerApi';

const EnhancedControlScreen = ({ route }) => {
    const { nodeId, token, nodeName } = route.params;
    const [params, setParams] = useState({});
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchNodeParams = useCallback(async () => {
        try {
            const response = await getParams(nodeId, token);
            let nodeParams = {};
            if (response && response[nodeId]) {
                nodeParams = response[nodeId];
            } else {
                nodeParams = response || {};
            }
            setParams(nodeParams);
        } catch (err) {
            console.error(err);
            Alert.alert('خطأ', 'فشل في تحميل معلومات الجهاز');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [nodeId, token]);

    useEffect(() => {
        fetchNodeParams();
    }, [fetchNodeParams]);

    const onRefresh = () => {
        setRefreshing(true);
        fetchNodeParams();
    };

    const handleToggle = async (deviceName, paramName, currentValue) => {
        const newValue = !currentValue;

        // Optimistic UI update
        setParams((prev) => ({
            ...prev,
            [deviceName]: {
                ...prev[deviceName],
                [paramName]: newValue,
            },
        }));

        try {
            await setParam(nodeId, paramName, newValue, token);
        } catch (err) {
            // Revert on failure
            setParams((prev) => ({
                ...prev,
                [deviceName]: {
                    ...prev[deviceName],
                    [paramName]: currentValue,
                },
            }));
            Alert.alert('فشل التحديث', `تعذر تحديث ${paramName}`);
        }
    };

    const handleSliderChange = async (deviceName, paramName, value) => {
        // Optimistic UI update
        setParams((prev) => ({
            ...prev,
            [deviceName]: {
                ...prev[deviceName],
                [paramName]: value,
            },
        }));

        try {
            await setParam(nodeId, paramName, value, token);
        } catch (err) {
            Alert.alert('خطأ', `فشل في تحديث ${paramName}`);
            fetchNodeParams(); // Reload to get correct values
        }
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>جاري التحميل...</Text>
            </View>
        );
    }

    const renderControls = () => {
        const controls = [];

        Object.keys(params).forEach((deviceName) => {
            const deviceParams = params[deviceName];
            if (typeof deviceParams !== 'object' || deviceParams === null) return;

            Object.keys(deviceParams).forEach((paramName) => {
                const paramValue = deviceParams[paramName];

                // Boolean controls (Switch)
                if (typeof paramValue === 'boolean') {
                    controls.push(
                        <View key={`${deviceName}-${paramName}`} style={styles.controlCard}>
                            <View style={styles.controlHeader}>
                                <View style={styles.controlIcon}>
                                    <Text style={styles.controlIconText}>
                                        {paramName.toLowerCase().includes('power') ? '⚡' : '💡'}
                                    </Text>
                                </View>
                                <View style={styles.controlInfo}>
                                    <Text style={styles.deviceName}>{deviceName}</Text>
                                    <Text style={styles.paramName}>{paramName}</Text>
                                </View>
                                <Switch
                                    value={paramValue}
                                    onValueChange={() => handleToggle(deviceName, paramName, paramValue)}
                                    trackColor={{ false: '#D1D1D6', true: '#34C759' }}
                                    thumbColor="#FFFFFF"
                                    ios_backgroundColor="#D1D1D6"
                                />
                            </View>
                        </View>
                    );
                }
                // Numeric controls (Slider) - for brightness, temperature, etc.
                else if (typeof paramValue === 'number') {
                    controls.push(
                        <View key={`${deviceName}-${paramName}`} style={styles.controlCard}>
                            <View style={styles.controlHeader}>
                                <View style={styles.controlIcon}>
                                    <Text style={styles.controlIconText}>
                                        {paramName.toLowerCase().includes('brightness') ? '🔆' : '🎚️'}
                                    </Text>
                                </View>
                                <View style={styles.controlInfo}>
                                    <Text style={styles.deviceName}>{deviceName}</Text>
                                    <Text style={styles.paramName}>{paramName}</Text>
                                </View>
                                <Text style={styles.valueText}>{Math.round(paramValue)}</Text>
                            </View>
                            <Slider
                                style={styles.slider}
                                minimumValue={0}
                                maximumValue={100}
                                value={paramValue}
                                onSlidingComplete={(value) =>
                                    handleSliderChange(deviceName, paramName, Math.round(value))
                                }
                                minimumTrackTintColor="#007AFF"
                                maximumTrackTintColor="#D1D1D6"
                                thumbTintColor="#007AFF"
                            />
                        </View>
                    );
                }
            });
        });

        return controls;
    };

    const allControls = renderControls();

    return (
        <ScrollView
            style={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            <View style={styles.header}>
                <View style={styles.headerIcon}>
                    <Text style={styles.headerIconText}>💡</Text>
                </View>
                <View style={styles.headerInfo}>
                    <Text style={styles.title}>{nodeName || 'التحكم بالجهاز'}</Text>
                    <Text style={styles.subtitle}>{nodeId}</Text>
                </View>
            </View>

            <View style={styles.controlsContainer}>
                {allControls.length > 0 ? (
                    allControls
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyIcon}>🔌</Text>
                        <Text style={styles.emptyText}>لا توجد عناصر تحكم متاحة</Text>
                        <Text style={styles.emptySubtext}>تأكد من تكوين جهاز ESP32 بشكل صحيح</Text>
                    </View>
                )}
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>💡 نصيحة</Text>
                <Text style={styles.infoText}>
                    يمكنك التحكم في LED المتصل بجهاز ESP32 الخاص بك من خلال تبديل المفاتيح أعلاه
                </Text>
            </View>
        </ScrollView>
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
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    headerIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#007AFF20',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    headerIconText: {
        fontSize: 30,
    },
    headerInfo: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    subtitle: {
        fontSize: 12,
        color: '#888',
        marginTop: 5,
    },
    controlsContainer: {
        padding: 15,
    },
    controlCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    controlHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    controlIcon: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#007AFF15',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    controlIconText: {
        fontSize: 22,
    },
    controlInfo: {
        flex: 1,
    },
    deviceName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    paramName: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    valueText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#007AFF',
        marginRight: 10,
    },
    slider: {
        width: '100%',
        height: 40,
        marginTop: 10,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 60,
        paddingHorizontal: 30,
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
    infoCard: {
        backgroundColor: '#E3F2FD',
        padding: 15,
        borderRadius: 10,
        margin: 15,
        marginTop: 5,
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1976D2',
        marginBottom: 8,
    },
    infoText: {
        fontSize: 14,
        color: '#1565C0',
        lineHeight: 20,
    },
});

export default EnhancedControlScreen;
