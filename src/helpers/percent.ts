/**
 * Calculates the percentage of `amount` relative to `total`.
 *
 * @param {number} amount - The part of the total.
 * @param {number} total - The total value.
 * @returns {number} The percentage value (0–100).
 */
export const countPercent = (amount: number, total: number) => total === 0 ? 0 : (amount / total * 100);

/**
 * Returns the formatted percentage value with two decimal places.
 *
 * @param {number} amount - The part of the total.
 * @param {number} total - The total value.
 * @returns {string} The formatted percentage value (e.g., "25.00").
 */
export const getFormattedPercent = (amount: number, total: number) => {
	const percent = countPercent(amount, total);

	return percent === 0 ? '0.00' : percent.toFixed(2);
};
