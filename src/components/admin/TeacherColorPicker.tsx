'use client';

import { Check, Palette } from 'lucide-react';
import { TEACHER_COLOR_PALETTE, getTeacherTheme } from '@/lib/teacher-colors';

interface TeacherColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  teacherName?: string;
  label?: string;
  helperText?: string;
}

export default function TeacherColorPicker({
  value,
  onChange,
  teacherName = 'Teacher',
  label = 'Teacher Color',
  helperText,
}: TeacherColorPickerProps) {
  const activeTheme = getTeacherTheme(teacherName, value);
  const isCustomHex =
    /^#[0-9a-fA-F]{6}$/.test(value.trim()) &&
    !TEACHER_COLOR_PALETTE.some(
      (p) => p.dotHex.toLowerCase() === value.trim().toLowerCase()
    );

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-[10px] uppercase font-bold text-brand-text-muted">
          {label}
        </label>
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border"
          style={{
            backgroundColor: activeTheme.bgHex,
            borderColor: activeTheme.borderHex,
            color: activeTheme.textHex,
          }}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: activeTheme.dotHex }}
          />
          <span className="truncate max-w-[140px]">{teacherName}</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 p-2.5 bg-brand-canvas border border-brand-border rounded-xl">
        {TEACHER_COLOR_PALETTE.map((preset) => {
          const isSelected =
            activeTheme.key.toLowerCase() === preset.key.toLowerCase() ||
            activeTheme.dotHex.toLowerCase() === preset.dotHex.toLowerCase();

          return (
            <button
              key={preset.key}
              type="button"
              onClick={() => onChange(preset.key)}
              title={preset.label}
              aria-label={`Select ${preset.label}`}
              aria-pressed={isSelected}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                isSelected
                  ? 'ring-2 ring-offset-2 ring-brand-text-primary scale-110'
                  : 'hover:scale-110 opacity-90 hover:opacity-100'
              }`}
              style={{ backgroundColor: preset.dotHex }}
            >
              {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
            </button>
          );
        })}

        {/* Custom hex color swatch */}
        <label
          title="Pick custom color"
          className={`w-7 h-7 rounded-full flex items-center justify-center border border-dashed border-brand-border bg-brand-surface cursor-pointer transition-transform hover:scale-110 relative overflow-hidden ${
            isCustomHex ? 'ring-2 ring-offset-2 ring-brand-text-primary scale-110' : ''
          }`}
          style={isCustomHex ? { backgroundColor: activeTheme.dotHex, borderStyle: 'solid' } : undefined}
        >
          <input
            type="color"
            value={activeTheme.dotHex}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            aria-label="Pick custom teacher color"
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          {isCustomHex ? (
            <Check className="w-3.5 h-3.5 text-white stroke-[3] pointer-events-none" />
          ) : (
            <Palette className="w-3.5 h-3.5 text-brand-text-muted pointer-events-none" />
          )}
        </label>
      </div>

      {helperText && (
        <p className="text-[10px] text-brand-text-subtle">{helperText}</p>
      )}
    </div>
  );
}

