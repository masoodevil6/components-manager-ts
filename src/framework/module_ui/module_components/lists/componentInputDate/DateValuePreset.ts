import {toGregorian, toJalaali} from "jalaali-js";
import {InputDateType, InputDateValuePreset} from "./Props";

/**
 * Resolves a calendar-relative initial date to the component's public value
 * format: a local-midnight Unix timestamp in seconds.
 */
export function resolveInputDateValuePresetTimestamp(
    preset: InputDateValuePreset,
    type: InputDateType,
    now: Date = new Date(),
): number {
    const today = localDate(now.getFullYear(), now.getMonth(), now.getDate());
    const current = getCalendarParts(today, type);

    let result: Date;
    switch (preset) {
        case InputDateValuePreset.CURRENT_YEAR_START:
            result = createCalendarDate(type, current.year, 1, 1);
            break;
        case InputDateValuePreset.CURRENT_YEAR_END:
            result = addCalendarDays(createCalendarDate(type, current.year + 1, 1, 1), -1);
            break;
        case InputDateValuePreset.CURRENT_SEASON_START: {
            const firstMonth = Math.floor((current.month - 1) / 3) * 3 + 1;
            result = createCalendarDate(type, current.year, firstMonth, 1);
            break;
        }
        case InputDateValuePreset.CURRENT_SEASON_END: {
            const lastMonth = Math.floor((current.month - 1) / 3) * 3 + 3;
            result = endOfCalendarMonth(type, current.year, lastMonth);
            break;
        }
        case InputDateValuePreset.CURRENT_MONTH_START:
            result = createCalendarDate(type, current.year, current.month, 1);
            break;
        case InputDateValuePreset.CURRENT_MONTH_END:
            result = endOfCalendarMonth(type, current.year, current.month);
            break;
        case InputDateValuePreset.CURRENT_WEEK_START: {
            const firstWeekdayOffset = type === InputDateType.SOLAR
                ? (today.getDay() + 1) % 7 // Solar calendar weeks start on Saturday.
                : today.getDay(); // Gregorian calendar weeks start on Sunday.
            result = addCalendarDays(today, -firstWeekdayOffset);
            break;
        }
        case InputDateValuePreset.CURRENT_WEEK_END: {
            const firstWeekdayOffset = type === InputDateType.SOLAR
                ? (today.getDay() + 1) % 7
                : today.getDay();
            result = addCalendarDays(today, 6 - firstWeekdayOffset);
            break;
        }
        case InputDateValuePreset.TODAY:
        default:
            result = today;
            break;
    }

    return Math.floor(result.getTime() / 1000);
}

function getCalendarParts(date: Date, type: InputDateType): {year: number; month: number} {
    if (type === InputDateType.SOLAR) {
        const parts = toJalaali(date);
        return {year: parts.jy, month: parts.jm};
    }
    return {year: date.getFullYear(), month: date.getMonth() + 1};
}

function createCalendarDate(type: InputDateType, year: number, month: number, day: number): Date {
    if (type === InputDateType.SOLAR) {
        const gregorian = toGregorian(year, month, day);
        return localDate(gregorian.gy, gregorian.gm - 1, gregorian.gd);
    }
    return localDate(year, month - 1, day);
}

function endOfCalendarMonth(type: InputDateType, year: number, month: number): Date {
    return addCalendarDays(
        month === 12
            ? createCalendarDate(type, year + 1, 1, 1)
            : createCalendarDate(type, year, month + 1, 1),
        -1,
    );
}

function localDate(year: number, monthIndex: number, day: number): Date {
    return new Date(year, monthIndex, day, 0, 0, 0, 0);
}

function addCalendarDays(date: Date, days: number): Date {
    const result = new Date(date.getTime());
    result.setDate(result.getDate() + days);
    result.setHours(0, 0, 0, 0);
    return result;
}
