"use client";

import { useState, useEffect, useMemo } from "react";
import Sidebar from "@/components/layout/Sidebar";
import styles from "./problems.module.css";
import { TOPICS } from "@/constants/topics";
import { PROBLEMS } from "@/constants/problems";
import { getCompletedProblems, subscribeToProgress } from "@/utils/progress";
import Link from "next/link";

export default function ProblemsCatalog() {
  const [mounted, setMounted] = useState(false);
  const [solvedMap, setSolvedMap] = useState<Record<string, { solvedAt: string }>>({});
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setMounted(true);
    setSolvedMap(getCompletedProblems());

    const updateCompleted = () => {
      setSolvedMap(getCompletedProblems());
    };
    return subscribeToProgress(updateCompleted);
  }, []);

  // Compute solves, completion percentage, and active metrics for each topic card
  const enrichedTopics = useMemo(() => {
    return TOPICS.map(topic => {
      const topicProblems = PROBLEMS.filter(p => p.topicId === topic.id);
      const totalCount = topicProblems.length;
      let solvedTopicCount = 0;
      
      topicProblems.forEach(p => {
        if (solvedMap[p.id]) solvedTopicCount++;
      });
      
      const percentage = totalCount > 0 ? Math.round((solvedTopicCount / totalCount) * 100) : 0;
      
      let badgeState: 'locked' | 'in_progress' | 'mastered' = 'locked';
      if (percentage === 100 && totalCount > 0) {
        badgeState = 'mastered';
      } else if (percentage > 0) {
        badgeState = 'in_progress';
      }

      return {
        ...topic,
        solvedCount: solvedTopicCount,
        totalCount,
        percentage,
        badgeState
      };
    });
  }, [solvedMap]);

  // Dynamic search filter (matches topic title, description, or subtopics/patterns)
  const filteredTopics = useMemo(() => {
    if (!searchTerm.trim()) return enrichedTopics;
    const query = searchTerm.toLowerCase();
    return enrichedTopics.filter(t => 
      t.title.toLowerCase().includes(query) ||
      t.description.toLowerCase().includes(query) ||
      t.patterns.some(p => p.toLowerCase().includes(query)) ||
      (t.subtopics && t.subtopics.some(s => s.toLowerCase().includes(query)))
    );
  }, [enrichedTopics, searchTerm]);

  // Aggregate stats
  const overallStats = useMemo(() => {
    const totalProblems = PROBLEMS.length;
    const solvedProblems = Object.keys(solvedMap).length;
    const completedTopics = enrichedTopics.filter(t => t.badgeState === 'mastered').length;
    const activeTopics = enrichedTopics.filter(t => t.badgeState === 'in_progress').length;

    return {
      totalProblems,
      solvedProblems,
      completedTopics,
      activeTopics
    };
  }, [solvedMap, enrichedTopics]);

  return (
    <div className={styles.layoutWrapper}>
      <Sidebar />

      <div className={styles.mainWrapper}>
        <main className={styles.contentArea}>
          {/* Header Section */}
          <div className={styles.headerSection}>
            <h1 className={styles.headerTitle}>
              CODEXA PRACTICE PATHWAY
            </h1>
            <p className={styles.headerSubtitle}>
              Master data structures and algorithms systematically. Choose a topic below to explore patterns and solve curated coding challenges.
            </p>
          </div>

          {/* Search bar and overall stats */}
          <div className={styles.filterRow}>
            <div className={styles.searchInputWrapper}>
              <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input 
                type="text" 
                placeholder="Search topics, patterns (e.g. DFS, Sliding Window)..."
                className={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className={styles.statsRow}>
              <div className={styles.statItem} title="Total Solved Challenges">
                <span>SOLVED:</span>
                <span style={{ color: 'var(--text-primary)' }}>{mounted ? overallStats.solvedProblems : 0} / {overallStats.totalProblems}</span>
              </div>
              <div className={styles.statItem} title="Completed Topics (100% Solved)" style={{ borderColor: 'rgba(0,255,102,0.2)' }}>
                <span>MASTERED:</span>
                <span style={{ color: '#00ff66' }}>{mounted ? overallStats.completedTopics : 0} / {TOPICS.length}</span>
              </div>
            </div>
          </div>

          {/* Topics Cards Grid */}
          <div className={styles.topicsGrid}>
            {filteredTopics.length > 0 ? (
              filteredTopics.map(topic => {
                let badgeClass = "";
                let statusLabel = "";
                let showBadge = false;

                if (topic.badgeState === 'mastered') {
                  badgeClass = styles.badgeMastered;
                  statusLabel = "MASTERED 🏆";
                  showBadge = true;
                } else if (topic.badgeState === 'in_progress') {
                  badgeClass = styles.badgeInProgress;
                  statusLabel = "IN PROGRESS";
                  showBadge = true;
                }

                return (
                  <div 
                    key={topic.id} 
                    className={`${styles.topicCard} ${topic.badgeState === 'mastered' ? styles.topicCardMastered : ""}`}
                  >
                    <div className={styles.cardHeader}>
                      <h2 className={styles.cardTitle}>{topic.title}</h2>
                      {mounted && showBadge && (
                        <span className={`${styles.completionBadge} ${badgeClass}`}>
                          {statusLabel}
                        </span>
                      )}
                    </div>

                    <p className={styles.cardDescription}>{topic.description}</p>

                    {/* Subtopics Section */}
                    {topic.subtopics && topic.subtopics.length > 0 && (
                      <div className={styles.subtopicsSection}>
                        <h4 className={styles.subtopicsTitle}>Subtopics</h4>
                        <div className={styles.subtopicsList}>
                          {topic.subtopics.map((sub, sIdx) => (
                            <span key={sIdx} className={styles.subtopicTag}>
                              {sub}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Key Patterns Section */}
                    <div className={styles.subtopicsSection}>
                      <h4 className={styles.subtopicsTitle}>Core Patterns</h4>
                      <div className={styles.subtopicsList}>
                        {topic.patterns.map((pat, pIdx) => (
                          <span 
                            key={pIdx} 
                            className={styles.subtopicTag}
                            style={{ borderColor: 'rgba(0, 255, 102, 0.15)', color: 'var(--accent-primary)' }}
                          >
                            {pat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className={styles.progressSection}>
                      <div className={styles.progressLabel}>
                        <span>Progress</span>
                        <span>{mounted ? topic.solvedCount : 0} / {topic.totalCount} Solved ({mounted ? topic.percentage : 0}%)</span>
                      </div>
                      <div className={styles.progressBarBg}>
                        <div 
                          className={styles.progressBarFill} 
                          style={{ width: `${mounted ? topic.percentage : 0}%` }}
                        />
                      </div>
                    </div>

                    {/* Explore Link */}
                    <Link 
                      href={`/topics/${topic.id}`}
                      className={`${styles.exploreBtn} ${topic.badgeState === 'mastered' ? styles.exploreBtnMastered : ""}`}
                    >
                      EXPLORE TOPIC →
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className={styles.emptyState}>
                NO TOPICS MATCHED YOUR SEARCH TERM "{searchTerm.toUpperCase()}" 🔍
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
