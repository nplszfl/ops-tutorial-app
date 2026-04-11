"use client";

import { useState, useEffect } from "react";
import { tutorials, Tutorial, categories } from "@/data/tutorials";
import Link from "next/link";
import { useParams } from "next/navigation";

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button onClick={handleCopy} className={`copy-btn ${copied ? "copied" : ""}`}>
      {copied ? "已复制!" : "复制"}
    </button>
  );
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  return (
    <div className="code-block">
      <CopyButton code={code} />
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function TutorialPage() {
  const params = useParams();
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const found = tutorials.find((t) => t.id === params.id);
    setTutorial(found || null);
    setCurrentStep(0);
    window.scrollTo(0, 0);
  }, [params.id]);

  if (!tutorial) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">404</div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">教程未找到</h2>
          <Link href="/" className="text-[var(--accent-blue)] hover:underline">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const category = categories.find((c) => c.id === tutorial.category);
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
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-lg border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link
              href={category ? `/?category=${category.id}` : "/"}
              className="p-2 rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <Link href="/" className="hover:text-[var(--text-primary)]">首页</Link>
                <span>/</span>
                {category && (
                  <>
                    <Link href={`/?category=${category.id}`} className="hover:text-[var(--text-primary)]">
                      {category.icon} {category.name}
                    </Link>
                    <span>/</span>
                  </>
                )}
                <span className="text-[var(--text-primary)]">{tutorial.title}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Tutorial Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`tag ${difficultyClass}`}>{difficultyText}</span>
            <span className="text-sm text-[var(--text-muted)]">{tutorial.estimatedTime}</span>
          </div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-4">{tutorial.title}</h1>
          <p className="text-lg text-[var(--text-secondary)] mb-4">{tutorial.description}</p>
          <div className="flex flex-wrap gap-2">
            {tutorial.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 bg-[var(--bg-secondary)] text-[var(--text-muted)] rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Step Indicator */}
        <div className="mb-8">
          <div className="step-indicator">
            {tutorial.steps.map((step, index) => (
              <div key={step.step} className="flex items-center flex-1">
                <button
                  onClick={() => setCurrentStep(index)}
                  className={`step-dot ${
                    index === currentStep
                      ? "active"
                      : index < currentStep
                      ? "completed"
                      : "pending"
                  }`}
                >
                  {index < currentStep ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    step.step
                  )}
                </button>
                {index < tutorial.steps.length - 1 && (
                  <div className={`step-line flex-1 mx-2 ${index < currentStep ? "completed" : ""}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="space-y-8">
          {tutorial.steps.map((step, index) => (
            <div
              key={step.step}
              className={`bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-6 ${
                index === currentStep ? "block" : "hidden"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-[var(--accent-blue)] text-white flex items-center justify-center font-semibold">
                  {step.step}
                </span>
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">{step.title}</h2>
              </div>

              <p className="text-[var(--text-secondary)] mb-6">{step.content}</p>

              {step.code && <CodeBlock code={step.code} language={step.codeLanguage} />}
            </div>
          ))}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
              disabled={currentStep === 0}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                currentStep === 0
                  ? "bg-[var(--bg-tertiary)] text-[var(--text-muted)] cursor-not-allowed"
                  : "bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-blue)]"
              }`}
            >
              上一步
            </button>
            <span className="text-sm text-[var(--text-muted)]">
              {currentStep + 1} / {tutorial.steps.length}
            </span>
            <button
              onClick={() => setCurrentStep((s) => Math.min(tutorial.steps.length - 1, s + 1))}
              disabled={currentStep === tutorial.steps.length - 1}
              className={`px-6 py-3 rounded-lg font-medium transition-all btn-glow ${
                currentStep === tutorial.steps.length - 1
                  ? "bg-[var(--bg-tertiary)] text-[var(--text-muted)] cursor-not-allowed"
                  : "bg-[var(--accent-blue)] text-white"
              }`}
            >
              {currentStep === tutorial.steps.length - 1 ? "完成" : "下一步"}
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] mt-16 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-[var(--text-muted)]">
          <p>运维教程 APP - 让部署更简单</p>
        </div>
      </footer>
    </div>
  );
}

export default TutorialPage;