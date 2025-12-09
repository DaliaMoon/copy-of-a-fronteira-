import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ZoneType } from '../types';
import { Send, CheckCircle, XCircle, Trash2, Heart } from 'lucide-react';

interface ZonePost {
  id: string;
  zone: ZoneType;
  authorUsername: string;
  title: string;
  content: string;
  createdAt: string;
  status: 'PENDENTE' | 'APROVADO';
  likes: number;
  liked?: boolean;
}

interface PostingWidgetProps {
  zone: ZoneType;
  themeColor: string;
  borderColor: string;
}

const PostingWidget: React.FC<PostingWidgetProps> = ({ zone, themeColor, borderColor }) => {
  const { user, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<ZonePost[]>([]);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('zone_posts');
    if (saved) {
      const allPosts = JSON.parse(saved);
      const zonePosts = allPosts.filter((p: ZonePost) => p.zone === zone);
      setPosts(zonePosts);
    }
  }, [zone]);

  useEffect(() => {
    const saved = localStorage.getItem('zone_posts');
    const allPosts = saved ? JSON.parse(saved) : [];
    const otherZonePosts = allPosts.filter((p: ZonePost) => p.zone !== zone);
    const combined = [...otherZonePosts, ...posts];
    localStorage.setItem('zone_posts', JSON.stringify(combined));
  }, [posts, zone]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const isAdmin = user?.role === 'ADMIN';

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
  };

  const handleCreatePost = () => {
    if (!isAuthenticated) {
      setError('Você precisa estar logado para postar');
      return;
    }
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      setError('Título e conteúdo são obrigatórios');
      return;
    }

    const newPost: ZonePost = {
      id: Date.now().toString(),
      zone,
      authorUsername: user?.username || 'Anônimo',
      title: newPostTitle,
      content: newPostContent,
      createdAt: new Date().toLocaleDateString('pt-BR'),
      status: isAdmin ? 'APROVADO' : 'PENDENTE',
      likes: 0,
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setError(null);
    showNotification('success', isAdmin ? '✅ Postagem publicada!' : '⏳ Postagem enviada para aprovação');
  };

  const handleToggleLike = (postId: string) => {
    setPosts(posts.map((p) =>
      p.id === postId
        ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked }
        : p
    ));
  };

  const handleApprovePost = (postId: string) => {
    setPosts(posts.map((p) => (p.id === postId ? { ...p, status: 'APROVADO' } : p)));
    showNotification('success', '✅ Postagem aprovada!');
  };

  const handleRejectPost = (postId: string) => {
    setPosts(posts.filter((p) => p.id !== postId));
    showNotification('success', '❌ Postagem rejeitada');
  };

  const handleDeletePost = (postId: string) => {
    setPosts(posts.filter((p) => p.id !== postId));
    showNotification('success', '🗑️ Postagem deletada');
  };

  const approvedPosts = posts.filter((p) => p.status === 'APROVADO');
  const pendingPosts = posts.filter((p) => p.status === 'PENDENTE');

  return (
    <div className="space-y-6">
      {/* Debug Info */}
      {isAuthenticated && (
        <div className="bg-gray-900/50 border border-gray-700 rounded p-3">
          <p className="text-xs font-mono text-gray-400">
            👤 {user?.username} • 🎭 {user?.role || 'N/A'} • 🔑 {isAdmin ? 'ADMIN' : 'USER'}
          </p>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div className={`fixed top-24 right-4 px-6 py-3 rounded font-mono text-sm z-50 animate-fade-in ${notification.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          {notification.message}
        </div>
      )}

      {/* Create Post */}
      {isAuthenticated ? (
        <div className={`bg-black/50 border ${borderColor}/30 rounded-lg p-6`}>
          <h3 className={`text-lg font-bold ${themeColor} mb-4 font-mono`}>✍️ Enviar Transmissão</h3>
          <input type="text" value={newPostTitle} onChange={(e) => setNewPostTitle(e.target.value)} placeholder="Título..." className="w-full bg-gray-900 border border-gray-800 text-white p-2 rounded mb-3 font-mono text-sm" />
          <textarea value={newPostContent} onChange={(e) => setNewPostContent(e.target.value)} placeholder="Conteúdo..." className="w-full bg-gray-900 border border-gray-800 text-white p-2 rounded mb-3 font-mono text-sm h-20" />
          <div className="flex gap-2 items-end justify-between">
            <div>
              {error && <p className="text-red-400 text-xs font-mono">{error}</p>}
              {!isAdmin && <p className="text-yellow-600 text-xs font-mono mt-2">⏳ Será revisada pelo ADM</p>}
            </div>
            <button onClick={handleCreatePost} className={`px-4 py-2 ${themeColor.replace('text', 'bg')}/20 ${themeColor} rounded font-bold text-sm font-mono hover:opacity-80 flex items-center gap-1 border ${borderColor}/30`}>
              <Send size={14} /> Enviar
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-black/50 border border-gray-700 rounded-lg p-6 text-center">
          <p className="text-gray-400 font-mono text-sm">Faça login para enviar transmissões</p>
        </div>
      )}

      {/* Moderation Panel */}
      {isAdmin ? (
        <div className="bg-green-900/50 border-2 border-green-500 rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-bold text-green-400 mb-4 font-mono">🔍 PAINEL DE MODERAÇÃO - {pendingPosts.length}</h3>
          {pendingPosts.length === 0 ? (
            <p className="text-green-300 font-mono text-sm p-4 bg-green-900/50 rounded border border-green-700">✅ Nenhuma postagem pendente</p>
          ) : (
            pendingPosts.map((post) => (
              <div key={post.id} className="bg-gray-900 border border-green-700 p-4 rounded mb-3">
                <h4 className="text-white font-bold font-mono">{post.title}</h4>
                <p className="text-xs text-gray-400 font-mono mb-2">👤 {post.authorUsername}</p>
                <p className="text-sm text-gray-300 mb-3">{post.content}</p>
                <div className="flex gap-2">
                  <button onClick={() => handleApprovePost(post.id)} className="px-3 py-1 bg-green-600 text-white rounded text-xs font-mono hover:bg-green-700 flex items-center gap-1">
                    <CheckCircle size={12} /> Aprovar
                  </button>
                  <button onClick={() => handleRejectPost(post.id)} className="px-3 py-1 bg-red-600 text-white rounded text-xs font-mono hover:bg-red-700 flex items-center gap-1">
                    <XCircle size={12} /> Rejeitar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : null}

      {/* Feed */}
      <div>
        <h3 className={`text-lg font-bold ${themeColor} mb-4 font-mono`}>📡 Transmissões Aprovadas ({approvedPosts.length})</h3>
        {approvedPosts.length === 0 ? (
          <div className="bg-black/50 border border-gray-700 rounded-lg p-8 text-center">
            <p className="text-gray-400 font-mono text-sm">Nenhuma transmissão ainda. Seja o primeiro!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {approvedPosts.map((post) => (
              <div key={post.id} className="bg-black/50 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-lg font-bold text-white font-mono">{post.title}</h4>
                    <div className="flex gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-gray-400 font-mono">👤 {post.authorUsername}</span>
                      <span className="text-xs text-gray-400 font-mono">📅 {post.createdAt}</span>
                    </div>
                  </div>
                  {isAdmin && (
                    <button onClick={() => handleDeletePost(post.id)} className="text-red-400 hover:text-red-300 transition-colors" title="Deletar">
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
                <p className="text-gray-300 text-sm mb-4">{post.content}</p>
                <button onClick={() => handleToggleLike(post.id)} className={`flex items-center gap-2 text-sm font-mono transition-colors ${post.liked ? 'text-red-400' : 'text-gray-400 hover:text-white'}`}>
                  <Heart size={16} fill={post.liked ? 'currentColor' : 'none'} />
                  {post.likes}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostingWidget;
