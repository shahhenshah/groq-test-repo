// odd even classifier

function classifyNumber(n) {
	if (typeof n !== "number" || !Number.isFinite(n)) return "invalid";
	if (!Number.isInteger(n)) return "non-integer";
	return n % 2 === 0 ? "even" : "odd";
}

module.exports = classifyNumber;

// CLI: node test.js 3
if (require.main === module) {
	const arg = process.argv[2];
	const num = arg === undefined ? NaN : Number(arg);
	console.log(classifyNumber(num));
}
