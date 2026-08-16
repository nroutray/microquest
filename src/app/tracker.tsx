import { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { DateTimePickerSheet } from '@/components/datetime-picker';
import { Button, Card, Chip, EmptyState, Screen, ScreenTitle } from '@/components/ui-kit';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { notificationsSupported } from '@/lib/notifications';
import { isOverdue, useTracker, type Task } from '@/state/tracker';

type Preset = { id: string; label: string; resolve: () => number };

const PRESETS: Preset[] = [
  { id: 'm15', label: 'In 15 min', resolve: () => Date.now() + 15 * 60_000 },
  { id: 'h1', label: 'In 1 hour', resolve: () => Date.now() + 60 * 60_000 },
  { id: 'h3', label: 'In 3 hours', resolve: () => Date.now() + 3 * 60 * 60_000 },
  { id: 'tonight', label: 'Tonight 8pm', resolve: () => atClock(20, 0) },
  { id: 'tomorrow', label: 'Tomorrow 9am', resolve: () => atClock(9, 0, 1) },
];

/** Next occurrence of hh:mm, rolled forward if it has already passed today. */
function atClock(hour: number, minute: number, dayOffset = 0): number {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);
  if (date.getTime() <= Date.now()) date.setDate(date.getDate() + 1);
  return date.getTime();
}

function formatDue(dueAt: number): string {
  const due = new Date(dueAt);
  const time = due.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
  if (sameDay(due, today)) return `Today ${time}`;
  if (sameDay(due, tomorrow)) return `Tomorrow ${time}`;
  return `${due.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} ${time}`;
}

export default function TrackerScreen() {
  const { pending, completed, overdueCount, addTask, toggleTask, removeTask, clearCompleted } =
    useTracker();

  const [title, setTitle] = useState('');
  const [presetId, setPresetId] = useState<string | null>('h1');
  const [customDueAt, setCustomDueAt] = useState<number | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const dueAt = useMemo(() => {
    if (presetId === 'custom') return customDueAt;
    const preset = PRESETS.find((p) => p.id === presetId);
    return preset ? preset.resolve() : null;
  }, [presetId, customDueAt]);

  const handleAdd = async () => {
    if (!title.trim() || saving) return;
    setSaving(true);
    try {
      await addTask(title, dueAt);
      setTitle('');
    } finally {
      setSaving(false);
    }
  };

  const confirmRemove = (task: Task) => {
    // Alert has no callback on web, so delete immediately there.
    if (Platform.OS === 'web') {
      removeTask(task.id);
      return;
    }
    Alert.alert('Delete task', `Remove "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => removeTask(task.id) },
    ]);
  };

  return (
    <Screen>
      <ScreenTitle
        title="Tracker"
        subtitle={
          overdueCount > 0
            ? `${overdueCount} task${overdueCount === 1 ? '' : 's'} overdue`
            : 'Tasks with reminders that actually fire'
        }
      />

      <Card>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="What needs doing?"
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          testID="task-input"
          returnKeyType="done"
          onSubmitEditing={handleAdd}
          maxLength={200}
        />

        <Text style={styles.sectionLabel}>Remind me</Text>
        <View style={styles.chipRow}>
          <Chip label="No reminder" active={presetId === null} onPress={() => setPresetId(null)} />
          {PRESETS.map((preset) => (
            <Chip
              key={preset.id}
              label={preset.label}
              active={presetId === preset.id}
              onPress={() => setPresetId(preset.id)}
            />
          ))}
          <Chip
            label={customDueAt ? `📅 ${formatDue(customDueAt)}` : '📅 Pick date & time'}
            active={presetId === 'custom'}
            onPress={() => setPickerOpen(true)}
          />
        </View>

        <DateTimePickerSheet
          visible={pickerOpen}
          initial={customDueAt ?? dueAt}
          onCancel={() => setPickerOpen(false)}
          onConfirm={(picked) => {
            setCustomDueAt(picked);
            setPresetId('custom');
            setPickerOpen(false);
          }}
        />

        {dueAt ? <Text style={styles.dueHint}>Reminder at {formatDue(dueAt)}</Text> : null}
        {!notificationsSupported && dueAt ? (
          <Text style={styles.webHint}>
            Reminders are delivered on Android and iOS builds. On web the task is still tracked and
            marked overdue.
          </Text>
        ) : null}

        <Button
          label="Add task"
          onPress={handleAdd}
          disabled={!title.trim()}
          loading={saving}
          testID="add-task-button"
        />
      </Card>

      <Text style={styles.listHeading}>
        To do {pending.length > 0 ? `(${pending.length})` : ''}
      </Text>
      {pending.length === 0 ? (
        <EmptyState title="Nothing pending" body="Add a task above and it will show up here." />
      ) : (
        pending.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onToggle={() => toggleTask(task.id)}
            onRemove={() => confirmRemove(task)}
          />
        ))
      )}

      {completed.length > 0 ? (
        <>
          <View style={styles.completedHeader}>
            <Text style={styles.listHeading}>Completed ({completed.length})</Text>
            <Pressable accessibilityRole="button" onPress={clearCompleted}>
              <Text style={styles.clearLink}>Clear</Text>
            </Pressable>
          </View>
          {completed.slice(0, 20).map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
              onRemove={() => confirmRemove(task)}
            />
          ))}
        </>
      ) : null}
    </Screen>
  );
}

function TaskRow({
  task,
  onToggle,
  onRemove,
}: {
  task: Task;
  onToggle: () => void;
  onRemove: () => void;
}) {
  const overdue = isOverdue(task);

  return (
    <View style={[styles.taskRow, overdue && styles.taskRowOverdue]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.done }}
        onPress={onToggle}
        style={styles.taskMain}>
        <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
          {task.done ? <Text style={styles.checkmark}>✓</Text> : null}
        </View>
        <View style={styles.taskText}>
          <Text style={[styles.taskTitle, task.done && styles.taskTitleDone]} numberOfLines={2}>
            {task.title}
          </Text>
          {task.dueAt ? (
            <Text style={[styles.taskDue, overdue && styles.taskDueOverdue]}>
              {overdue ? '⚠ Overdue · ' : '⏰ '}
              {formatDue(task.dueAt)}
            </Text>
          ) : (
            <Text style={styles.taskDue}>No reminder</Text>
          )}
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Delete ${task.title}`}
        onPress={onRemove}
        hitSlop={8}
        style={styles.deleteButton}>
        <Text style={styles.deleteText}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    color: Colors.text,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    fontSize: 15,
    fontFamily: Fonts.sans,
  },
  sectionLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: Spacing.one,
    fontFamily: Fonts.sans,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  dueHint: {
    color: Colors.gold,
    fontSize: 13,
    fontWeight: '600',
    fontFamily: Fonts.sans,
  },
  webHint: {
    color: Colors.textMuted,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: Fonts.sans,
  },
  listHeading: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: Spacing.two,
    fontFamily: Fonts.sans,
  },
  completedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearLink: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: Spacing.two,
    fontFamily: Fonts.sans,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  taskRowOverdue: {
    borderColor: Colors.danger,
  },
  taskMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.one,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  checkmark: {
    color: '#08210F',
    fontSize: 13,
    fontWeight: '900',
  },
  taskText: {
    flex: 1,
    gap: 2,
  },
  taskTitle: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '600',
    fontFamily: Fonts.sans,
  },
  taskTitleDone: {
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  taskDue: {
    color: Colors.textMuted,
    fontSize: 12,
    fontFamily: Fonts.sans,
  },
  taskDueOverdue: {
    color: Colors.danger,
    fontWeight: '700',
  },
  deleteButton: {
    padding: Spacing.one,
  },
  deleteText: {
    color: Colors.textMuted,
    fontSize: 16,
    fontWeight: '700',
  },
});
