import {describe, expect, it} from "vitest";
import {toGregorian, toJalaali} from "jalaali-js";
import {resolveInputDateValuePresetTimestamp} from "@/framework/module_ui/module_components/lists/componentInputDate/DateValuePreset";
import {InputDateType, InputDateValuePreset} from "@/framework/module_ui/module_components/lists/componentInputDate/Props";

const localIsoDate = (timestamp: number): string => {
    const date = new Date(timestamp * 1000);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const localIso = (date: Date): string =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

describe("componentInputDate initial value presets", () => {
    const now = new Date(2024, 1, 14, 15, 30);

    it.each([
        [InputDateValuePreset.CURRENT_YEAR_START, "2024-01-01"],
        [InputDateValuePreset.CURRENT_YEAR_END, "2024-12-31"],
        [InputDateValuePreset.CURRENT_SEASON_START, "2024-01-01"],
        [InputDateValuePreset.CURRENT_SEASON_END, "2024-03-31"],
        [InputDateValuePreset.CURRENT_MONTH_START, "2024-02-01"],
        [InputDateValuePreset.CURRENT_MONTH_END, "2024-02-29"],
        [InputDateValuePreset.CURRENT_WEEK_START, "2024-02-11"],
        [InputDateValuePreset.CURRENT_WEEK_END, "2024-02-17"],
        [InputDateValuePreset.TODAY, "2024-02-14"],
    ])("resolves Gregorian %s to %s", (preset, expected) => {
        const timestamp = resolveInputDateValuePresetTimestamp(
            preset as InputDateValuePreset,
            InputDateType.GREGORIAN,
            now,
        );
        expect(localIsoDate(timestamp)).toBe(expected);
        expect(new Date(timestamp * 1000).getHours()).toBe(0);
    });

    it("uses calendar year, three-month season, and Saturday-start weeks for Solar", () => {
        const solarParts = toJalaali(now);
        const solarYearStart = toGregorian(solarParts.jy, 1, 1);
        const seasonStartMonth = Math.floor((solarParts.jm - 1) / 3) * 3 + 1;
        const solarSeasonStart = toGregorian(solarParts.jy, seasonStartMonth, 1);
        const expectedWeekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        expectedWeekStart.setDate(expectedWeekStart.getDate() - ((expectedWeekStart.getDay() + 1) % 7));

        expect(localIsoDate(resolveInputDateValuePresetTimestamp(
            InputDateValuePreset.CURRENT_YEAR_START,
            InputDateType.SOLAR,
            now,
        ))).toBe(localIso(new Date(solarYearStart.gy, solarYearStart.gm - 1, solarYearStart.gd)));
        expect(localIsoDate(resolveInputDateValuePresetTimestamp(
            InputDateValuePreset.CURRENT_SEASON_START,
            InputDateType.SOLAR,
            now,
        ))).toBe(localIso(new Date(solarSeasonStart.gy, solarSeasonStart.gm - 1, solarSeasonStart.gd)));
        expect(localIsoDate(resolveInputDateValuePresetTimestamp(
            InputDateValuePreset.CURRENT_WEEK_START,
            InputDateType.SOLAR,
            now,
        ))).toBe(localIso(expectedWeekStart));
    });
});
