import React, { useEffect, useState } from "react";
import { cn } from "@/utils/cn.js";
import {
	daysInEthMonth,
	ETHIOPIAN_MONTHS,
	ethToIso,
	getTodayEth,
	isoToEth,
} from "@/utils/ethiopianCalendar.js";

const EMPTY = { year: "", month: "", day: "" };

/**
 * Ethiopian date picker. `value` / `onChange` use Gregorian ISO strings
 * (YYYY-MM-DD) so it plugs straight into the API. Emits '' while incomplete.
 */
export function EthiopianDateInput({
	value,
	onChange,
	disabled = false,
	className,
}) {
	const [parts, setParts] = useState(EMPTY);
	const today = getTodayEth();

	useEffect(() => {
		const parsed = isoToEth(value);
		if (parsed) setParts(parsed);
		else if (!value) setParts(EMPTY);
	}, [value]);

	const years = Array.from({ length: 17 }, (_, i) => today.year + 1 - i);
	const maxDay =
		parts.year && parts.month
			? daysInEthMonth(Number(parts.year), Number(parts.month))
			: 30;

	const update = (key, raw) => {
		const next = { ...parts, [key]: Number(raw) };
		if (next.year && next.month) {
			const limit = daysInEthMonth(next.year, next.month);
			if (next.day && next.day > limit) next.day = limit;
		}
		setParts(next);
		onChange?.(
			next.year && next.month && next.day
				? ethToIso(next.year, next.month, next.day)
				: "",
		);
	};

	const selectClass = "input-field cursor-pointer text-xs sm:text-sm py-2 px-2";

	return (
		<div className={cn("flex items-center gap-1.5 w-full", className)}>
			{/* Day: Compact width */}
			<select
				disabled={disabled}
				className={cn(selectClass, "w-16 shrink-0 text-center font-medium")}
				value={parts.day}
				onChange={(e) => update("day", e.target.value)}
				aria-label="Day"
			>
				<option value="" disabled>
					Day
				</option>
				{Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
					<option key={d} value={d}>
						{d}
					</option>
				))}
			</select>

			{/* Month: Takes all remaining width so 'Hidar', 'Meskerem', etc. never get cut off */}
			<select
				disabled={disabled}
				className={cn(
					selectClass,
					"flex-1 min-w-0 font-bold text-text-primary truncate",
				)}
				value={parts.month}
				onChange={(e) => update("month", e.target.value)}
				aria-label="Month"
			>
				<option value="" disabled>
					Month
				</option>
				{ETHIOPIAN_MONTHS.map((m) => (
					<option key={m.number} value={m.number}>
						{m.name}
					</option>
				))}
			</select>

			{/* Year: Fixed compact width */}
			<select
				disabled={disabled}
				className={cn(selectClass, "w-20 shrink-0 text-center font-medium")}
				value={parts.year}
				onChange={(e) => update("year", e.target.value)}
				aria-label="Year"
			>
				<option value="" disabled>
					Year
				</option>
				{years.map((y) => (
					<option key={y} value={y}>
						{y}
					</option>
				))}
			</select>
		</div>
	);
}