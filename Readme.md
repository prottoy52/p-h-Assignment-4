## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

### 2. How do you create and insert a new element into the DOM?

### 3. What is Event Bubbling? And how does it work?

### 4. What is Event Delegation in JavaScript? Why is it useful?

### 5. What is the difference between preventDefault() and stopPropagation() methods?



<!-- Answer to the q no- 1 -->
getElementById selects one element by its unique id. getElementsByClassName Selects multiple elements with the same class. querySelector selects first matching element using CSS selector querySelectorAll selects all matching elements.

<!-- Answer to the q no- 2 -->
by using document.createElement() for create a new element. Then use the method appendChild() into the DOM.

<!-- Answer to the q no- 3 -->
Event bubbling is when an event starts from the target element and then moves upward to its parent elements in the DOM tree. It works by triggering handlers from the inner element to outer elements unless event.stopPropagation() is used.

<!-- Answer to the q no- 4-->
Event delegation is a technique where you add one event listener to a parent element instead of multiple listeners to child elements. It is useful because it improves performance, reduces memory usage, and works for dynamically added elements.

<!-- Answer to the q no- 5 -->
preventDefault() stops the default browser action of an event, while stopPropagation() stops the event from bubbling up to parent elements.









