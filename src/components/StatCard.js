// src/components/StatCard.js
import React from 'react';
import { Card, CardContent } from './ui/Card';

export default function StatCard({ icon, label, value, sub, className = "" }) {
  return (
    <Card className={`overflow-hidden transition-all hover:shadow-md group ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold tracking-tight text-foreground">{value}</h3>
              {sub && <span className="text-xs font-medium text-muted-foreground">{sub}</span>}
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110 group-hover:rotate-3">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
