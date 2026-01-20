"use client";

import React, { useState } from 'react';
import { Edit3, Save, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Textarea } from '@/app/components/ui/textarea';
import styles from './editableSection.module.css';

interface EditableSectionProps {
  title: string;
  content?: string;
  placeholder: string;
  onSave: (content: string) => void;
}

export function EditableSection({ title, content, placeholder, onSave }: EditableSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(content || '');

  const handleSave = () => {
    onSave(editContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditContent(content || '');
    setIsEditing(false);
  };

  return (
    <Card className={styles.container}>
      <CardHeader className={styles.header}>
        <CardTitle className={styles.title}>{title}</CardTitle>
        {!isEditing ? (
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
            <Edit3 className="w-4 h-4" />
          </Button>
        ) : (
          <div className={styles.buttonGroup}>
            <Button variant="ghost" size="sm" onClick={handleSave}>
              <Save className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleCancel}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent>
        {!isEditing ? (
          <p className={content ? styles.content : styles.emptyContent}>
            {content || placeholder}
          </p>
        ) : (
          <Textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            placeholder={placeholder}
            className={styles.textarea}
          />
        )}
      </CardContent>
    </Card>
  );
}