# EdBytes Milestone 5 — Four-operation calculator

A beginner calculator built from the supplied EdBytes starter layout.

## Features
- Reads two numeric inputs.
- Implements separate `add`, `subtract`, `multiply`, and `divide` functions.
- Uses a `switch` statement to choose the operation.
- Rejects blank and non-finite inputs with a useful message.
- Prevents division by zero.
- Includes a clear button as a small usability extra.
- Responsive layout for desktop and mobile.

## Run locally
Open `index.html` in a modern browser. No installation or build step is required.

## Five test examples
Use these examples in the browser and record the observed output:

| # | First | Operation | Second | Expected result |
|---|---:|---|---:|---|
| 1 | 12 | Add | 8 | 20 |
| 2 | 12 | Subtract | 8 | 4 |
| 3 | 12 | Multiply | 8 | 96 |
| 4 | 12 | Divide | 4 | 3 |
| 5 | 12 | Divide | 0 | Error message: cannot divide by zero |

Additional invalid-input check: leave either input blank and choose an operation. The app should ask for both numbers.

## What I changed and learned
I completed the starter's calculation TODO, wrote one explicit function per arithmetic operation, converted the input strings to numbers, and added checks for blank input, non-finite values, and division by zero. I learned why blank input must be checked before converting with `Number()` and how a `switch` statement selects the requested calculation.
