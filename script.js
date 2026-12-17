
// ==========================================
// ALGOMASTER - JAVASCRIPT ALGORITHM EXPLORER
// Searching, Sorting and Data Structures
// ==========================================

// ==========================================
// DOM ELEMENTS
// ==========================================

const workspaceTitle = document.getElementById('workspace-title');
const workspaceDescription = document.getElementById('workspace-description');
const algorithmContent = document.getElementById('algorithm-content');

let currentAlgorithm = '';

// ==========================================
// 1. LINEAR SEARCH ALGORITHM
// ==========================================

function linearSearch(array, target) {
    let steps = 0;

    for (let i = 0; i < array.length; i++) {
        steps++;

        if (array[i] === target) {
            return {
                found: true,
                index: i,
                steps
            };
        }
    }

    return {
        found: false,
        index: -1,
        steps
    };
}

// ==========================================
// 2. BINARY SEARCH ALGORITHM
// ==========================================

function binarySearch(array, target) {
    let left = 0;
    let right = array.length - 1;
    let steps = 0;

    while (left <= right) {
        steps++;

        const middle = Math.floor((left + right) / 2);

        if (array[middle] === target) {
            return {
                found: true,
                index: middle,
                steps
            };
        }

        if (array[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return {
        found: false,
        index: -1,
        steps
    };
}

// ==========================================
// 3. BUBBLE SORT ALGORITHM
// ==========================================

function bubbleSort(array) {
    const sortedArray = [...array];

    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < sortedArray.length - 1; i++) {
        let swapped = false;

        for (let j = 0; j < sortedArray.length - 1 - i; j++) {
            comparisons++;

            if (sortedArray[j] > sortedArray[j + 1]) {
                const temporary = sortedArray[j];

                sortedArray[j] = sortedArray[j + 1];
                sortedArray[j + 1] = temporary;

                swaps++;
                swapped = true;
            }
        }

        // Stop early if no swaps occur
        if (!swapped) {
            break;
        }
    }

    return {
        sortedArray,
        comparisons,
        swaps
    };
}

// ==========================================
// 4. SELECTION SORT ALGORITHM
// ==========================================

function selectionSort(array) {
    const sortedArray = [...array];

    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < sortedArray.length - 1; i++) {
        let minimumIndex = i;

        for (let j = i + 1; j < sortedArray.length; j++) {
            comparisons++;

            if (sortedArray[j] < sortedArray[minimumIndex]) {
                minimumIndex = j;
            }
        }

        if (minimumIndex !== i) {
            const temporary = sortedArray[i];

            sortedArray[i] = sortedArray[minimumIndex];
            sortedArray[minimumIndex] = temporary;

            swaps++;
        }
    }

    return {
        sortedArray,
        comparisons,
        swaps
    };
}

// ==========================================
// 5. STACK DATA STRUCTURE
// ==========================================

class Stack {
    constructor() {
        this.items = [];
    }

    // Add an element to the top
    push(element) {
        this.items.push(element);
        return this.items;
    }

    // Remove the top element
    pop() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items.pop();
    }

    // View the top element
    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items[this.items.length - 1];
    }

    // Check whether the stack is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // Return the number of elements
    size() {
        return this.items.length;
    }
}

// Create one Stack instance
const stack = new Stack();

// ==========================================
// 6. SEARCH WORKSPACE
// ==========================================


function showSearchWorkspace(algorithm) {
    currentAlgorithm = algorithm;

    const isLinear = algorithm === 'linear';

    const explanation = getAlgorithmExplanation(algorithm);

    workspaceTitle.textContent = isLinear
        ? 'Linear Search'
        : 'Binary Search';

    workspaceDescription.textContent = isLinear
        ? 'Find an element by checking each item sequentially.'
        : 'Find an element by repeatedly dividing a sorted array.';

    algorithmContent.innerHTML = `
        <div class="search-workspace">

            <h3>Search Configuration</h3>

            <p>Enter numbers separated by commas.</p>

            <label for="array-input">Array Elements</label>

            <input
                type="text"
                id="array-input"
                value="12, 5, 8, 20, 15, 3, 10"
            >

            <label for="target-input">Target Number</label>

            <input
                type="number"
                id="target-input"
                placeholder="Enter number to find"
            >

            <button id="search-button" class="algorithm-btn">
                Run ${isLinear ? 'Linear' : 'Binary'} Search
            </button>

            <div id="search-result" class="search-result">
                <p>Your search result will appear here.</p>
            </div>

            <div class="complexity-info">
                <h4>Algorithm Complexity</h4>
                <p>Time Complexity: ${isLinear ? 'O(n)' : 'O(log n)'}</p>
                <p>Space Complexity: O(1)</p>
            </div>

            <div class="algorithm-explanation">
                <h3>${explanation.title}</h3>

                <p>${explanation.description}</p>

                <h4>How it works:</h4>

                <ol>
                    ${explanation.steps.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>

        </div>
    `;

    document.getElementById('search-button')
        .addEventListener('click', runSearch);
}


// ==========================================
// 7. RUN SEARCH ALGORITHM
// ==========================================

function runSearch() {
    const arrayInput = document.getElementById('array-input').value;
    const targetInput = document.getElementById('target-input').value;

    const resultDisplay = document.getElementById('search-result');

    if (!arrayInput.trim() || targetInput.trim() === '') {
        resultDisplay.innerHTML = `
            <p class="error-message">
                Please enter an array and target number.
            </p>
        `;
        return;
    }

    const array = arrayInput.split(',').map(value => Number(value.trim()));

    if (array.some(number => !Number.isFinite(number))) {
        resultDisplay.innerHTML = `
            <p class="error-message">
                Please enter valid numbers.
            </p>
        `;
        return;
    }

    const target = Number(targetInput);

    // Binary Search requires a sorted array
    const searchArray = currentAlgorithm === 'binary'
        ? [...array].sort((a, b) => a - b)
        : array;

    const result = currentAlgorithm === 'linear'
        ? linearSearch(searchArray, target)
        : binarySearch(searchArray, target);

    resultDisplay.innerHTML = `
        <h3>${result.found ? 'Element Found!' : 'Element Not Found'}</h3>

        <p>
            ${result.found
                ? `Number ${target} was found at index ${result.index}.`
                : `Number ${target} does not exist in the array.`}
        </p>

        <p>Steps performed: ${result.steps}</p>

        <p>Array: [${searchArray.join(', ')}]</p>
    `;
}

// ==========================================
// 8. SORTING WORKSPACE
// ==========================================


function showSortWorkspace(algorithm) {
    currentAlgorithm = algorithm;

    const isBubble = algorithm === 'bubble';
    const explanation = getAlgorithmExplanation(algorithm);

    workspaceTitle.textContent = isBubble
        ? 'Bubble Sort'
        : 'Selection Sort';

    workspaceDescription.textContent = isBubble
        ? 'Sort an array by comparing adjacent elements.'
        : 'Sort an array by repeatedly selecting the smallest element.';

    algorithmContent.innerHTML = `
        <div class="search-workspace">

            <h3>Sorting Configuration</h3>

            <p>Enter numbers separated by commas.</p>

            <label for="sort-array-input">Array Elements</label>

            <input
                type="text"
                id="sort-array-input"
                value="64, 25, 12, 22, 11"
            >

            <button id="sort-button" class="algorithm-btn">
                Run ${isBubble ? 'Bubble' : 'Selection'} Sort
            </button>

            <div id="sort-result" class="search-result">
                <p>Your sorted array will appear here.</p>
            </div>

            <div class="complexity-info">
                <h4>Algorithm Complexity</h4>
                <p>Time Complexity: O(n²)</p>
                <p>Space Complexity: O(n)</p>
            </div>

            <div class="algorithm-explanation">
                <h3>${explanation.title}</h3>

                <p>${explanation.description}</p>

                <h4>How it works:</h4>

                <ol>
                    ${explanation.steps.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>

        </div>
    `;

    document.getElementById('sort-button')
        .addEventListener('click', runSort);
}


// ==========================================
// 9. RUN SORTING ALGORITHM
// ==========================================



function runSort() {
    const input = document.getElementById('sort-array-input').value;
    const resultDisplay = document.getElementById('sort-result');

    // Check for empty input
    if (!input.trim()) {
        resultDisplay.innerHTML = `
            <p class="error-message">Please enter some numbers.</p>
        `;
        return;
    }

    // Convert input into an array of numbers
    const array = input.split(',').map(value => Number(value.trim()));

    // Validate the numbers
    if (
        array.some(number => !Number.isFinite(number)) ||
        array.length > 30
    ) {
        resultDisplay.innerHTML = `
            <p class="error-message">
                Enter valid numbers. Maximum: 30 elements.
            </p>
        `;
        return;
    }

    // Run the selected sorting algorithm
    const result = currentAlgorithm === 'bubble'
        ? bubbleSort(array)
        : selectionSort(array);

    // Calculate the bar heights
    const maxValue = Math.max(...array.map(Math.abs), 1);

    const bars = result.sortedArray.map(number => {
        const height = Math.max(
            5,
            (Math.abs(number) / maxValue) * 180
        );

        return `
            <div class="sort-bar-wrapper">
                <div
                    class="sort-bar"
                    style="height: ${height}px"
                    title="${number}"
                ></div>
                <span>${number}</span>
            </div>
        `;
    }).join('');

    // Get algorithm time complexity
    const complexity = getAlgorithmComplexity(currentAlgorithm);

    // Display all sorting results
    resultDisplay.innerHTML = `
        <h3>Sorting Completed!</h3>

        <p>Original Array: [${array.join(', ')}]</p>

        <p class="sorted-output">
            Sorted Array: [${result.sortedArray.join(', ')}]
        </p>

        <div class="sorting-visualization">
            ${bars}
        </div>

        <div class="sorting-stats">
            <div>
                <strong>${result.comparisons}</strong>
                <span>Comparisons</span>
            </div>

            <div>
                <strong>${result.swaps}</strong>
                <span>Swaps</span>
            </div>
        </div>

        <div class="complexity-info">
            <h3>Time Complexity</h3>
            <p>Best Case: <strong>${complexity.best}</strong></p>
            <p>Average Case: <strong>${complexity.average}</strong></p>
            <p>Worst Case: <strong>${complexity.worst}</strong></p>
        </div>
    `;
}



// ==========================================
// 10. STACK WORKSPACE
// ==========================================


function showStackWorkspace() {
    currentAlgorithm = 'stack';

    // Start with a fresh stack each time workspace opens
    stack.items = [];

    const explanation = getAlgorithmExplanation('stack');

    workspaceTitle.textContent = 'Stack Data Structure';

    workspaceDescription.textContent =
        'Explore how elements are added and removed using LIFO.';

    algorithmContent.innerHTML = `
        <div class="search-workspace">

            <h3>Stack Operations</h3>

            <p>Stack follows LIFO (Last In, First Out).</p>

            <label for="stack-input">Enter an Element</label>

            <input
                type="text"
                id="stack-input"
                placeholder="Enter a value"
            >

            <div class="stack-buttons">

                <button id="push-button" class="algorithm-btn">
                    Push
                </button>

                <button id="pop-button" class="algorithm-btn">
                    Pop
                </button>

                <button id="peek-button" class="algorithm-btn">
                    Peek
                </button>

            </div>

            <div id="stack-result" class="search-result">
                <p>Stack is currently empty.</p>
            </div>

            <div class="algorithm-explanation">
                <h3>${explanation.title}</h3>

                <p>${explanation.description}</p>

                <h4>How it works:</h4>

                <ol>
                    ${explanation.steps.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>

        </div>
    `;

    document.getElementById('push-button')
        .addEventListener('click', pushToStack);

    document.getElementById('pop-button')
        .addEventListener('click', popFromStack);

    document.getElementById('peek-button')
        .addEventListener('click', peekStack);

    updateStackDisplay();
}


// ==========================================
// 11. STACK PUSH OPERATION
// ==========================================

function pushToStack() {
    const input = document.getElementById('stack-input');

    const value = input.value.trim();

    if (!value) {
        alert('Please enter an element.');
        return;
    }

    stack.push(value);

    input.value = '';

    updateStackDisplay(`"${value}" was added to the stack.`);
}

// ==========================================
// 12. STACK POP OPERATION
// ==========================================

function popFromStack() {
    const removed = stack.pop();

    if (removed === null) {
        updateStackDisplay(
            'Cannot remove an element. Stack is empty.'
        );
        return;
    }

    updateStackDisplay(`"${removed}" was removed from the stack.`);
}

// ==========================================
// 13. STACK PEEK OPERATION
// ==========================================

function peekStack() {
    const top = stack.peek();

    if (top === null) {
        updateStackDisplay(
            'Stack is empty. Nothing to display.'
        );
        return;
    }

    updateStackDisplay(`Top element is "${top}".`);
}

// ==========================================
// 14. DISPLAY STACK
// ==========================================

function updateStackDisplay(message = '') {
    const resultDisplay = document.getElementById('stack-result');

    if (!resultDisplay) return;

    const elements = stack.items
        .map((item, index) => `
            <div class="stack-item">
                ${escapeHTML(item)}

                ${index === stack.items.length - 1
                    ? '<span>TOP</span>'
                    : ''}
            </div>
        `)
        .reverse()
        .join('');

    resultDisplay.innerHTML = `
        <h3>Stack Visualization</h3>

        <div class="stack-container">
            ${elements || '<p>Stack is empty.</p>'}
        </div>

        <p>Stack Size: ${stack.size()}</p>

        ${message ? `<p>${message}</p>` : ''}
    `;
}

// Escape user-provided text before displaying it as HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entities[character];
    });
}

// ==========================================
// 15. ALGORITHM CARD EVENT LISTENERS
// ==========================================

document.querySelectorAll('.algorithm-btn').forEach(button => {

    button.addEventListener('click', () => {

        const algorithm = button.dataset.algorithm;

        if (algorithm === 'linear' || algorithm === 'binary') {
            showSearchWorkspace(algorithm);
        }

        if (algorithm === 'bubble' || algorithm === 'selection') {
            showSortWorkspace(algorithm);
        }

        if (algorithm === 'stack') {
            showStackWorkspace();
        }

        if (
            ['linear', 'binary', 'bubble', 'selection', 'stack']
                .includes(algorithm)
        ) {
            document.getElementById('workspace').scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});

function getAlgorithmComplexity(algorithm) {
  const complexities = {
    linear: {
      best: "O(1)",
      average: "O(n)",
      worst: "O(n)",
    },
    binary: {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
    },
    bubble: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    selection: {
      best: "O(n²)",
      average: "O(n²)",
      worst: "O(n²)",
    },
  };

  return complexities[algorithm];
}


function getAlgorithmExplanation(algorithm) {
    const explanations = {
        linear: {
            title: "How Linear Search Works",
            description:
                "Linear Search checks each element from the beginning of the array until the target is found or the array ends.",
            steps: [
                "Start from the first element.",
                "Compare the current element with the target.",
                "If they match, return the element's index.",
                "Otherwise, move to the next element.",
                "Stop when the target is found or all elements are checked."
            ]
        },

        binary: {
            title: "How Binary Search Works",
            description:
                "Binary Search works on a sorted array by repeatedly dividing the search area into two halves.",
            steps: [
                "Find the middle element.",
                "Compare it with the target.",
                "If they match, return the index.",
                "If the target is smaller, search the left half.",
                "If the target is larger, search the right half.",
                "Repeat until the target is found or no elements remain."
            ]
        },

        bubble: {
            title: "How Bubble Sort Works",
            description:
                "Bubble Sort repeatedly compares adjacent elements and swaps them when they are in the wrong order.",
            steps: [
                "Start from the first element.",
                "Compare two adjacent elements.",
                "Swap them if the first is greater than the second.",
                "Continue through the array.",
                "Repeat until no more swaps are needed."
            ]
        },

        selection: {
            title: "How Selection Sort Works",
            description:
                "Selection Sort repeatedly finds the smallest element in the unsorted portion and places it in the correct position.",
            steps: [
                "Start from the first position.",
                "Find the smallest element in the remaining array.",
                "Swap it with the current position.",
                "Move to the next position.",
                "Repeat until the array is sorted."
            ]
        },

        stack: {
            title: "How Stack Works",
            description:
                "A Stack is a data structure that follows the Last In, First Out (LIFO) principle.",
            steps: [
                "Push adds a new element to the top.",
                "Peek displays the top element without removing it.",
                "Pop removes the top element.",
                "The last element added is the first one removed."
            ]
        }
    };

    return explanations[algorithm];
}
