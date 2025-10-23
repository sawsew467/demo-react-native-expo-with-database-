import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  TextInput,
  Button,
  FlatList,
  View,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useDatabase } from '@nozbe/watermelondb/react';
import { Q } from '@nozbe/watermelondb';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Post from '@/database/models/Post';

function PostItem({ post, onDelete }: { post: Post; onDelete: () => void }) {
  return (
    <ThemedView style={styles.postItem}>
      <View style={styles.postContent}>
        <ThemedText type="subtitle">{post.title}</ThemedText>
        <ThemedText style={styles.postBody}>{post.body}</ThemedText>
        <ThemedText style={styles.postDate}>
          {new Date(post.createdAt).toLocaleString('en-US')}
        </ThemedText>
      </View>
      <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
        <ThemedText style={styles.deleteButtonText}>Delete</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

export default function HomeScreen() {
  const database = useDatabase();
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  // Subscribe to posts changes
  useEffect(() => {
    const subscription = database.collections
      .get<Post>('posts')
      .query(Q.sortBy('created_at', Q.desc))
      .observe()
      .subscribe(setPosts);

    return () => subscription.unsubscribe();
  }, [database]);

  const addPost = async () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert('Error', 'Please enter both title and content');
      return;
    }

    await database.write(async () => {
      await database.get('posts').create((post: any) => {
        post.title = title;
        post.body = body;
      });
    });

    setTitle('');
    setBody('');
    Alert.alert('Success', 'Post created successfully');
  };

  const deletePost = async (post: Post) => {
    Alert.alert('Confirm', 'Are you sure you want to delete this post?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await database.write(async () => {
            await post.markAsDeleted();
          });
        },
      },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">WatermelonDB Demo</ThemedText>
        <ThemedText style={styles.subtitle}>
          Blog Post Management with React Native
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.form}>
        <ThemedText type="subtitle">Create New Post</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#999"
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Content"
          value={body}
          onChangeText={setBody}
          multiline
          numberOfLines={4}
          placeholderTextColor="#999"
        />
        <Button title="Add Post" onPress={addPost} />
      </ThemedView>

      <ThemedView style={styles.listContainer}>
        <ThemedText type="subtitle" style={styles.listTitle}>
          Posts ({posts.length})
        </ThemedText>
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PostItem post={item} onDelete={() => deletePost(item)} />
          )}
          ListEmptyComponent={
            <ThemedText style={styles.emptyText}>
              No posts yet. Create your first post!
            </ThemedText>
          }
        />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginTop: Platform.OS === 'ios' ? 50 : 20,
    marginBottom: 20,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  form: {
    marginBottom: 20,
    padding: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  listContainer: {
    flex: 1,
  },
  listTitle: {
    marginBottom: 12,
  },
  postItem: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  postContent: {
    flex: 1,
  },
  postBody: {
    marginTop: 8,
    opacity: 0.8,
  },
  postDate: {
    marginTop: 8,
    fontSize: 12,
    opacity: 0.5,
  },
  deleteButton: {
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  deleteButtonText: {
    color: '#ff3b30',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    opacity: 0.5,
  },
});
