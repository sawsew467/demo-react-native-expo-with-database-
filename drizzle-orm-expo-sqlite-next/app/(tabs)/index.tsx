import { useState, useEffect } from 'react';
import {
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  View,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { db, useDrizzleMigrations } from '@/db/client';
import { users, type User, type NewUser } from '@/db/schema';
import { eq } from 'drizzle-orm';

export default function HomeScreen() {
  const [usersList, setUsersList] = useState<User[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const { success, error } = useDrizzleMigrations();

  useEffect(() => {
    console.log('Migration status:', { success, error });
    if (success) {
      console.log('Migrations successful, loading users...');
      loadUsers();
    }
  }, [success]);

  useEffect(() => {
    if (error) {
      console.error('Migration error:', error);
      Alert.alert('Migration Error', error.message);
      setLoading(false);
    }
  }, [error]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const allUsers = await db.select().from(users);
      setUsersList(allUsers);
    } catch (err) {
      Alert.alert('Error', 'Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!name || !email) {
      Alert.alert('Error', 'Name and email are required');
      return;
    }

    try {
      const newUser: NewUser = {
        name,
        email,
        age: age ? parseInt(age) : null,
      };

      if (editingId) {
        await db.update(users).set(newUser).where(eq(users.id, editingId));
        Alert.alert('Success', 'User updated successfully');
      } else {
        await db.insert(users).values(newUser);
        Alert.alert('Success', 'User added successfully');
      }

      resetForm();
      loadUsers();
    } catch (err) {
      Alert.alert('Error', 'Failed to save user');
      console.error(err);
    }
  };

  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
    setAge(user.age?.toString() || '');
  };

  const handleDelete = async (id: number) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this user?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await db.delete(users).where(eq(users.id, id));
            Alert.alert('Success', 'User deleted successfully');
            loadUsers();
          } catch (err) {
            Alert.alert('Error', 'Failed to delete user');
            console.error(err);
          }
        },
      },
    ]);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setAge('');
    setEditingId(null);
  };

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" />
        <ThemedText style={styles.loadingText}>Loading database...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Drizzle ORM + Expo SQLite Demo
        </ThemedText>

        <ThemedView style={styles.formContainer}>
          <ThemedText type="subtitle" style={styles.subtitle}>
            {editingId ? 'Edit User' : 'Add New User'}
          </ThemedText>

          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Age (optional)"
            placeholderTextColor="#999"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <ThemedText style={styles.buttonText}>
                {editingId ? 'Update' : 'Add'} User
              </ThemedText>
            </TouchableOpacity>

            {editingId && (
              <TouchableOpacity style={styles.cancelButton} onPress={resetForm}>
                <ThemedText style={styles.buttonText}>Cancel</ThemedText>
              </TouchableOpacity>
            )}
          </View>
        </ThemedView>

        <ThemedView style={styles.listContainer}>
          <ThemedText type="subtitle" style={styles.subtitle}>
            Users ({usersList.length})
          </ThemedText>

          {usersList.length === 0 ? (
            <ThemedText style={styles.emptyText}>No users yet. Add one above!</ThemedText>
          ) : (
            usersList.map((user) => (
              <ThemedView key={user.id} style={styles.userCard}>
                <View style={styles.userInfo}>
                  <ThemedText type="defaultSemiBold">{user.name}</ThemedText>
                  <ThemedText style={styles.userEmail}>{user.email}</ThemedText>
                  {user.age && <ThemedText style={styles.userAge}>Age: {user.age}</ThemedText>}
                </View>
                <View style={styles.userActions}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEdit(user)}>
                    <ThemedText style={styles.actionText}>Edit</ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(user.id)}>
                    <ThemedText style={styles.actionText}>Delete</ThemedText>
                  </TouchableOpacity>
                </View>
              </ThemedView>
            ))
          )}
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 15,
  },
  formContainer: {
    marginBottom: 30,
    padding: 15,
    borderRadius: 10,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#999',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContainer: {
    marginTop: 10,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    opacity: 0.6,
  },
  userCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(150, 150, 150, 0.2)',
  },
  userInfo: {
    flex: 1,
  },
  userEmail: {
    opacity: 0.7,
    marginTop: 4,
  },
  userAge: {
    opacity: 0.6,
    marginTop: 2,
    fontSize: 14,
  },
  userActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButton: {
    backgroundColor: '#f44336',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  actionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
