import { useState, useCallback } from 'react';

const API_URL = 'http://localhost:5000/api';

export const useDatabase = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ===== POSTS =====
  const getPosts = useCallback(async (zone?: string) => {
    setLoading(true);
    try {
      const url = zone ? `${API_URL}/posts/${zone}` : `${API_URL}/posts`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Erro ao buscar posts');
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createPost = useCallback(async (post: any) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post)
      });
      if (!response.ok) throw new Error('Erro ao criar post');
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updatePostStatus = useCallback(async (postId: string, status: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/posts/${postId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!response.ok) throw new Error('Erro ao atualizar post');
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deletePost = useCallback(async (postId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/posts/${postId}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Erro ao deletar post');
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const togglePostLike = useCallback(async (postId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/posts/${postId}/like`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('Erro ao adicionar like');
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // ===== COMENTÁRIOS =====
  const addComment = useCallback(async (postId: string, comment: any) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comment)
      });
      if (!response.ok) throw new Error('Erro ao adicionar comentário');
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteComment = useCallback(async (postId: string, commentId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/posts/${postId}/comments/${commentId}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Erro ao deletar comentário');
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    getPosts,
    createPost,
    updatePostStatus,
    deletePost,
    togglePostLike,
    addComment,
    deleteComment,
    clearError: () => setError(null)
  };
};
