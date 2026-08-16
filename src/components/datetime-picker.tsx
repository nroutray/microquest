import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 5;
const WHEEL_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;
const DAYS_AHEAD = 14;
const MINUTE_STEP = 5;

type Option = { label: string; value: number };

/** One snapping column of an iOS-style picker. */
function Wheel({
  options,
  value,
  onChange,
  width,
  testID,
}: {
  options: Option[];
  value: number;
  onChange: (value: number) => void;
  width: number;
  testID?: string;
}) {
  const ref = useRef<ScrollView>(null);
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );

  // Keep the wheel aligned when the value changes from outside.
  useEffect(() => {
    ref.current?.scrollTo({ y: index * ITEM_HEIGHT, animated: false });
  }, [index]);

  const commit = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offset = event.nativeEvent.contentOffset.y;
      const next = Math.round(offset / ITEM_HEIGHT);
      const clamped = Math.min(options.length - 1, Math.max(0, next));
      const option = options[clamped];
      if (option && option.value !== value) onChange(option.value);
    },
    [options, value, onChange]
  );

  return (
    <View style={{ width, height: WHEEL_HEIGHT }}>
      <ScrollView
        ref={ref}
        testID={testID}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onMomentumScrollEnd={commit}
        onScrollEndDrag={commit}
        contentContainerStyle={{ paddingVertical: (WHEEL_HEIGHT - ITEM_HEIGHT) / 2 }}>
        {options.map((option, i) => {
          const selected = option.value === value;
          return (
            <Pressable
              key={option.value}
              testID={testID ? `${testID}-${option.value}` : undefined}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => {
                onChange(option.value);
                ref.current?.scrollTo({ y: i * ITEM_HEIGHT, animated: true });
              }}
              style={styles.item}>
              <Text
                style={[styles.itemText, selected ? styles.itemTextSelected : null]}
                numberOfLines={1}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View pointerEvents="none" style={styles.selectionBand} />
    </View>
  );
}

function dayOptions(): Option[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Array.from({ length: DAYS_AHEAD }, (_, offset) => {
    const date = new Date(today);
    date.setDate(date.getDate() + offset);
    const label =
      offset === 0
        ? 'Today'
        : offset === 1
          ? 'Tomorrow'
          : date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    return { label, value: offset };
  });
}

const HOURS: Option[] = Array.from({ length: 12 }, (_, i) => ({
  label: `${i === 0 ? 12 : i}`,
  value: i,
}));

const MINUTES: Option[] = Array.from({ length: 60 / MINUTE_STEP }, (_, i) => ({
  label: `${i * MINUTE_STEP}`.padStart(2, '0'),
  value: i * MINUTE_STEP,
}));

const MERIDIEM: Option[] = [
  { label: 'AM', value: 0 },
  { label: 'PM', value: 1 },
];

export function buildDueDate(dayOffset: number, hour12: number, minute: number, pm: number): number {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  const hour = (hour12 % 12) + pm * 12;
  date.setHours(hour, minute, 0, 0);
  return date.getTime();
}

/** Rounds up to the next 5-minute slot so the default is always in the future. */
function defaultSelection(from: number | null) {
  const base = from ? new Date(from) : new Date(Date.now() + 60 * 60_000);
  if (!from) base.setMinutes(Math.ceil(base.getMinutes() / MINUTE_STEP) * MINUTE_STEP, 0, 0);

  const midnight = new Date();
  midnight.setHours(0, 0, 0, 0);
  const dayStart = new Date(base);
  dayStart.setHours(0, 0, 0, 0);

  const hours = base.getHours();
  return {
    day: Math.max(0, Math.round((dayStart.getTime() - midnight.getTime()) / 86_400_000)),
    hour: hours % 12,
    minute: Math.min(55, Math.floor(base.getMinutes() / MINUTE_STEP) * MINUTE_STEP),
    pm: hours >= 12 ? 1 : 0,
  };
}

export function DateTimePickerSheet({
  visible,
  initial,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  initial: number | null;
  onCancel: () => void;
  onConfirm: (dueAt: number) => void;
}) {
  const [selection, setSelection] = useState(() => defaultSelection(initial));

  // Reset to a sensible value each time the sheet opens.
  useEffect(() => {
    if (visible) setSelection(defaultSelection(initial));
  }, [visible, initial]);

  const days = useMemo(dayOptions, []);
  const dueAt = buildDueDate(selection.day, selection.hour, selection.minute, selection.pm);
  const inPast = dueAt <= Date.now();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
      statusBarTranslucent>
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropFill} onPress={onCancel} accessibilityLabel="Close picker" />

        <View style={styles.sheet}>
          <View style={styles.sheetHeader}>
            <Pressable onPress={onCancel} accessibilityRole="button" testID="picker-cancel">
              <Text style={styles.headerAction}>Cancel</Text>
            </Pressable>
            <Text style={styles.headerTitle}>Remind me at</Text>
            <Pressable
              onPress={() => onConfirm(dueAt)}
              disabled={inPast}
              accessibilityRole="button"
              testID="picker-confirm">
              <Text style={[styles.headerAction, styles.headerConfirm, inPast && styles.disabled]}>
                Set
              </Text>
            </Pressable>
          </View>

          <View style={styles.wheels}>
            <Wheel
              options={days}
              value={selection.day}
              onChange={(day) => setSelection((s) => ({ ...s, day }))}
              width={150}
              testID="wheel-day"
            />
            <Wheel
              options={HOURS}
              value={selection.hour}
              onChange={(hour) => setSelection((s) => ({ ...s, hour }))}
              width={58}
              testID="wheel-hour"
            />
            <Text style={styles.colon}>:</Text>
            <Wheel
              options={MINUTES}
              value={selection.minute}
              onChange={(minute) => setSelection((s) => ({ ...s, minute }))}
              width={58}
              testID="wheel-minute"
            />
            <Wheel
              options={MERIDIEM}
              value={selection.pm}
              onChange={(pm) => setSelection((s) => ({ ...s, pm }))}
              width={62}
              testID="wheel-meridiem"
            />
          </View>

          <Text style={[styles.preview, inPast && styles.previewError]} testID="picker-preview">
            {inPast
              ? 'That time has already passed. Pick a later one.'
              : new Date(dueAt).toLocaleString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  backdropFill: {
    flex: 1,
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    borderTopWidth: 1,
    borderColor: Colors.border,
    paddingBottom: Spacing.five,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '700',
    fontFamily: Fonts.sans,
  },
  headerAction: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
    fontFamily: Fonts.sans,
  },
  headerConfirm: {
    color: Colors.gold,
    fontWeight: '800',
  },
  disabled: {
    opacity: 0.35,
  },
  wheels: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
  },
  item: {
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.one,
  },
  itemText: {
    color: Colors.textMuted,
    fontSize: 17,
    fontFamily: Fonts.sans,
  },
  itemTextSelected: {
    color: Colors.text,
    fontSize: 19,
    fontWeight: '800',
  },
  selectionBand: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: (WHEEL_HEIGHT - ITEM_HEIGHT) / 2,
    height: ITEM_HEIGHT,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    backgroundColor: 'rgba(245,197,66,0.07)',
  },
  colon: {
    color: Colors.text,
    fontSize: 19,
    fontWeight: '800',
    marginHorizontal: 2,
    fontFamily: Fonts.sans,
  },
  preview: {
    color: Colors.gold,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    fontFamily: Fonts.sans,
  },
  previewError: {
    color: Colors.danger,
  },
});
