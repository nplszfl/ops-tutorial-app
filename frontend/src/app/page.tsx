"use client";

import { Suspense, useState, useEffect } from "react";
import { categories, tutorials, Category, Tutorial } from "@/data/tutorials";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function SearchIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <Link
      href={`/?category=${category.id}`}
      className={`card-glow bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6 animate-fade-in animate-stagger-${index + 1} opacity-0`}
    >
      <div className="text-4xl mb-4">{category.icon}</div>
      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{category.name}</h3>
      <p className="text-sm text-[var(--text-secondary)] mb-3">{category.description}</p>
      <span className="text-xs text-[var(--text-muted)]">{category.tutorialCount} 个教程</span>
    </Link>
  );
}

function TutorialCard({ tutorial, index }: { tutorial: Tutorial; index: number }) {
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
        {tutorial.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs px-2 py-1 bg-[var(--bg-tertiary)] text-[var(--text-muted)] rounded">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

function HomeContent() {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category");
  const [searchQuery, setSearchQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredTutorials = tutorials.filter((t) => {
    const matchesCategory = !selectedCategory || t.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const currentCategory = categories.find((c) => c.id === selectedCategory);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-lg border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">OpsGuide</h1>
                <p className="text-xs text-[var(--text-muted)]">运维部署教程宝</p>
              </div>
            </Link>

            {/* Search */}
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

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-4 pb-2 -mb-px overflow-x-auto">
            <Link
              href="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                !selectedCategory
                  ? "bg-[var(--accent-blue)] text-white"
                  : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              全部
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/?category=${cat.id}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[var(--accent-blue)] text-white"
                    : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Title */}
        {currentCategory && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-3">
              <span className="text-3xl">{currentCategory.icon}</span>
              {currentCategory.name}
            </h2>
            <p className="text-[var(--text-secondary)] mt-1">{currentCategory.description}</p>
          </div>
        )}

        {!selectedCategory && !searchQuery && (
          <>
            {/* Hero */}
            <div className="text-center py-12 mb-8">
              <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
                运维部署 so easy
              </h2>
              <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                收录 Docker、Kubernetes、监控、CI/CD 等常见运维场景的详细部署教程
              </p>
            </div>

            {/* Categories Grid */}
            <div className="mb-12">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">选择分类</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((cat, i) => (
                  <CategoryCard key={cat.id} category={cat} index={i} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* Tutorials Grid */}
        {filteredTutorials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTutorials.map((tutorial, i) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">未找到教程</h3>
            <p className="text-[var(--text-secondary)]">试试其他关键词或分类</p>
          </div>
        )}
      </main>

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className={`scroll-to-top ${showScrollTop ? "visible" : ""}`}
        aria-label="回到顶部"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] mt-16 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-[var(--text-muted)]">
          <p>运维教程 APP - 让部署更简单</p>
        </div>
      </footer>
    </div>
  );
}

function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-[var(--text-muted)]">加载中...</div></div>}>
      <HomeContent />
    </Suspense>
  );
}

export default HomePage;