"use client";

import { useState, useEffect, useMemo } from "react";
import { useUser } from "@clerk/nextjs";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import styles from "./dashboard.module.css";
import { TOPICS } from "@/constants/topics";
import { PROBLEMS } from "@/constants/problems";
import { 
  getCompletedProblems, 
  getStreakCount, 
  getMaxStreakCount,
  subscribeToProgress,
  getTodoProblems,
  toggleTodoProblem
} from "@/utils/progress";
import Link from "next/link";

export default function Dashboard() {
  const { user } = useUser();
  const [mounted, setMounted] = useState(false);
  const [solvedMap, setSolvedMap] = useState<Record<string, { solvedAt: string }>>({});
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [todoUpdateTrigger, setTodoUpdateTrigger] = useState(0);
  const [selectedProblemToAdd, setSelectedProblemToAdd] = useState("");

  // Hook for reactivity
  useEffect(() => {
    setMounted(true);

    const updateStats = () => {
      setSolvedMap(getCompletedProblems());
      setStreak(getStreakCount());
      setMaxStreak(getMaxStreakCount());
      setTodoUpdateTrigger(prev => prev + 1);
    };

    updateStats();
    return subscribeToProgress(updateStats);
  }, []);

  const totalProblemsCount = PROBLEMS.length;
  const solvedCount = Object.keys(solvedMap).length;
  const solvedPercentage = Math.round((solvedCount / totalProblemsCount) * 100) || 0;

  // 1. Generate self-contained Calendar Months (Jan-Dec) for the year 2026
  const calendarMonths = useMemo(() => {
    const year = 2026;
    const monthsList = [];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    for (let m = 0; m < 12; m++) {
      const days: (Date | null)[] = [];
      const date = new Date(year, m, 1);
      while (date.getMonth() === m) {
        days.push(new Date(date));
        date.setDate(date.getDate() + 1);
      }

      // Pad the start of the first week of the month to align to day-of-week rows
      const firstDayOfWeek = days[0]!.getDay(); // Sunday=0, Monday=1, etc.
      const startPadding = Array(firstDayOfWeek).fill(null);

      // Pad the end of the last week of the month to complete the 7-slot column
      const lastDayOfWeek = days[days.length - 1]!.getDay();
      const endPadding = Array(6 - lastDayOfWeek).fill(null);

      const allSlots = [...startPadding, ...days, ...endPadding];

      // Chunk into weeks (each column represents 7 days starting Sunday)
      const chunkedWeeks: (Date | null)[][] = [];
      for (let i = 0; i < allSlots.length; i += 7) {
        chunkedWeeks.push(allSlots.slice(i, i + 7));
      }

      monthsList.push({
        name: monthNames[m],
        weeks: chunkedWeeks
      });
    }
    return monthsList;
  }, []);

  // 2. Count solves per calendar date (YYYY-MM-DD)
  const solvesCountByDate = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(solvedMap).forEach(s => {
      if (s.solvedAt) {
        const d = new Date(s.solvedAt);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const dateStr = `${yyyy}-${mm}-${dd}`;
        counts[dateStr] = (counts[dateStr] || 0) + 1;
      }
    });
    return counts;
  }, [solvedMap]);

  // 4. Topic badges completion calculations
  const topicBadges = useMemo(() => {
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
      
      const abbreviation = topic.id
        .split('-')
        .map(w => w[0].toUpperCase())
        .join('')
        .slice(0, 4);

      return {
        ...topic,
        solvedCount: solvedTopicCount,
        totalCount,
        percentage,
        badgeState,
        abbreviation
      };
    });
  }, [solvedMap]);

  // 5. To-Do problems list from localStorage
  const todoList = useMemo(() => {
    const todoIds = getTodoProblems();
    return todoIds.map(id => {
      const p = PROBLEMS.find(prob => prob.id === id);
      if (!p) return null;
      return {
        ...p,
        completed: !!solvedMap[id]
      };
    }).filter(Boolean);
  }, [solvedMap, todoUpdateTrigger]);

  // 6. Available problems list to populate the Search/Add dropdown
  const availableProblemsForTodo = useMemo(() => {
    const todoIds = getTodoProblems();
    return PROBLEMS.filter(p => !todoIds.includes(p.id));
  }, [todoUpdateTrigger]);

  const handleAddTodo = () => {
    if (!selectedProblemToAdd) return;
    toggleTodoProblem(selectedProblemToAdd);
    setSelectedProblemToAdd("");
    setTodoUpdateTrigger(prev => prev + 1);
  };

  const handleRemoveTodo = (id: string) => {
    toggleTodoProblem(id);
    setTodoUpdateTrigger(prev => prev + 1);
  };

  // 7. Solved difficulty statistics
  const difficultyStats = useMemo(() => {
    const stats = {
      Easy: { solved: 0, total: 0 },
      Medium: { solved: 0, total: 0 },
      Hard: { solved: 0, total: 0 },
    };
    
    PROBLEMS.forEach(p => {
      const diff = p.difficulty as 'Easy' | 'Medium' | 'Hard';
      if (stats[diff]) {
        stats[diff].total++;
        if (solvedMap[p.id]) {
          stats[diff].solved++;
        }
      }
    });
    
    return stats;
  }, [solvedMap]);

  // 8. Recommended unsolved problem challenge
  const recommendedChallenge = useMemo(() => {
    return PROBLEMS.find(p => !solvedMap[p.id]) || null;
  }, [solvedMap]);

  // 9. Cyberpunk progress ring metrics
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (solvedPercentage / 100) * circumference;

  const coderRank = useMemo(() => {
    if (solvedCount === 0) return "CODER APPRENTICE";
    if (solvedCount <= 4) return "DSA INITIATE";
    if (solvedCount <= 8) return "DSA SPECIALIST";
    if (solvedCount <= 13) return "DSA GURU";
    return "DSA CONQUEROR 🏆";
  }, [solvedCount]);

  return (
    <div className={styles.layoutWrapper}>
      <Sidebar />

      <div className={styles.mainWrapper}>
        <Navbar />

        <main className={styles.contentArea}>
          {/* Welcome Header */}
          <div className={styles.welcomeSection}>
            <div className={styles.welcomeText}>
              <h1 className={styles.welcomeTitle}>
                WELCOME <span className="text-gradient">{user?.username?.toUpperCase() || user?.firstName?.toUpperCase() || 'ENGINEER'}</span>
                <span className={styles.terminalCursor} />
              </h1>
            </div>
          </div>

          {/* Full-width Leetcode Heatmap Calendar (Spacious, Free Layout) */}
          <div className={styles.widgetCard}>
            <div className={styles.widgetHeader}>
              <h2 className={styles.widgetTitle}>
                <svg className={styles.widgetIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                STREAK HEATMAP
              </h2>
              <div style={{ fontSize: '0.75rem', color: '#00ff66', fontWeight: 800, letterSpacing: '0.5px' }}>ANNUAL SUBMISSION CALENDAR</div>
            </div>

            <div className={styles.calendarWrapper}>
              <div className={styles.heatmapContainer}>
                {/* Heatmap Main Grid */}
                <div className={styles.heatmapGrid}>
                  {/* 12 Months Containers (Native Flex layout) */}
                  <div className={styles.heatmapMonthsContainer}>
                    {calendarMonths.map((m, mIndex) => (
                      <div key={mIndex} className={styles.monthGroup}>
                        {/* Month Label Header */}
                        <div className={styles.monthLabelHeader}>
                          {m.name}
                        </div>
                        
                        {/* Month Weeks Columns */}
                        <div className={styles.monthWeeks}>
                          {m.weeks.map((week, wIndex) => (
                            <div key={wIndex} className={styles.heatmapWeek}>
                              {week.map((day, dIndex) => {
                                if (day === null) {
                                  return (
                                    <div 
                                      key={dIndex} 
                                      className={styles.heatmapDayPlaceholder}
                                    />
                                  );
                                }

                                const yyyy = day.getFullYear();
                                const mm = String(day.getMonth() + 1).padStart(2, '0');
                                const dd = String(day.getDate()).padStart(2, '0');
                                const dateStr = `${yyyy}-${mm}-${dd}`;
                                const solves = solvesCountByDate[dateStr] || 0;
                                
                                let levelClass = styles.level0;
                                if (solves === 1) levelClass = styles.level1;
                                else if (solves === 2) levelClass = styles.level2;
                                else if (solves === 3) levelClass = styles.level3;
                                else if (solves >= 4) levelClass = styles.level4;

                                const formattedDate = day.toLocaleDateString(undefined, { 
                                  month: 'short', 
                                  day: 'numeric', 
                                  year: 'numeric' 
                                });

                                return (
                                  <div 
                                    key={dIndex} 
                                    className={`${styles.heatmapDay} ${levelClass}`}
                                    title={`${solves} solved on ${formattedDate}`}
                                  />
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Legend and Sub-metadata */}
                <div className={styles.heatmapFooter}>
                  <div className={styles.heatmapLegend}>
                    <span>Less</span>
                    <div className={`${styles.legendBox} ${styles.level0}`} />
                    <div className={`${styles.legendBox} ${styles.level1}`} />
                    <div className={`${styles.legendBox} ${styles.level2}`} />
                    <div className={`${styles.legendBox} ${styles.level3}`} />
                    <div className={`${styles.legendBox} ${styles.level4}`} />
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grid Layout: Left analytics column and Right to-do list column */}
          <div className={styles.dashboardGrid}>
            
            {/* Left Column: Metrics Overview, Difficulty Breakdown, Badges */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Redesigned Metrics Overview Panel */}
              <div className={styles.widgetCard}>
                <div className={styles.widgetHeader}>
                  <h2 className={styles.widgetTitle}>
                    <svg className={styles.widgetIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    METRICS OVERVIEW
                  </h2>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', padding: '10px 0' }}>
                  {/* Glowing circular progress gauge */}
                  <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)', position: 'absolute', top: 0, left: 0 }}>
                      <circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="transparent"
                        stroke="rgba(0, 255, 102, 0.03)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="transparent"
                        stroke="var(--accent-primary)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        style={{ filter: 'drop-shadow(0 0 6px rgba(0, 255, 102, 0.5))' }}
                      />
                    </svg>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
                      <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>{mounted ? solvedPercentage : 0}%</span>
                      <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>COMPLETED</span>
                    </div>
                  </div>

                  {/* Solved stats and streak rows */}
                  <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '4px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderRight: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>SOLVED</span>
                      <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--accent-primary)' }}>{mounted ? solvedCount : 0} / {mounted ? totalProblemsCount : 0}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>STREAK</span>
                      <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffcc00', textShadow: '0 0 4px rgba(255, 204, 0, 0.3)' }}>{mounted ? streak : 0} DAYS</span>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: 700, marginTop: '2px', letterSpacing: '0.5px' }}>BEST: {mounted ? maxStreak : 0} DAYS</span>
                    </div>
                  </div>

                  {/* Rank Display Badge */}
                  <div style={{ 
                    background: 'rgba(0, 255, 102, 0.04)', 
                    border: '1px solid rgba(0, 255, 102, 0.15)', 
                    color: '#00ff66', 
                    padding: '8px 16px', 
                    borderRadius: '8px', 
                    fontSize: '0.75rem', 
                    fontWeight: 800, 
                    letterSpacing: '1px', 
                    textAlign: 'center',
                    width: '100%',
                    textTransform: 'uppercase'
                  }}>
                    RANK: {mounted ? coderRank : "ENGINEER"}
                  </div>
                </div>
              </div>

              {/* Difficulty breakdown profile */}
              <div className={styles.widgetCard}>
                <div className={styles.widgetHeader}>
                  <h2 className={styles.widgetTitle}>
                    DIFFICULTY PROFILE
                  </h2>
                </div>
                <div className={styles.breakdownContainer}>
                  {/* Easy */}
                  <div className={styles.breakdownRow}>
                    <div className={styles.breakdownLabels}>
                      <span className={styles.labelEasy}>EASY</span>
                      <span className={styles.breakdownCount}>
                        {mounted ? difficultyStats.Easy.solved : 0} / {mounted ? difficultyStats.Easy.total : 0}
                      </span>
                    </div>
                    <div className={styles.breakdownBarBg}>
                      <div 
                        className={`${styles.breakdownBarFill} ${styles.fillEasy}`} 
                        style={{ width: `${mounted && difficultyStats.Easy.total > 0 ? (difficultyStats.Easy.solved / difficultyStats.Easy.total) * 100 : 0}%` }}
                      />
                    </div>
                  </div>

                  {/* Medium */}
                  <div className={styles.breakdownRow}>
                    <div className={styles.breakdownLabels}>
                      <span className={styles.labelMedium}>MEDIUM</span>
                      <span className={styles.breakdownCount}>
                        {mounted ? difficultyStats.Medium.solved : 0} / {mounted ? difficultyStats.Medium.total : 0}
                      </span>
                    </div>
                    <div className={styles.breakdownBarBg}>
                      <div 
                        className={`${styles.breakdownBarFill} ${styles.fillMedium}`} 
                        style={{ width: `${mounted && difficultyStats.Medium.total > 0 ? (difficultyStats.Medium.solved / difficultyStats.Medium.total) * 100 : 0}%` }}
                      />
                    </div>
                  </div>

                  {/* Hard */}
                  <div className={styles.breakdownRow}>
                    <div className={styles.breakdownLabels}>
                      <span className={styles.labelHard}>HARD</span>
                      <span className={styles.breakdownCount}>
                        {mounted ? difficultyStats.Hard.solved : 0} / {mounted ? difficultyStats.Hard.total : 0}
                      </span>
                    </div>
                    <div className={styles.breakdownBarBg}>
                      <div 
                        className={`${styles.breakdownBarFill} ${styles.fillHard}`} 
                        style={{ width: `${mounted && difficultyStats.Hard.total > 0 ? (difficultyStats.Hard.solved / difficultyStats.Hard.total) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: To-Do checklist & Next Up challenge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* To-Do Checklist */}
              <div className={styles.widgetCard} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className={styles.widgetHeader}>
                  <h2 className={styles.widgetTitle}>
                    <svg className={styles.widgetIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="9" y1="6" x2="20" y2="6"></line>
                      <line x1="9" y1="12" x2="20" y2="12"></line>
                      <line x1="9" y1="18" x2="20" y2="18"></line>
                      <line x1="4" y1="6" x2="4.01" y2="6"></line>
                      <line x1="4" y1="12" x2="4.01" y2="12"></line>
                      <line x1="4" y1="18" x2="4.01" y2="18"></line>
                    </svg>
                    TO-DO LIST QUESTIONS
                  </h2>
                </div>

                {/* Add To-Do Quick Selector */}
                <div className={styles.todoControls}>
                  <select 
                    className={styles.todoSelect}
                    value={selectedProblemToAdd}
                    onChange={(e) => setSelectedProblemToAdd(e.target.value)}
                  >
                    <option value="">-- SEARCH AND CHOOSE A PROBLEM TO ADD --</option>
                    {availableProblemsForTodo.map(p => (
                      <option key={p.id} value={p.id}>
                        [{p.difficulty.toUpperCase()}] {p.title} ({p.topicId.replace('-', ' ')})
                      </option>
                    ))}
                  </select>
                  <button 
                    onClick={handleAddTodo}
                    disabled={!selectedProblemToAdd}
                    className={styles.todoAddBtn}
                  >
                    + ADD
                  </button>
                </div>

                {/* To-Do Items List */}
                <div className={styles.todoList} style={{ flex: 1 }}>
                  {todoList.length > 0 ? (
                    todoList.map(item => {
                      if (!item) return null;
                      return (
                        <div key={item.id} className={styles.todoRow}>
                          <div className={styles.todoItemLeft}>
                            <div className={`${styles.todoCheck} ${item.completed ? styles.todoCheckCompleted : styles.todoCheckPending}`}>
                              {item.completed ? "✓" : ""}
                            </div>
                            <div className={styles.todoText}>
                              <Link 
                                href={`/problems/${item.id}`} 
                                className={`${styles.todoItemTitle} ${item.completed ? styles.todoItemTitleCompleted : ""}`}
                              >
                                {item.title}
                              </Link>
                              <span className={styles.todoItemMeta}>
                                {item.topicId.replace('-', ' ')} • {item.difficulty}
                              </span>
                            </div>
                          </div>

                          <div className={styles.todoActions}>
                            {/* LeetCode link */}
                            <a
                              href={`https://leetcode.com/problems/${item.id === "missing-number-bit" ? "missing-number" : item.id}/`}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#FFA116',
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

                            <Link href={`/problems/${item.id}`} className={styles.todoSolveBtn}>
                              {item.completed ? "REVIEW" : "SOLVE"}
                            </Link>
                            
                            <button 
                              onClick={() => handleRemoveTodo(item.id)}
                              className={styles.todoRemoveBtn}
                              title="Remove from To-Do"
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              </svg>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className={styles.todoEmpty} style={{ margin: 'auto 0' }}>
                      YOUR TO-DO CHECKLIST IS CURRENTLY EMPTY 📝<br/>
                      <span style={{ fontSize: '0.75rem', opacity: 0.6, marginTop: '4px', display: 'inline-block' }}>
                        SEARCH AND ADD PROBLEMS ABOVE OR BOOKMARK THEM FROM WORKSPACE
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Recommended Next Challenge Widget */}
              <div className={styles.widgetCard}>
                <div className={styles.widgetHeader}>
                  <h2 className={styles.widgetTitle}>
                    RECOMMENDED NEXT UP
                  </h2>
                </div>
                {recommendedChallenge ? (
                  <div className={styles.recommendedContainer}>
                    <div className={styles.recommendedTitle}>{recommendedChallenge.title}</div>
                    <div className={styles.recommendedMeta}>
                      <span className={`${styles.recommendedMetaBadge} ${
                        recommendedChallenge.difficulty === 'Easy' ? styles.recEasy :
                        recommendedChallenge.difficulty === 'Medium' ? styles.recMedium : styles.recHard
                      }`}>
                        {recommendedChallenge.difficulty}
                      </span>
                      <span className={styles.recommendedTopic}>
                        {recommendedChallenge.topicId.replace('-', ' ')}
                      </span>
                    </div>
                    
                    <Link href={`/problems/${recommendedChallenge.id}`} className={styles.recommendedSolveBtn}>
                      SOLVE CHALLENGE →
                    </Link>
                  </div>
                ) : (
                  <div className={styles.conqueredMsg}>
                    <span>ALL DB CONQUERED! 🏆</span>
                    <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>You solved every problem available. Outstanding!</span>
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* Lower Panel: Badges Grid (Full Width) */}
          <div className={styles.widgetCard}>
            <div className={styles.widgetHeader}>
              <h2 className={styles.widgetTitle}>
                <svg className={styles.widgetIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                DSA TOPIC ACHIEVEMENTS & COMPLETION BADGES
              </h2>
              <div style={{ fontSize: '0.75rem', color: '#00ff66', fontWeight: 800 }}>MASTER EACH TO UNLOCK GOLD GLOW</div>
            </div>

            <div className={styles.badgesGrid}>
              {topicBadges.map((t) => {
                const radius = 24;
                const circumference = 2 * Math.PI * radius;
                const strokeDashoffset = circumference - (t.percentage / 100) * circumference;
                
                let badgeClass = styles.badgeStateLocked;
                let statusText = "Locked";
                let statusClass = styles.statusLocked;

                if (t.badgeState === 'mastered') {
                  badgeClass = styles.badgeStateMastered;
                  statusText = "Mastered";
                  statusClass = styles.statusMastered;
                } else if (t.badgeState === 'in_progress') {
                  badgeClass = styles.badgeStateInProgress;
                  statusText = `${t.percentage}% Done`;
                  statusClass = styles.statusInProgress;
                }

                return (
                  <div key={t.id} className={`${styles.badgeCard} ${badgeClass}`}>
                    <div className={styles.badgeIconWrapper}>
                      {/* Master Crown */}
                      {t.badgeState === 'mastered' && (
                        <svg className={styles.crownIcon} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14v2H5v-2z"></path>
                        </svg>
                      )}
                      
                      {/* Progress circle ring for in_progress / locked */}
                      {t.badgeState !== 'mastered' && (
                        <svg className={styles.progressRingSvg} width="60" height="60" viewBox="0 0 60 60">
                          <circle
                            className={styles.progressRingCircle}
                            cx="30"
                            cy="30"
                            r={radius}
                          />
                          <circle
                            className={styles.progressRingCircleFill}
                            cx="30"
                            cy="30"
                            r={radius}
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                          />
                        </svg>
                      )}
                      
                      <span className={styles.badgeAbbreviation}>{t.abbreviation}</span>
                    </div>

                    <div className={styles.badgeTitle}>{t.title}</div>
                    <div className={`${styles.badgeStatus} ${statusClass}`}>{statusText}</div>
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