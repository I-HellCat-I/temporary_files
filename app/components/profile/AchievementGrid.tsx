"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import styles from './achievementGrid.module.css';

interface Achievement {
  id: number;
  icon: string;
  name: string;
  unlocked: boolean;
}

interface AchievementGridProps {
  achievements: Achievement[];
}

export function AchievementGrid({ achievements }: AchievementGridProps) {
  return (
    <Card className={styles.container}>
      <CardHeader>
        <CardTitle className="text-lg">Достижения</CardTitle>
      </CardHeader>
      <CardContent>
        <div className={styles.achievementGrid}>
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`${styles.achievementBadge} ${
                achievement.unlocked
                  ? styles.achievementUnlocked
                  : styles.achievementLocked
              }`}
              title={achievement.name}
            >
              {achievement.icon}
            </div>
          ))}
        </div>
        <p className={styles.description}>
          Пока нет достижений. Для получения достижений участвуйте в активностях.
        </p>
      </CardContent>
    </Card>
  );
}