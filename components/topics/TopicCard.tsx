import Link from "next/link";
import styles from "./topic.module.css";

interface TopicCardProps {
  id: string;
  title: string;
  progress: number;
  totalProblems: number;
  comingSoon?: boolean;
}

export default function TopicCard({ id, title, progress, totalProblems, comingSoon }: TopicCardProps) {
  const percentage = Math.round((progress / totalProblems) * 100) || 0;

  const cardContent = (
    <div className={`${styles.card} ${comingSoon ? styles.disabledCard : 'hover-scale'} glass-panel animate-fade-in`}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {comingSoon && (
          <span className={styles.comingSoonBadge}>Coming Soon</span>
        )}
      </div>
      
      <div className={styles.progressContainer}>
        <div className={styles.progressText}>
          <span className={styles.progressNumber}>{progress}</span>
          <span className={styles.progressTotal}>/ {totalProblems}</span>
        </div>
        <span className={styles.percentageText}>{percentage}%</span>
      </div>
      
      <div className={styles.progressBarBg}>
        <div 
          className={styles.progressBarFill} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );

  if (comingSoon) {
    return cardContent;
  }

  return (
    <Link href={`/topics/${id}`} style={{ textDecoration: 'none' }}>
      {cardContent}
    </Link>
  );
}