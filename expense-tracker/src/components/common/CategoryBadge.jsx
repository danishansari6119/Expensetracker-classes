// src/components/common/CategoryBadge.jsx
import React from 'react';

const BADGE_MAP = {
  'Food & Drinks': 'badge-food',
  'Travel': 'badge-travel',
  'Health': 'badge-health',
  'Bills': 'badge-bills',
  'Shopping': 'badge-shopping',
  'Groceries': 'badge-groceries',
};

export default function CategoryBadge({ category }) {
  const cls = BADGE_MAP[category] || 'badge-other';
  return <span className={`badge ${cls}`}>{category}</span>;
}
