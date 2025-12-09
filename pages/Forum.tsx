import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ForumPost, PostStatus } from '../types';
import { Heart, MessageCircle, Trash2, CheckCircle, XCircle, Lock, Send } from 'lucide-react';

const Forum: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [category, setCategory] = useState('Geral');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [newComments, setNewComments] = useState<{ [key: string]: string }>({});

  // Load posts from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('forum_posts');
    if (saved) {
      setPosts(JSON.parse(saved));
    }
  }, []);

  // Save posts to localStorage
  useEffect(() => {
    localStorage.setItem('forum_posts', JSON.stringify(posts));
  }, [posts]);

  // Auto-hide notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const isAdmin = user?.role === 'ADMIN'; // Role-based admin check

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

    const newPost: ForumPost = {
      id: Date.now().toString(),
      authorId: user?.username || 'unknown',
      authorUsername: user?.username || 'Anônimo',
      title: newPostTitle,
      content: newPostContent,
      createdAt: new Date().toLocaleDateString('pt-BR'),
      status: isAdmin ? 'APROVADO' : 'PENDENTE',
      category,
      likes: 0,
      comments: [],
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setError(null);
    showNotification('success', isAdmin ? '✅ Postagem publicada!' : '⏳ Postagem enviada para aprovação');
  };

  const handleToggleLike = (postId: string) => {
    setPosts(
      posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
              liked: !p.liked,
            }
          : p
      )
    );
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

  const handleAddComment = (postId: string) => {
    const commentText = newComments[postId]?.trim();
    if (!commentText) {
      showNotification('error', 'Comentário não pode estar vazio');
      return;
    }

    if (!isAuthenticated) {
      showNotification('error', 'Você precisa estar logado para comentar');
      return;
    }

    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: Date.now().toString(),
                  authorUsername: user?.username || 'Anônimo',
                  content: commentText,
                  createdAt: new Date().toLocaleDateString('pt-BR'),
                  likes: 0,
                },
              ],
            }
          : post
      )
    );

    setNewComments({ ...newComments, [postId]: '' });
    showNotification('success', '💬 Comentário adicionado!');
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.filter((c) => c.id !== commentId),
            }
          : post
      )
    );
    showNotification('success', '🗑️ Comentário deletado');
  };

  const handleToggleCommentLike = (postId: string, commentId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: post.comments.map((c) =>
                c.id === commentId
                  ? {
                      ...c,
                      likes: c.liked ? c.likes - 1 : c.likes + 1,
                      liked: !c.liked,
                    }
                  : c
              ),
            }
          : post
      )
    );
  };

  const approvedPosts = posts.filter((p) => p.status === 'APROVADO');
  const pendingPosts = posts.filter((p) => p.status === 'PENDENTE');

  const categories = ['Geral', 'Dúvidas', 'Teórias', 'Eventos', 'Sugestões'];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-white font-mono mb-2">🗣️ FÓRUM DA FRONTEIRA</h1>
      <p className="text-gray-400 font-mono mb-8">Conecte com outros viajantes, compartilhe teorias e perguntas</p>

      {/* Notification Toast */}
      {notification && (
        <div
          className={`fixed top-24 right-4 px-6 py-3 rounded font-mono text-sm z-50 animate-fade-in ${
            notification.type === 'success'
              ? 'bg-green-600 text-white'
              : 'bg-red-600 text-white'
          }`}
        >
          {notification.message}
        </div>
      )}

      {/* Create Post Section */}
      {isAuthenticated ? (
        <div className="bg-black/50 border border-magic-green/30 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-bold text-magic-green mb-4 font-mono">✍️ Nova Postagem</h2>
          
          <input
            type="text"
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
            placeholder="Título da sua postagem..."
            className="w-full bg-gray-900 border border-gray-800 text-white p-2 rounded mb-3 font-mono text-sm"
          />

          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="Conte sua história ou faça uma pergunta..."
            className="w-full bg-gray-900 border border-gray-800 text-white p-2 rounded mb-3 font-mono text-sm h-24"
          />

          <div className="flex gap-4 items-end">
            <div>
              <label className="text-xs text-gray-400 font-mono mb-1 block">Categoria:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-gray-900 border border-gray-800 text-white p-2 rounded font-mono text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleCreatePost}
              className="px-4 py-2 bg-magic-green text-black rounded font-bold text-sm font-mono hover:bg-white transition-colors"
            >
              Postar
            </button>
          </div>

          {error && <p className="text-red-400 text-xs font-mono mt-2">{error}</p>}
          {!isAdmin && (
            <p className="text-yellow-600 text-xs font-mono mt-2">
              ⏳ Sua postagem será revisada pelo ADM antes de ser publicada
            </p>
          )}
        </div>
      ) : (
        <div className="bg-black/50 border border-gray-700 rounded-lg p-6 mb-8 text-center">
          <p className="text-gray-400 font-mono">Faça login para postar no fórum</p>
        </div>
      )}

      {/* Admin Moderation Panel */}
      {isAdmin && pendingPosts.length > 0 && (
        <div className="bg-black/50 border border-tech-cyan/30 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-bold text-tech-cyan mb-4 font-mono">🔍 Painel de Moderação</h2>
          <p className="text-gray-400 text-xs font-mono mb-4">{pendingPosts.length} postagem(ns) aguardando aprovação</p>

          {pendingPosts.map((post) => (
            <div key={post.id} className="bg-gray-900 border border-tech-cyan/20 p-4 rounded mb-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-white font-bold font-mono">{post.title}</h3>
                  <p className="text-xs text-gray-400 font-mono">Por: {post.authorUsername}</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-3">{post.content}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleApprovePost(post.id)}
                  className="px-3 py-1 bg-green-600 text-white rounded text-xs font-mono hover:bg-green-700 flex items-center gap-1"
                >
                  <CheckCircle size={12} /> Aprovar
                </button>
                <button
                  onClick={() => handleRejectPost(post.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded text-xs font-mono hover:bg-red-700 flex items-center gap-1"
                >
                  <XCircle size={12} /> Rejeitar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Posts Feed */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white font-mono mb-4">
          📰 Postagens Aprovadas ({approvedPosts.length})
        </h2>

        {approvedPosts.length === 0 ? (
          <div className="bg-black/50 border border-gray-700 rounded-lg p-8 text-center">
            <p className="text-gray-400 font-mono">Nenhuma postagem ainda. Seja o primeiro!</p>
          </div>
        ) : (
          approvedPosts.map((post) => (
            <div key={post.id} className="bg-black/50 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-700 transition-colors">
              {/* Post Header */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white font-mono">{post.title}</h3>
                    <div className="flex gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-gray-400 font-mono">👤 {post.authorUsername}</span>
                      <span className="text-xs text-gray-400 font-mono">📅 {post.createdAt}</span>
                      <span className="text-xs px-2 py-0.5 bg-gray-900 rounded border border-gray-700 text-gray-300 font-mono">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                      title="Deletar postagem"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>

                <p className="text-gray-300 text-sm mb-4">{post.content}</p>

                <div className="flex gap-6 pt-3 border-t border-gray-800">
                  <button
                    onClick={() => handleToggleLike(post.id)}
                    className={`flex items-center gap-2 text-sm font-mono transition-colors ${
                      post.liked ? 'text-red-400' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Heart size={16} fill={post.liked ? 'currentColor' : 'none'} />
                    {post.likes}
                  </button>
                  <button
                    title="Ver comentários"
                    onClick={() => setExpandedPostId(expandedPostId === post.id ? null : post.id)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-mono transition-colors cursor-pointer"
                  >
                    <MessageCircle size={16} />
                    {post.comments.length}
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              {expandedPostId === post.id && (
                <div className="bg-gray-900/50 border-t border-gray-800 p-6">
                  <h4 className="text-sm font-bold text-magic-green mb-4 font-mono">💬 Comentários ({post.comments.length})</h4>

                  {/* Comments List */}
                  <div className="space-y-3 mb-4">
                    {post.comments.length === 0 ? (
                      <p className="text-xs text-gray-500 font-mono">Nenhum comentário ainda</p>
                    ) : (
                      post.comments.map((comment) => (
                        <div key={comment.id} className="bg-black/30 border border-gray-700 rounded p-3">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="text-xs font-bold text-gray-300 font-mono">{comment.authorUsername}</p>
                              <p className="text-xs text-gray-500 font-mono">{comment.createdAt}</p>
                            </div>
                            {(isAdmin || user?.username === comment.authorUsername) && (
                              <button
                                onClick={() => handleDeleteComment(post.id, comment.id)}
                                className="text-red-400 hover:text-red-300 transition-colors"
                                title="Deletar comentário"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                          <p className="text-sm text-gray-300 mb-2">{comment.content}</p>
                          <button
                            onClick={() => handleToggleCommentLike(post.id, comment.id)}
                            className={`flex items-center gap-1 text-xs font-mono transition-colors ${
                              comment.liked ? 'text-red-400' : 'text-gray-500 hover:text-gray-400'
                            }`}
                          >
                            <Heart size={12} fill={comment.liked ? 'currentColor' : 'none'} />
                            {comment.likes}
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add Comment Form */}
                  {isAuthenticated ? (
                    <div className="flex gap-2">
                      <textarea
                        value={newComments[post.id] || ''}
                        onChange={(e) => setNewComments({ ...newComments, [post.id]: e.target.value })}
                        placeholder="Adicione um comentário..."
                        className="flex-1 bg-gray-900 border border-gray-800 text-white p-2 rounded font-mono text-xs h-20 resize-none"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="px-3 py-2 bg-magic-green text-black rounded font-bold text-xs font-mono hover:bg-white transition-colors flex items-center gap-1"
                      >
                        <Send size={14} />
                      </button>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 font-mono">Faça login para comentar</p>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Forum;
