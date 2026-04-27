import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import LoginScreen from './LoginScreen';
import UsersScreen from './UsersScreen';
import ChatScreen from './ChatScreen';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  if (selectedUser) {
    return <ChatScreen otherUser={selectedUser} onBack={() => setSelectedUser(null)} />;
  }

  return (
    <UsersScreen onSelectUser={setSelectedUser} />
  );
}