
# Weekday Sum Solution

## Description

This project provides a JavaScript function `solution(D)` that takes an object with dates as keys and numbers as values. It calculates the sum of values for each weekday (Mon-Sun). If a weekday is missing, it fills the value by averaging the previous and next weekday values.

## Usage

1. **Install dependencies (for running tests):**
   ```bash
   npm install
   ```

2. **To run tests:**
   ```bash
   npm test
   ```

3. **To test with your own input:**
   - You can import the function from `solution.js` and call it with your data.

## Files

- `solution.js` – Main function code.
- `solution.test.js` – Test cases (uses Jest framework).

## Requirements

- Node.js must be installed.
- [Jest](https://jestjs.io/) is used for testing.

## Example

```javascript
const solution = require('./solution');
const input = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
};
console.log(solution(input));
```

