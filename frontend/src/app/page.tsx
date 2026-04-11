"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "../lib/api";

function SearchIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function StarIcon({ filled, onClick }) {
  return (
    <span onClick={onClick} className="cursor-pointer text-xl">
      {filled ? '⭐' : '☆'}
    </span>
  );
}

function TutorialCard({ tutorial, index }) {
  const difficultyClass = {
    easy: "tag-easy",
    medium: "tag-medium", 
    hard: "tag-hard",
  }[tutorial.difficulty];
  
  const difficultyText = {
    easy: "简单",
    medium: "中等",
    hard: "困难",
  }[tutorial.difficulty];

  return (
    <Link
      href={`/tutorial/${tutorial.id}`}
      className={`card-glow bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-5 animate-fade-in animate-stagger-${(index % 6) + 1} opacity-0`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`tag ${difficultyClass}`}>{difficultyText}</span>
        <span className="text-xs text-[var(--text-muted)]">{tutorial.estimatedTime}</span>
      </div>
      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{tutorial.title}</h3>
      <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2">{tutorial.description}</p>
      <div className="flex flex-wrap gap-2">
        {tutorial.tags?.split(',').slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs px-2 py-1 bg-[var(--bg-tertiary)] text-[var(--text-muted)] rounded">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

function CommentSection({ tutorialId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(5);
  const [sessionId] = useState(() => 'web_' + Math.random().toString(36).substr(2, 9));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadComments();
  }, [tutorialId]);

  const loadComments = async () => {
    try {
      const data = await api.getComments(tutorialId);
      setComments(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const submitComment = async () => {
    if (!newComment.trim()) return;
    try {
      await api.addComment(sessionId, tutorialId, newComment, rating);
      setNewComment('');
      loadComments();
    } catch (e) {
      console.error('评论失败:', e);
    }
  };

  if (loading) return <div className="text-[var(--text-muted)]">加载评论...</div>;

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4">💬 评论</h3>
      
      <div className="bg-[var(--bg-secondary)] rounded-xl p-4 mb-6">
        <textarea
          className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg p-3 text-[var(--text-primary)] resize-none"
          rows={3}
          placeholder="发表评论..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <span className="text-[var(--text-secondary)]">评分:</span>
            {[1,2,3,4,5].map(n => (
              <span key={n} onClick={() => setRating(n)} className="cursor-pointer text-xl">
                {n <= rating ? '⭐' : '☆'}
              </span>
            ))}
          </div>
          <button
            onClick={submitComment}
            className="px-4 py-2 bg-[var(--accent-green)] text-white rounded-lg hover:opacity-90"
          >
            提交评论
          </button>
        </div>
      </div>

      {comments.length === 0 ? (
        <p className="text-[var(--text-muted)]">暂无评论，快来抢沙发！</p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[var(--accent-blue)] font-medium">用户</span>
                <span className="text-[var(--accent-yellow)]">{'⭐'.repeat(comment.rating || 0)}</span>
              </div>
              <p className="text-[var(--text-primary)]">{comment.content}</p>
              <p className="text-xs text-[var(--text-muted)] mt-2">
                {comment.createdAt ? new Date(comment.createdAt).toLocaleString() : ''}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TutorialDetail({ tutorialId }) {
  const [tutorial, setTutorial] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTutorial(tutorialId).then(setTutorial).catch(console.error).finally(() => setLoading(false));
  }, [tutorialId]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-[var(--text-muted)]">加载中...</div>;
  if (!tutorial) return <div className="min-h-screen flex items-center justify-center text-[var(--text-muted)]">教程不存在</div>;

  const difficultyClass = {
    easy: "tag-easy",
    medium: "tag-medium",
    hard: "tag-hard",
  }[tutorial.difficulty];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-lg border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div className="flex-1">
              <Link href="/" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]">首页</Link>
              <span className="text-[var(--text-muted)]"> / </span>
              <span className="text-[var(--text-primary)]">{tutorial.title}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-4">
          <span className={`tag ${difficultyClass}`}>
            {tutorial.difficulty === 'easy' ? '简单' : tutorial.difficulty === 'medium' ? '中等' : '困难'}
          </span>
          <span className="text-sm text-[var(--text-muted)]">{tutorial.estimatedTime}</span>
        </div>
        
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-4">{tutorial.title}</h1>
        <p className="text-lg text-[var(--text-secondary)] mb-6">{tutorial.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {tutorial.tags?.split(',').map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 bg-[var(--bg-secondary)] text-[var(--text-muted)] rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <CommentSection tutorialId={tutorialId} />
      </main>
    </div>
  );
}

function HomeContent() {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category");
  const [tutorials, setTutorials] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [tutorialsData, categoriesData] = await Promise.all([
          api.getTutorials(selectedCategory ? { category: selectedCategory } : {}),
          api.getCategories(),
        ]);
        setTutorials(tutorialsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('加载数据失败:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [selectedCategory]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredTutorials = tutorials.filter((t) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return t.title.toLowerCase().includes(q) || 
           t.description?.toLowerCase().includes(q) ||
           t.tags?.toLowerCase().includes(q);
  });

  const currentCategory = categories.find(c => c.id === selectedCategory);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-[var(--text-muted)]">加载中...</div>;
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-lg border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">OpsGuide</h1>
                <p className="text-xs text-[var(--text-muted)]">运维部署教程宝</p>
              </div>
            </Link>
            <div className="flex-1 max-w-xl relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                <SearchIcon />
              </div>
              <input
                type="text"
                placeholder="搜索教程..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 pb-2 -mb-px overflow-x-auto">
            <Link href="/" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${!selectedCategory ? "bg-[var(--accent-blue)] text-white" : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}>全部</Link>
            {categories.map((cat) => (
              <Link key={cat.id} href={`/?category=${cat.id}`} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${selectedCategory === cat.id ? "bg-[var(--accent-blue)] text-white" : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}>
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentCategory && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-3">
              <span className="text-3xl">{currentCategory.icon}</span>
              {currentCategory.name}
            </h2>
          </div>
        )}

        {!selectedCategory && !searchQuery && (
          <div className="text-center py-12 mb-8">
            <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">运维部署 so easy</h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">收录 Docker、Kubernetes、监控、CI/CD 等常见运维场景的详细部署教程</p>
          </div>
        )}

        {filteredTutorials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTutorials.map((t, i) => <TutorialCard key={t.id} tutorial={t} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">未找到教程</h3>
            <p className="text-[var(--text-secondary)]">试试其他关键词或分类</p>
          </div>
        )}
      </main>

      <button onClick={scrollToTop} className={`scroll-to-top ${showScrollTop ? "visible" : ""}`} aria-label="回到顶部">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      <footer className="border-t border-[var(--border)] mt-16 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-[var(--text-muted)]">
          <p>运维教程 APP - 让部署更简单</p>
        </div>
      </footer>
    </div>
  );
}

export default function Page() {
  const searchParams = useSearchParams();
  const tutorialId = searchParams.get('id');
  
  if (tutorialId) {
    return <TutorialDetail tutorialId={parseInt(tutorialId)} />;
  }
  
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[var(--text-muted)]">加载中...</div>}>
      <HomeContent />
    </Suspense>
  );
}