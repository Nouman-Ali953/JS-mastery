// syntax error:
  /* Occurs when the code violates JavaScript's grammatical rules and syntax.
 The JS engine catches this before execution even begins, meaning the entire script fails to run. */

 // Reference Error:
 /* Occurs when your code tries to access a variable or identifier that has not been declared or is out of scope. */

 // Type Error:
 /* Occurs when an operation is performed on a value of the wrong data type, or when you attempt to modify a value that cannot be changed (like calling a non-function like a function). */

 // Range Error:
 /* Occurs when a numeric value is passed as an argument, but it falls outside the allowed range or acceptable bounds. */
 // const arr = new Array(-1); 
// RangeError: Invalid array length

 // Runtime Errors:
 /* A broad category for any error that occurs while the program is actively running (after it has successfully parsed). Reference errors, type errors, and range errors are all technically sub-types of runtime errors
 */


 //Logical Error?
 /* A logical error is a bug that causes your program to run successfully without crashing or throwing any error messages, but it produces the wrong output or unintended behavior. */



 /*
 try: Wraps code that has the potential to throw an error.

catch: Handles the error if one is thrown inside the try block.

finally: A block that always executes at the end, whether an error occurred or not (commonly used for cleanup tasks like closing database connections or stopping loaders).

throw: Used to manually create and throw a custom error exception.

Custom Errors: Creating specialized error classes by extending JavaScript's built-in Error class to handle specific domain errors (e.g., ValidationError, AuthenticationError).
*/
