"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import styles from "./topicDetail.module.css";
import { getTopicById } from "@/constants/topics";
import { getProblemsByTopic } from "@/constants/problems";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompletedProblems, subscribeToProgress, toggleTodoProblem, getTodoProblems } from "@/utils/progress";

export default function TopicPage() {
  const params = useParams();
  const topicId = typeof params?.topicId === "string" ? params.topicId : "";
  const topic = getTopicById(topicId);
  
  if (!topic) {
    notFound();
  }

  const problems = useMemo(() => getProblemsByTopic(topicId), [topicId]);
  
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [todoMap, setTodoMap] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);
  const [expandedPatterns, setExpandedPatterns] = useState<Record<string, boolean>>({});

  // Auto-expand the first core pattern by default on load
  useEffect(() => {
    if (topic && topic.patterns.length > 0) {
      setExpandedPatterns({ [topic.patterns[0]]: true });
    }
  }, [topic]);

  useEffect(() => {
    setMounted(true);
    const updateProgress = () => {
      const solved = getCompletedProblems();
      const todo = getTodoProblems();
      const sMap: Record<string, boolean> = {};
      const tMap: Record<string, boolean> = {};
      problems.forEach(p => {
        sMap[p.id] = !!solved[p.id];
        tMap[p.id] = todo.includes(p.id);
      });
      setSolvedMap(sMap);
      setTodoMap(tMap);
    };

    updateProgress();
    return subscribeToProgress(updateProgress);
  }, [topicId, problems]);

  // Group all problems dynamically by core topic patterns or collect under General Problems
  const problemsByPattern = useMemo(() => {
    const mapping: Record<string, typeof problems> = {};
    
    // Initialize empty arrays for all registered patterns
    topic.patterns.forEach(pat => {
      mapping[pat] = [];
    });

    // Populate problem groupings matching core patterns
    problems.forEach(p => {
      let matched = false;
      topic.patterns.forEach(pat => {
        if (p.tags.some(tag => tag.toLowerCase() === pat.toLowerCase())) {
          mapping[pat].push(p);
          matched = true;
        }
      });

      // If a problem does not belong to any listed pattern, catalog it under general
      if (!matched) {
        if (!mapping["General Problems"]) {
          mapping["General Problems"] = [];
        }
        mapping["General Problems"].push(p);
      }
    });

    return mapping;
  }, [topic, problems]);

  // Compute pattern completion state dynamically based on child problems solved status
  const patternCompletionMap = useMemo(() => {
    const compMap: Record<string, boolean> = {};
    Object.entries(problemsByPattern).forEach(([patternName, patProblems]) => {
      if (patProblems.length === 0) {
        compMap[patternName] = false;
        return;
      }
      compMap[patternName] = patProblems.every(p => !!solvedMap[p.id]);
    });
    return compMap;
  }, [problemsByPattern, solvedMap]);

  // Toggle pattern expansion
  const togglePattern = (patternName: string) => {
    setExpandedPatterns(prev => ({
      ...prev,
      [patternName]: !prev[patternName]
    }));
  };

  return (
    <div className={styles.container}>
      <Sidebar />
      <div className={styles.mainWrapper}>
        <main className={`${styles.content} animate-fade-in`}>
          
          {/* Header Description */}
          <div className={styles.header}>
            <h1 className={styles.title}>{topic.title}</h1>
            <p className={styles.description}>{topic.description}</p>
          </div>

          {/* Master Accordion list of Core Patterns inside unified cylindrical containers */}
          <div>
            <h2 className={styles.sectionTitle} style={{ borderBottom: '1px dashed rgba(0, 255, 102, 0.15)', paddingBottom: '12px', marginBottom: '24px' }}>
              Core Subtopics & Patterns
            </h2>
            
            <div className={styles.problemList}>
              {Object.keys(problemsByPattern).map(patternName => {
                const patProblems = problemsByPattern[patternName];
                const isExpanded = !!expandedPatterns[patternName];
                const isCompleted = mounted ? !!patternCompletionMap[patternName] : false;

                return (
                  <div 
                    key={patternName} 
                    className={`${styles.accordionContainer} ${isExpanded ? styles.accordionContainerActive : ""}`}
                  >
                    {/* Unified Clickable Header inside the cylinder */}
                    <div 
                      onClick={() => togglePattern(patternName)}
                      className={styles.accordionHeader}
                    >
                      <div className={styles.problemInfo}>
                        <span className={styles.problemTitle} style={{ fontWeight: 700, letterSpacing: '0.2px' }}>
                          {patternName}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        {/* Display solved count / total count */}
                        <span className={styles.countBadge}>
                          {patProblems.length} {patProblems.length === 1 ? 'Problem' : 'Problems'}
                        </span>

                        {/* Caret indicator */}
                        <span className={`${styles.caretIcon} ${isExpanded ? styles.caretExpanded : ""}`}>
                          ▶
                        </span>
                      </div>
                    </div>

                    {/* Extended cylinder contents */}
                    {isExpanded && (
                      <div className={styles.accordionContent}>
                        {patProblems.length > 0 ? (
                          patProblems.map(problem => {
                            const isProblemCompleted = mounted ? !!solvedMap[problem.id] : false;
                            const isBookmarked = mounted ? !!todoMap[problem.id] : false;
                            
                            return (
                              <Link 
                                key={problem.id} 
                                href={`/problems/${problem.id}`}
                                className={styles.nestedProblemRow}
                              >
                                <div className={styles.problemInfo} style={{ gap: '16px' }}>
                                  <div className={`${styles.statusIcon} ${isProblemCompleted ? styles.completed : styles.incomplete}`} style={{ width: '22px', height: '22px', fontSize: '0.75rem' }}>
                                    {isProblemCompleted ? "✓" : ""}
                                  </div>
                                  <span className={styles.problemTitle} style={{ fontSize: '0.98rem', fontWeight: 500 }}>
                                    {problem.title}
                                  </span>
                                </div>
                                
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                  {/* Difficulty Badge */}
                                  <span className={`${styles.difficultyBadge} ${styles[problem.difficulty.toLowerCase()]}`} style={{ padding: '4px 12px', fontSize: '0.65rem' }}>
                                    {problem.difficulty}
                                  </span>
                                  
                                  {/* LeetCode link */}
                                  <a
                                    href={`https://leetcode.com/problems/${problem.id === "missing-number-bit" ? "missing-number" : problem.id}/`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                    }}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      color: '#FFA116',
                                      transition: 'color 0.2s ease, transform 0.2s ease',
                                      padding: '6px',
                                      borderRadius: '8px',
                                    }}
                                    className="hover-scale"
                                    title="Open on LeetCode"
                                  >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                      <path d="M16.102 17.93l-2.697 2.607c-.466.45-1.211.45-1.677 0l-5.867-5.67a1.16 1.16 0 0 1 0-1.677l5.867-5.67c.466-.45 1.211-.45 1.677 0l2.697 2.607c.466.45.466 1.18 0 1.63l-1.86 1.796a.58.58 0 0 0 0 .815l1.86 1.796c.466.45.466 1.18 0 1.63z" />
                                    </svg>
                                  </a>

                                  {/* To-Do list bookmark toggle */}
                                  <button
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      toggleTodoProblem(problem.id);
                                    }}
                                    style={{
                                      background: 'transparent',
                                      border: 'none',
                                      cursor: 'pointer',
                                      color: isBookmarked ? '#00ff66' : 'rgba(255, 255, 255, 0.25)',
                                      transition: 'color 0.2s ease, transform 0.2s ease',
                                      padding: '6px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      borderRadius: '8px',
                                    }}
                                    className="hover-scale"
                                    title={isBookmarked ? "Remove from To-Do" : "Add to To-Do"}
                                  >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill={isBookmarked ? "#00ff66" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                                    </svg>
                                  </button>
                                </div>
                              </Link>
                            );
                          })
                        ) : (
                          <div style={{ padding: '24px', color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.8rem', fontStyle: 'italic' }}>
                            No problems listed under this pattern yet. Move forward to the next challenge! 🚀
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
