"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import CodeEditor from "@/components/editor/CodeEditor";
import styles from "./problemWorkspace.module.css";
import { getProblemById } from "@/constants/problems";
import { notFound } from "next/navigation";
import { isProblemCompleted, subscribeToProgress, isTodoProblem, toggleTodoProblem } from "@/utils/progress";
import Link from "next/link";

export default function ProblemPage() {
  const params = useParams();
  const problemId = typeof params?.problemId === "string" ? params.problemId : "";
  const problem = getProblemById(problemId);

  const [completed, setCompleted] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [expandedHints, setExpandedHints] = useState<Record<number, boolean>>({});

  const toggleHint = (idx: number) => {
    setExpandedHints(prev => ({ ...prev, [idx]: !prev[idx] }));
  };
  
  // Drag and resize horizontal state (Left width as percentage)
  const [leftWidth, setLeftWidth] = useState(45);
  const [isResizing, setIsResizing] = useState(false);

  const startResizing = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newWidth = (e.clientX / window.innerWidth) * 100;
      // Constrain description pane width between 20% and 80%
      if (newWidth >= 20 && newWidth <= 80) {
        setLeftWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

  useEffect(() => {
    setMounted(true);
    if (problem) {
      setCompleted(isProblemCompleted(problem.id));
      setBookmarked(isTodoProblem(problem.id));
      
      const checkProgress = () => {
        setCompleted(isProblemCompleted(problem.id));
        setBookmarked(isTodoProblem(problem.id));
      };
      
      return subscribeToProgress(checkProgress);
    }
  }, [problemId, problem]);

  if (!problem) {
    notFound();
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className={styles.workspace}>
        {/* Left Pane - Problem Details */}
        <div className={styles.leftPane} style={{ width: `${leftWidth}%` }}>
          <div className={`${styles.problemHeader} animate-fade-in`}>
            <Link 
              href={`/topics/${problem.topicId}`} 
              style={{
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: '0.78rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '16px',
                transition: 'color 0.2s ease',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
              className="hover-scale"
            >
              ← Back to {problem.topicId.replace('-', ' ')}
            </Link>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
              <h1 className={styles.title} style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>{problem.title}</h1>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
                {mounted && (
                  <button
                    onClick={() => toggleTodoProblem(problem.id)}
                    style={{
                      background: bookmarked ? 'rgba(0, 255, 102, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                      color: bookmarked ? '#00ff66' : 'var(--text-secondary)',
                      border: bookmarked ? '1px solid rgba(0, 255, 102, 0.3)' : '1px solid var(--border-color)',
                      borderRadius: '100px',
                      padding: '6px 14px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      outline: 'none',
                      flexShrink: 0,
                      whiteSpace: 'nowrap'
                    }}
                    className="hover-scale"
                    title={bookmarked ? "Remove Bookmark" : "Add to To-Do"}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={bookmarked ? "#00ff66" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <span>{bookmarked ? "Bookmarked" : "Add to To-Do"}</span>
                  </button>
                )}
                {mounted && completed && (
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.1)',
                    color: '#10b981',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '100px',
                    padding: '6px 14px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexShrink: 0,
                    whiteSpace: 'nowrap'
                  }}>
                    <span>✓</span> Solved
                  </div>
                )}
              </div>
            </div>
            
            <div className={styles.meta}>
              <span className={`${styles.badge} ${styles[problem.difficulty.toLowerCase()]}`}>
                {problem.difficulty}
              </span>
              {problem.tags.map(tag => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className={`${styles.description} animate-fade-in`} style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
            {problem.description?.split('\n\n').map((paragraph, index) => (
              <p key={index} style={{ marginBottom: '16px' }} dangerouslySetInnerHTML={{ 
                __html: paragraph
                  .replace(/`([^`]+)`/g, '<code>$1</code>')
                  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                  .replace(/\*([^*]+)\*/g, '<em>$1</em>')
              }} />
            ))}
          </div>

          {problem.examples?.map((example, index) => (
            <div 
              key={example.id} 
              className={`${styles.example} animate-fade-in`} 
              style={{ animationDelay: `${0.15 + index * 0.05}s`, animationFillMode: 'both' }}
            >
              <div className={styles.exampleTitle}>Example {example.id}:</div>
              <p style={{ margin: 0, fontStyle: 'normal' }}>
                <strong>Input:</strong> {example.input}<br />
                <strong>Output:</strong> {example.output}<br />
                {example.explanation && (
                  <>
                    <strong>Explanation:</strong> {example.explanation}
                  </>
                )}
              </p>
            </div>
          ))}

          {problem.constraints && problem.constraints.length > 0 && (
            <div 
              className={`${styles.example} animate-fade-in`} 
              style={{ animationDelay: `${0.2 + (problem.examples?.length || 0) * 0.05}s`, animationFillMode: 'both' }}
            >
              <div className={styles.exampleTitle}>Constraints:</div>
              <ul style={{ paddingLeft: '20px', margin: 0, listStyleType: 'disc' }}>
                {problem.constraints.map((constraint, i) => (
                  <li key={i} style={{ marginBottom: '6px' }} dangerouslySetInnerHTML={{
                    __html: constraint.replace(/`([^`]+)`/g, '<code>$1</code>')
                  }} />
                ))}
              </ul>
            </div>
          )}

          {problem.hints && problem.hints.length > 0 && (
            <div 
              className={`${styles.hintsSection} animate-fade-in`} 
              style={{ animationDelay: `${0.25 + (problem.examples?.length || 0) * 0.05}s`, animationFillMode: 'both' }}
            >
              <h3 className={styles.hintsTitle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: '#FFA116', marginRight: '6px' }}>
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.913A1.993 1.993 0 0 0 15 19H9a1.993 1.993 0 0 0-1.077-.794l-.548-.913z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Hints & Approaches
              </h3>
              <div className={styles.hintsList}>
                {problem.hints.map((hint, idx) => {
                  const isExpanded = !!expandedHints[idx];
                  return (
                    <div key={idx} className={styles.hintContainer}>
                      <button 
                        onClick={() => toggleHint(idx)}
                        className={styles.hintHeader}
                      >
                        <span>💡 Hint {idx + 1}</span>
                        <span>{isExpanded ? '▲' : '▼'}</span>
                      </button>
                      {isExpanded && (
                        <div className={styles.hintContent}>
                          {hint}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Drag Bar Splitter */}
        <div 
          className={`${styles.horizontalDivider} ${isResizing ? styles.horizontalDividerActive : ""}`}
          onMouseDown={startResizing}
        />

        {/* Right Pane - Code Editor */}
        <div className={styles.rightPane} style={{ width: `${100 - leftWidth}%` }}>
          <CodeEditor 
            problemId={problem.id}
            functionName={problem.functionName || "solve"}
            defaultTemplates={problem.defaultTemplates || {}}
            testCases={problem.testCases || []}
          />
        </div>
      </div>
    </div>
  );
}
