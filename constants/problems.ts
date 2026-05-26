import { Problem } from "@/types";

export const PROBLEMS: Problem[] = [
  // ==================== 1. ARRAYS ====================
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an array of integers `nums` and an integer `target`, return *indices of the two numbers such that they add up to `target`*.\n\nYou may assume that each input would have **exactly one solution**, and you may not use the *same* element twice.\n\nYou can return the answer in any order.",
    examples: [
      { id: 1, input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      { id: 2, input: "nums = [3,2,4], target = 6", output: "[1,2]" }
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists."
    ],
    defaultTemplates: {
      javascript: "function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const complement = target - nums[i];\n        if (map.has(complement)) return [map.get(complement), i];\n        map.set(nums[i], i);\n    }\n}",
      python: "class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        pass"
    },
    functionName: "twoSum",
    hints: [
      "A naive approach would check every pair of elements. Can we do better than O(N²) time complexity using extra space?",
      "If we store each element we visit along with its index in a hash map, we can check in O(1) time if the complement (target - current_value) has already been seen.",
      "Be careful to not use the exact same element twice (e.g. if target is 6 and the array contains a 3 at index 0, we can't pair it with itself)."
    ],
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1], inputString: "nums = [2,7,11,15], target = 9" },
      { input: [[3, 2, 4], 6], expected: [1, 2], inputString: "nums = [3,2,4], target = 6" },
      { input: [[3, 3], 6], expected: [0, 1], inputString: "nums = [3,3], target = 6" },
      { input: [[-1, -2, -3, -4, -5], -8], expected: [2, 4], inputString: "nums = [-1,-2,-3,-4,-5], target = -8", isHidden: true },
      { input: [[0, 4, 3, 0], 0], expected: [0, 3], inputString: "nums = [0,4,3,0], target = 0", isHidden: true }
    ]
  },
  {
    id: "best-time-to-buy-and-sell-stock",
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`-th day.\n\nYou want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.\n\nReturn *the maximum profit you can achieve from this transaction*. If you cannot achieve any profit, return `0`.",
    examples: [
      { id: 1, input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5. Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell." }
    ],
    constraints: [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    defaultTemplates: {
      javascript: "function maxProfit(prices) {\n    let min = prices[0], max = 0;\n    for(let i=1; i<prices.length; i++) {\n        min = Math.min(min, prices[i]);\n        max = Math.max(max, prices[i] - min);\n    }\n    return max;\n}",
      python: "class Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        pass"
    },
    functionName: "maxProfit",
    hints: [
      "We want to find the maximum positive difference between two elements where the smaller element comes before the larger element.",
      "Keep track of the minimum stock price seen so far as you iterate through the list.",
      "At each step, calculate the potential profit if we sold on that day, and update the maximum profit if this profit is larger than our previous maximum."
    ],
    testCases: [
      { input: [[7, 1, 5, 3, 6, 4]], expected: 5, inputString: "prices = [7,1,5,3,6,4]" },
      { input: [[7, 6, 4, 3, 1]], expected: 0, inputString: "prices = [7,6,4,3,1]" }
    ]
  },
  {
    id: "contains-duplicate",
    title: "Contains Duplicate",
    difficulty: "Easy",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an integer array `nums`, return `true` if any value appears **at least twice** in the array, and return `false` if every element is distinct.",
    examples: [
      { id: 1, input: "nums = [1,2,3,1]", output: "true" },
      { id: 2, input: "nums = [1,2,3,4]", output: "false" }
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9"
    ],
    defaultTemplates: {
      javascript: "function containsDuplicate(nums) {\n    return new Set(nums).size !== nums.length;\n}",
      python: "class Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        pass"
    },
    functionName: "containsDuplicate",
    hints: [
      "A brute force check takes O(N²) time. Sorting the array first takes O(N log N) and makes duplicates adjacent.",
      "Can we trade space for time? A hash set can store visited elements and provide O(1) average lookup time.",
      "As we iterate, if the current element is already in the set, we found a duplicate. Otherwise, add it to the set."
    ],
    testCases: [
      { input: [[1, 2, 3, 1]], expected: true, inputString: "nums = [1,2,3,1]" },
      { input: [[1, 2, 3, 4]], expected: false, inputString: "nums = [1,2,3,4]" }
    ]
  },
  {
    id: "product-of-array-except-self",
    title: "Product of Array Except Self",
    difficulty: "Medium",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`.\n\nThe product of any prefix or suffix of `nums` is guaranteed to fit in a **32-bit** integer.\n\nYou must write an algorithm that runs in `O(n)` time and without using the division operation.",
    examples: [
      { id: 1, input: "nums = [1,2,3,4]", output: "[24,12,8,6]" }
    ],
    constraints: [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30"
    ],
    defaultTemplates: {
      javascript: "function productExceptSelf(nums) {\n    const res = Array(nums.length).fill(1);\n    let left = 1, right = 1;\n    for(let i=0; i<nums.length; i++) {\n        res[i] *= left;\n        left *= nums[i];\n    }\n    for(let i=nums.length-1; i>=0; i--) {\n        res[i] *= right;\n        right *= nums[i];\n    }\n    return res;\n}"
    },
    functionName: "productExceptSelf",
    hints: [
      "How can we compute the product without using division? Think about prefix and suffix products.",
      "Can you precompute the product of all elements to the left of each index, and then do the same from the right?",
      "By using the output array to store prefix products first, and then accumulating suffix products on a reverse pass, you can achieve O(1) auxiliary space."
    ],
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [24, 12, 8, 6], inputString: "nums = [1,2,3,4]" },
      { input: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0], inputString: "nums = [-1,1,0,-3,3]" }
    ]
  },
  {
    id: "maximum-subarray",
    title: "Maximum Subarray",
    difficulty: "Medium",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an integer array `nums`, find the subarray with the largest sum and return *its sum*.",
    examples: [
      { id: 1, input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "[4,-1,2,1] has the largest sum = 6." }
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    defaultTemplates: {
      javascript: "function maxSubArray(nums) {\n    let max = nums[0], sum = nums[0];\n    for(let i=1; i<nums.length; i++) {\n        sum = Math.max(nums[i], sum + nums[i]);\n        max = Math.max(max, sum);\n    }\n    return max;\n}"
    },
    functionName: "maxSubArray",
    hints: [
      "If the sum of a prefix subarray is negative, it will only decrease the sum of any larger subarray that includes it.",
      "Iterate through the array and maintain a running sum. If the sum drops below zero, reset it to the current element (Kadane's Algorithm).",
      "Keep track of the maximum sum seen so far throughout the single-pass traversal."
    ],
    testCases: [
      { input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, inputString: "nums = [-2,1,-3,4,-1,2,1,-5,4]" },
      { input: [[5, 4, -1, 7, 8]], expected: 23, inputString: "nums = [5,4,-1,7,8]" }
    ]
  },
  {
    id: "maximum-product-subarray",
    title: "Maximum Product Subarray",
    difficulty: "Medium",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an integer array `nums`, find a subarray that has the largest product, and return the product.",
    examples: [
      { id: 1, input: "nums = [2,3,-2,4]", output: "6", explanation: "[2,3] has the largest product = 6." }
    ],
    constraints: [
      "1 <= nums.length <= 2 * 10^4",
      "-10 <= nums[i] <= 10"
    ],
    defaultTemplates: {
      javascript: "function maxProduct(nums) {\n    let res = nums[0], min = nums[0], max = nums[0];\n    for(let i=1; i<nums.length; i++) {\n        const temp = Math.max(nums[i], max * nums[i], min * nums[i]);\n        min = Math.min(nums[i], max * nums[i], min * nums[i]);\n        max = temp;\n        res = Math.max(res, max);\n    }\n    return res;\n}"
    },
    functionName: "maxProduct",
    hints: [
      "Unlike sum, multiplying two negative numbers can produce a positive maximum product. So a small negative product can suddenly become a large positive product.",
      "At each step, keep track of both the maximum product and the minimum product ending at the current index.",
      "When the current element is negative, the maximum and minimum values swap when multiplied. Compare the current element, current * max, and current * min to update your state."
    ],
    testCases: [
      { input: [[2, 3, -2, 4]], expected: 6, inputString: "nums = [2,3,-2,4]" },
      { input: [[-2, 0, -1]], expected: 0, inputString: "nums = [-2,0,-1]" }
    ]
  },
  {
    id: "rotate-array",
    title: "Rotate Array",
    difficulty: "Medium",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an integer array `nums`, rotate the array to the right by `k` steps, where `k` is non-negative.",
    examples: [
      { id: 1, input: "nums = [1,2,3,4,5,6,7], k = 3", output: "[5,6,7,1,2,3,4]" }
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-2^31 <= nums[i] <= 2^31 - 1",
      "0 <= k <= 10^5"
    ],
    defaultTemplates: {
      javascript: "function rotate(nums, k) {\n    k %= nums.length;\n    const reverse = (l, r) => {\n        while (l < r) {\n            [nums[l], nums[r]] = [nums[r], nums[l]];\n            l++; r--;\n        }\n    }\n    reverse(0, nums.length - 1);\n    reverse(0, k - 1);\n    reverse(k, nums.length - 1);\n    return nums;\n}"
    },
    functionName: "rotate",
    hints: [
      "If k is larger than the array length, rotating by k is equivalent to rotating by k % length.",
      "Consider reversing parts of the array. What happens if you reverse the entire array first?",
      "Reverse the first k elements, then reverse the remaining elements. This achieves in-place rotation with O(1) auxiliary space."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7], 3], expected: [5, 6, 7, 1, 2, 3, 4], inputString: "nums = [1..7], k = 3" }
    ]
  },
  {
    id: "merge-sorted-array",
    title: "Merge Sorted Array",
    difficulty: "Easy",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Merge `nums2` into `nums1` as one sorted array. `nums1` has a size of `m + n`.",
    examples: [
      { id: 1, input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3", output: "[1,2,2,3,5,6]" }
    ],
    constraints: [
      "nums1.length == m + n",
      "nums2.length == n"
    ],
    defaultTemplates: {
      javascript: "function merge(nums1, m, nums2, n) {\n    let i = m - 1, j = n - 1, k = m + n - 1;\n    while (j >= 0) {\n        if (i >= 0 && nums1[i] > nums2[j]) {\n            nums1[k--] = nums1[i--];\n        } else {\n            nums1[k--] = nums2[j--];\n        }\n    }\n    return nums1;\n}"
    },
    functionName: "merge",
    hints: [
      "Since nums1 has extra space at the end, starting the merge from the beginning would require shifting elements.",
      "What if you merge starting from the back of both arrays where the space is empty?",
      "Compare the largest elements from the end of both arrays and place the larger one at the very end of nums1."
    ],
    testCases: [
      { input: [[1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3], expected: [1, 2, 2, 3, 5, 6], inputString: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6]" }
    ]
  },
  {
    id: "move-zeroes",
    title: "Move Zeroes",
    difficulty: "Easy",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an integer array `nums`, move all `0`'s to the end of it while maintaining the relative order of the non-zero elements.",
    examples: [
      { id: 1, input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]" }
    ],
    constraints: [
      "1 <= nums.length <= 10^4"
    ],
    defaultTemplates: {
      javascript: "function moveZeroes(nums) {\n    let pos = 0;\n    for(let i=0; i<nums.length; i++) {\n        if(nums[i] !== 0) {\n            [nums[pos], nums[i]] = [nums[i], nums[pos]];\n            pos++;\n        }\n    }\n    return nums;\n}"
    },
    functionName: "moveZeroes",
    hints: [
      "Think about using a two-pointer approach to keep track of non-zero elements.",
      "One pointer can iterate through the array, while the other pointer keeps track of where the next non-zero element should go.",
      "Swap the elements at the two pointers whenever a non-zero element is found, which naturally pushes zeroes to the end."
    ],
    testCases: [
      { input: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], inputString: "nums = [0,1,0,3,12]" }
    ]
  },
  {
    id: "majority-element",
    title: "Majority Element",
    difficulty: "Easy",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an array `nums` of size `n`, return the majority element. The majority element is the element that appears more than `⌊n / 2⌋` times.",
    examples: [
      { id: 1, input: "nums = [3,2,3]", output: "3" }
    ],
    constraints: [
      "n == nums.length"
    ],
    defaultTemplates: {
      javascript: "function majorityElement(nums) {\n    let candidate, count = 0;\n    for (const num of nums) {\n        if (count === 0) candidate = num;\n        count += (num === candidate) ? 1 : -1;\n    }\n    return candidate;\n}"
    },
    functionName: "majorityElement",
    hints: [
      "The majority element always appears more than n/2 times. Sorting the array would place it at the middle index.",
      "Can we solve this in linear time O(N) and O(1) space? Look up the Boyer-Moore Voting Algorithm.",
      "Maintain a candidate and a count. Increment if current matches candidate, otherwise decrement. If count reaches 0, update candidate."
    ],
    testCases: [
      { input: [[3, 2, 3]], expected: 3, inputString: "nums = [3,2,3]" }
    ]
  },
  {
    id: "missing-number",
    title: "Missing Number",
    difficulty: "Easy",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.",
    examples: [
      { id: 1, input: "nums = [3,0,1]", output: "2" }
    ],
    constraints: [
      "n == nums.length"
    ],
    defaultTemplates: {
      javascript: "function missingNumber(nums) {\n    let sum = nums.length * (nums.length + 1) / 2;\n    return sum - nums.reduce((a, b) => a + b, 0);\n}"
    },
    functionName: "missingNumber",
    hints: [
      "The array contains n distinct numbers from 0 to n. What is the sum of the first n natural numbers?",
      "Compute the expected sum of 0 to n using the formula: n*(n+1)/2.",
      "The difference between the expected sum and the actual sum of elements in the array is the missing number."
    ],
    testCases: [
      { input: [[3, 0, 1]], expected: 2, inputString: "nums = [3,0,1]" }
    ]
  },
  {
    id: "find-the-duplicate-number",
    title: "Find the Duplicate Number",
    difficulty: "Medium",
    topicId: "arrays",
    tags: ["Arrays"],
    description: "Given an array of integers `nums` containing `n + 1` integers where each integer is in the range `[1, n]` inclusive, return the duplicate number.",
    examples: [
      { id: 1, input: "nums = [1,3,4,2,2]", output: "2" }
    ],
    constraints: [
      "1 <= n <= 10^5"
    ],
    defaultTemplates: {
      javascript: "function findDuplicate(nums) {\n    let slow = nums[0], fast = nums[0];\n    do {\n        slow = nums[slow];\n        fast = nums[nums[fast]];\n    } while (slow !== fast);\n    slow = nums[0];\n    while (slow !== fast) {\n        slow = nums[slow];\n        fast = nums[fast];\n    }\n    return slow;\n}"
    },
    functionName: "findDuplicate",
    hints: [
      "You must solve this without modifying the array and using O(1) extra space. Think of the array as a linked list where indices are node addresses.",
      "Since there is a duplicate, the 'linked list' must contain a cycle. How do you find the entrance of a cycle?",
      "Use Floyd's Tortoise and Hare algorithm. Find the meeting point, then reset one pointer to the start to find the duplicate."
    ],
    testCases: [
      { input: [[1, 3, 4, 2, 2]], expected: 2, inputString: "nums = [1,3,4,2,2]" }
    ]
  },

  // ==================== 2. SLIDING WINDOW ====================
  {
    id: "maximum-average-subarray-i",
    title: "Maximum Average Subarray I",
    difficulty: "Easy",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "Find a contiguous subarray whose length is equal to `k` that has the maximum average value.",
    examples: [{ id: 1, input: "nums = [1,12,-5,-6,50,3], k = 4", output: "12.75" }],
    constraints: ["1 <= k <= nums.length <= 10^5"],
    defaultTemplates: {
      javascript: "function findMaxAverage(nums, k) {\n    let sum = 0;\n    for(let i=0; i<k; i++) sum += nums[i];\n    let max = sum;\n    for(let i=k; i<nums.length; i++) {\n        sum += nums[i] - nums[i-k];\n        max = Math.max(max, sum);\n    }\n    return max / k;\n}"
    },
    functionName: "findMaxAverage",
    hints: [
      "A brute force approach calculates the sum of all windows of size k, taking O(N*K) time.",
      "Instead of recalculating, we can slide a window of size k: add the next element and subtract the first element of the previous window in O(1).",
      "Keep track of the maximum sum found and divide it by k at the end to return the average."
    ],
    testCases: [
      { input: [[1, 12, -5, -6, 50, 3], 4], expected: 12.75, inputString: "nums = [1,12,-5,-6,50,3], k = 4" }
    ]
  },
  {
    id: "longest-substring-without-repeating-characters",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "Given a string `s`, find the length of the longest substring without repeating characters.",
    examples: [{ id: 1, input: "s = \"abcabcbb\"", output: "3" }],
    constraints: ["0 <= s.length <= 5 * 10^4"],
    defaultTemplates: {
      javascript: "function lengthOfLongestSubstring(s) {\n    let max_len = 0, start = 0, map = {};\n    for(let i=0; i<s.length; i++) {\n        if(s[i] in map && map[s[i]] >= start) {\n            start = map[s[i]] + 1;\n        }\n        map[s[i]] = i;\n        max_len = Math.max(max_len, i - start + 1);\n    }\n    return max_len;\n}"
    },
    functionName: "lengthOfLongestSubstring",
    hints: [
      "Use a sliding window defined by a left and right pointer.",
      "Maintain a hash map or set of the characters in the current window to detect duplicates.",
      "When a duplicate character is found, shrink the window from the left until the duplicate character is excluded."
    ],
    testCases: [
      { input: ["abcabcbb"], expected: 3, inputString: "s = \"abcabcbb\"" },
      { input: ["bbbbb"], expected: 1, inputString: "s = \"bbbbb\"" }
    ]
  },
  {
    id: "permutation-in-string",
    title: "Permutation in String",
    difficulty: "Medium",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "Given two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1`.",
    examples: [{ id: 1, input: "s1 = \"ab\", s2 = \"eidbaooo\"", output: "true" }],
    constraints: ["1 <= s1.length, s2.length <= 10^4"],
    defaultTemplates: {
      javascript: "function checkInclusion(s1, s2) {\n    if (s1.length > s2.length) return false;\n    const c1 = Array(26).fill(0), c2 = Array(26).fill(0);\n    const code = (char) => char.charCodeAt(0) - 97;\n    for(let i=0; i<s1.length; i++) {\n        c1[code(s1[i])]++;\n        c2[code(s2[i])]++;\n    }\n    const check = () => c1.every((val, i) => val === c2[i]);\n    if(check()) return true;\n    for(let i=s1.length; i<s2.length; i++) {\n        c2[code(s2[i])]++;\n        c2[code(s2[i - s1.length])]--;\n        if(check()) return true;\n    }\n    return false;\n}"
    },
    functionName: "checkInclusion",
    hints: [
      "A permutation of a string means we only care about the counts of each character.",
      "Can we use a sliding window in s2 that is exactly the same length as s1?",
      "Maintain the character frequency array of the window and compare it with s1's frequency array."
    ],
    testCases: [
      { input: ["ab", "eidbaooo"], expected: true, inputString: "s1 = \"ab\", s2 = \"eidbaooo\"" }
    ]
  },
  {
    id: "minimum-size-subarray-sum",
    title: "Minimum Size Subarray Sum",
    difficulty: "Medium",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a contiguous subarray whose sum is greater than or equal to `target`.",
    examples: [{ id: 1, input: "target = 7, nums = [2,3,1,2,4,3]", output: "2" }],
    constraints: ["1 <= target <= 10^9"],
    defaultTemplates: {
      javascript: "function minSubArrayLen(target, nums) {\n    let min = Infinity, l = 0, sum = 0;\n    for(let r=0; r<nums.length; r++) {\n        sum += nums[r];\n        while(sum >= target) {\n            min = Math.min(min, r - l + 1);\n            sum -= nums[l++];\n        }\n    }\n    return min === Infinity ? 0 : min;\n}"
    },
    functionName: "minSubArrayLen",
    hints: [
      "Since all numbers are positive, a sliding window is ideal because increasing the right pointer always increases the sum, and increasing the left pointer always decreases it.",
      "Expand the right pointer to find a valid window that meets the target sum.",
      "Once valid, try shrinking the window from the left to find the minimum length."
    ],
    testCases: [
      { input: [7, [2, 3, 1, 2, 4, 3]], expected: 2, inputString: "target = 7, nums = [2,3,1,2,4,3]" }
    ]
  },
  {
    id: "longest-repeating-character-replacement",
    title: "Longest Repeating Character Replacement",
    difficulty: "Medium",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "Given a string `s` and an integer `k`, return the length of the longest substring containing the same letter you can get after performing at most `k` character replacements.",
    examples: [{ id: 1, input: "s = \"ABAB\", k = 2", output: "4" }],
    constraints: ["1 <= s.length <= 10^5"],
    defaultTemplates: {
      javascript: "function characterReplacement(s, k) {\n    let maxCount = 0, maxLen = 0, l = 0, count = {};\n    for(let r=0; r<s.length; r++) {\n        count[s[r]] = (count[s[r]] || 0) + 1;\n        maxCount = Math.max(maxCount, count[s[r]]);\n        if ((r - l + 1) - maxCount > k) {\n            count[s[l]]--;\n            l++;\n        }\n        maxLen = Math.max(maxLen, r - l + 1);\n    }\n    return maxLen;\n}"
    },
    functionName: "characterReplacement",
    hints: [
      "For a window [L, R], the number of characters we need to replace is (window_length - count_of_most_frequent_character).",
      "We want to keep this number of replacements <= k.",
      "If the condition is violated, shrink the window from the left."
    ],
    testCases: [
      { input: ["ABAB", 2], expected: 4, inputString: "s = \"ABAB\", k = 2" }
    ]
  },
  {
    id: "maximum-points-you-can-obtain-from-cards",
    title: "Maximum Points You Can Obtain from Cards",
    difficulty: "Medium",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "You have several cards arranged in a row. You can take exactly `k` cards from either the beginning or the end. Return the maximum score you can achieve.",
    examples: [{ id: 1, input: "cardPoints = [1,2,3,4,5,6,1], k = 3", output: "12" }],
    constraints: ["1 <= cardPoints.length <= 10^5"],
    defaultTemplates: {
      javascript: "function maxScore(cardPoints, k) {\n    let sum = 0;\n    for(let i=0; i<k; i++) sum += cardPoints[i];\n    let max = sum;\n    for(let i=0; i<k; i++) {\n        sum = sum - cardPoints[k - 1 - i] + cardPoints[cardPoints.length - 1 - i];\n        max = Math.max(max, sum);\n    }\n    return max;\n}"
    },
    functionName: "maxScore",
    hints: [
      "Instead of thinking about taking k cards from the ends, think about leaving behind (N - k) contiguous cards.",
      "We want to minimize the sum of the remaining (N - k) cards.",
      "Use a sliding window of size (N - k) to find the minimum subarray sum, and subtract it from the total sum."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 1], 3], expected: 12, inputString: "cardPoints = [1,2,3,4,5,6,1], k = 3" }
    ]
  },
  {
    id: "binary-subarrays-with-sum",
    title: "Binary Subarrays With Sum",
    difficulty: "Medium",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "Given a binary array `nums` and an integer `goal`, return the number of non-empty subarrays with a sum of `goal`.",
    examples: [{ id: 1, input: "nums = [1,0,1,0,1], goal = 2", output: "4" }],
    constraints: ["1 <= nums.length <= 3 * 10^4"],
    defaultTemplates: {
      javascript: "function numSubarraysWithSum(nums, goal) {\n    const atMost = (g) => {\n        if (g < 0) return 0;\n        let count = 0, l = 0, sum = 0;\n        for (let r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum > g) {\n                sum -= nums[l++];\n            }\n            count += r - l + 1;\n        }\n        return count;\n    };\n    return atMost(goal) - atMost(goal - 1);\n}"
    },
    functionName: "numSubarraysWithSum",
    hints: [
      "Can we count the number of subarrays with a sum of *at most* goal?",
      "The answer is (subarrays with sum at most goal) - (subarrays with sum at most goal - 1).",
      "Counting subarrays with sum at most G is a straightforward sliding window problem."
    ],
    testCases: [
      { input: [[1, 0, 1, 0, 1], 2], expected: 4, inputString: "nums = [1,0,1,0,1], goal = 2" }
    ]
  },
  {
    id: "fruit-into-baskets",
    title: "Fruit Into Baskets",
    difficulty: "Medium",
    topicId: "sliding-window",
    tags: ["Sliding Window"],
    description: "You have two baskets, and each basket can only hold a single type of fruit. Return the maximum number of fruits you can collect.",
    examples: [{ id: 1, input: "fruits = [1,2,1]", output: "3" }],
    constraints: ["1 <= fruits.length <= 10^5"],
    defaultTemplates: {
      javascript: "function totalFruit(fruits) {\n    let l = 0, max = 0, map = new Map();\n    for (let r = 0; r < fruits.length; r++) {\n        map.set(fruits[r], (map.get(fruits[r]) || 0) + 1);\n        while (map.size > 2) {\n            map.set(fruits[l], map.get(fruits[l]) - 1);\n            if (map.get(fruits[l]) === 0) map.delete(fruits[l]);\n            l++;\n        }\n        max = Math.max(max, r - l + 1);\n    }\n    return max;\n}"
    },
    functionName: "totalFruit",
    hints: [
      "This problem is equivalent to finding the length of the longest contiguous subarray containing at most 2 distinct integers.",
      "Use a sliding window and maintain a hash map of counts of each integer in the window.",
      "If the hash map size exceeds 2, increment the left pointer until the size is at most 2."
    ],
    testCases: [
      { input: [[1, 2, 1]], expected: 3, inputString: "fruits = [1,2,1]" }
    ]
  },

  // ==================== 3. PREFIX SUM ====================
  {
    id: "range-sum-query",
    title: "Range Sum Query - Immutable",
    difficulty: "Easy",
    topicId: "prefix-sum",
    tags: ["Prefix Sum"],
    description: "Calculate the sum of the elements of `nums` between indices `left` and `right` inclusive.",
    examples: [{ id: 1, input: "nums = [-2,0,3,-5,2,-1], query(0, 2)", output: "1" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function sumRange(nums, left, right) {\n    const prefix = [0];\n    for (let i = 0; i < nums.length; i++) prefix.push(prefix[i] + nums[i]);\n    return prefix[right + 1] - prefix[left];\n}"
    },
    functionName: "sumRange",
    hints: [
      "We want to avoid O(N) calculations for every query.",
      "Can we precompute running sums (prefix sums)?",
      "Sum of range [L, R] can be found as prefix[R + 1] - prefix[L]."
    ],
    testCases: [
      { input: [[-2, 0, 3, -5, 2, -1], 0, 2], expected: 1, inputString: "nums = [-2,0,3,-5,2,-1], left = 0, right = 2" }
    ]
  },
  {
    id: "running-sum-of-1d-array",
    title: "Running Sum of 1D Array",
    difficulty: "Easy",
    topicId: "prefix-sum",
    tags: ["Prefix Sum"],
    description: "Given an array `nums`, return the running sum of it.",
    examples: [{ id: 1, input: "nums = [1,2,3,4]", output: "[1,3,6,10]" }],
    constraints: ["1 <= nums.length <= 1000"],
    defaultTemplates: {
      javascript: "function runningSum(nums) {\n    const res = [...nums];\n    for (let i = 1; i < res.length; i++) res[i] += res[i - 1];\n    return res;\n}"
    },
    functionName: "runningSum",
    hints: [
      "The result at index i is the sum of elements from index 0 to i.",
      "Instead of starting over, how does result[i] relate to result[i-1]?",
      "Simply define result[i] = result[i-1] + nums[i]."
    ],
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [1, 3, 6, 10], inputString: "nums = [1,2,3,4]" }
    ]
  },
  {
    id: "subarray-sum-equals-k",
    title: "Subarray Sum Equals K",
    difficulty: "Medium",
    topicId: "prefix-sum",
    tags: ["Prefix Sum"],
    description: "Given an array of integers `nums` and an integer `k`, return the total number of subarrays whose sum equals to `k`.",
    examples: [{ id: 1, input: "nums = [1,1,1], k = 2", output: "2" }],
    constraints: ["1 <= nums.length <= 2 * 10^4"],
    defaultTemplates: {
      javascript: "function subarraySum(nums, k) {\n    let count = 0, sum = 0;\n    const map = new Map([[0, 1]]);\n    for (const num of nums) {\n        sum += num;\n        if (map.has(sum - k)) count += map.get(sum - k);\n        map.set(sum, (map.get(sum) || 0) + 1);\n    }\n    return count;\n}"
    },
    functionName: "subarraySum",
    hints: [
      "If we know the sum of elements from 0 to R (let's call it prefix_sum), we want to find if there is a prefix sum from 0 to L-1 equal to (prefix_sum - k).",
      "Use a hash map to store the frequencies of prefix sums seen so far.",
      "Initialize the map with {0: 1} to handle cases where a prefix sum itself equals k."
    ],
    testCases: [
      { input: [[1, 1, 1], 2], expected: 2, inputString: "nums = [1,1,1], k = 2" }
    ]
  },
  {
    id: "continuous-subarray-sum",
    title: "Continuous Subarray Sum",
    difficulty: "Medium",
    topicId: "prefix-sum",
    tags: ["Prefix Sum"],
    description: "Given an integer array `nums` and an integer `k`, return `true` if `nums` has a good subarray of size at least two whose elements sum up to a multiple of `k`.",
    examples: [{ id: 1, input: "nums = [23,2,4,6,7], k = 6", output: "true" }],
    constraints: ["1 <= nums.length <= 10^5"],
    defaultTemplates: {
      javascript: "function checkSubarraySum(nums, k) {\n    const map = new Map([[0, -1]]);\n    let sum = 0;\n    for(let i=0; i<nums.length; i++) {\n        sum += nums[i];\n        const rem = sum % k;\n        if(map.has(rem)) {\n            if (i - map.get(rem) > 1) return true;\n        } else {\n            map.set(rem, i);\n        }\n    }\n    return false;\n}"
    },
    functionName: "checkSubarraySum",
    hints: [
      "If prefix_sum(R) % k === prefix_sum(L-1) % k, then the sum of elements between L and R is a multiple of k.",
      "Use a hash map to store the first index where a specific remainder of the prefix sum modulo k is seen.",
      "Check if the difference in indices is >= 2 to satisfy the size constraint."
    ],
    testCases: [
      { input: [[23, 2, 4, 6, 7], 6], expected: true, inputString: "nums = [23,2,4,6,7], k = 6" }
    ]
  },
  {
    id: "find-pivot-index",
    title: "Find Pivot Index",
    difficulty: "Easy",
    topicId: "prefix-sum",
    tags: ["Prefix Sum"],
    description: "Given an array of integers `nums`, calculate the pivot index where the sum of numbers strictly to the left equals the sum strictly to the right.",
    examples: [{ id: 1, input: "nums = [1,7,3,6,5,6]", output: "3" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function pivotIndex(nums) {\n    const total = nums.reduce((a, b) => a + b, 0);\n    let left = 0;\n    for(let i=0; i<nums.length; i++) {\n        if (left === total - left - nums[i]) return i;\n        left += nums[i];\n    }\n    return -1;\n}"
    },
    functionName: "pivotIndex",
    hints: [
      "Calculate the total sum of all elements first.",
      "Maintain a running left sum as you iterate from left to right.",
      "At index i, the right sum is (totalSum - leftSum - nums[i]). If leftSum === rightSum, return i."
    ],
    testCases: [
      { input: [[1, 7, 3, 6, 5, 6]], expected: 3, inputString: "nums = [1,7,3,6,5,6]" }
    ]
  },
  {
    id: "contiguous-array",
    title: "Contiguous Array",
    difficulty: "Medium",
    topicId: "prefix-sum",
    tags: ["Prefix Sum"],
    description: "Given a binary array `nums`, return the maximum length of a contiguous subarray with an equal number of `0` and `1`.",
    examples: [{ id: 1, input: "nums = [0,1]", output: "2" }],
    constraints: ["1 <= nums.length <= 5 * 10^4"],
    defaultTemplates: {
      javascript: "function findMaxLength(nums) {\n    const map = new Map([[0, -1]]);\n    let sum = 0, max = 0;\n    for(let i=0; i<nums.length; i++) {\n        sum += (nums[i] === 1 ? 1 : -1);\n        if(map.has(sum)) {\n            max = Math.max(max, i - map.get(sum));\n        } else {\n            map.set(sum, i);\n        }\n    }\n    return max;\n}"
    },
    functionName: "findMaxLength",
    hints: [
      "Let's transform the array: treat all 0s as -1 and all 1s as +1.",
      "Now, the problem reduces to finding the maximum length of a subarray whose sum is exactly 0.",
      "Use a hash map to keep track of the first index where each prefix sum is encountered."
    ],
    testCases: [
      { input: [[0, 1]], expected: 2, inputString: "nums = [0,1]" }
    ]
  },

  // ==================== 4. HASHING / HASHMAP ====================
  {
    id: "valid-anagram",
    title: "Valid Anagram",
    difficulty: "Easy",
    topicId: "hashing-hashmap",
    tags: ["Hashing"],
    description: "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.",
    examples: [{ id: 1, input: "s = \"anagram\", t = \"nagaram\"", output: "true" }],
    constraints: ["1 <= s.length, t.length <= 5 * 10^4"],
    defaultTemplates: {
      javascript: "function isAnagram(s, t) {\n    if (s.length !== t.length) return false;\n    const count = {};\n    for (const char of s) count[char] = (count[char] || 0) + 1;\n    for (const char of t) {\n        if (!count[char]) return false;\n        count[char]--;\n    }\n    return true;\n}"
    },
    functionName: "isAnagram",
    hints: [
      "Two strings are anagrams if they have the exact same characters with the exact same frequencies.",
      "Use a hash map or a frequency array of size 26 to count character occurrences in string s.",
      "Iterate through string t, decrementing frequencies, and confirm all counts return to zero."
    ],
    testCases: [
      { input: ["anagram", "nagaram"], expected: true, inputString: "s = \"anagram\", t = \"nagaram\"" },
      { input: ["rat", "car"], expected: false, inputString: "s = \"rat\", t = \"car\"" }
    ]
  },
  {
    id: "group-anagrams",
    title: "Group Anagrams",
    difficulty: "Medium",
    topicId: "hashing-hashmap",
    tags: ["Hashing"],
    description: "Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.",
    examples: [{ id: 1, input: "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]", output: "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]" }],
    constraints: ["1 <= strs.length <= 10^4"],
    defaultTemplates: {
      javascript: "function groupAnagrams(strs) {\n    const map = new Map();\n    for (const s of strs) {\n        const key = [...s].sort().join('');\n        if (!map.has(key)) map.set(key, []);\n        map.get(key).push(s);\n    }\n    return Array.from(map.values()).map(group => group.sort());\n}"
    },
    functionName: "groupAnagrams",
    hints: [
      "If we sort the characters of any two anagram strings, they will result in the exact same sorted string.",
      "Use this sorted string representation as a key in a hash map.",
      "The value for each key will be a list of original strings that correspond to that anagram signature."
    ],
    testCases: [
      { input: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]].map(g => g.sort()), inputString: "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]" }
    ]
  },
  {
    id: "top-k-frequent-elements",
    title: "Top K Frequent Elements",
    difficulty: "Medium",
    topicId: "hashing-hashmap",
    tags: ["Hashing"],
    description: "Given an integer array `nums` and an integer `k`, return the `k` most frequent elements.",
    examples: [{ id: 1, input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" }],
    constraints: ["1 <= nums.length <= 10^5"],
    defaultTemplates: {
      javascript: "function topKFrequent(nums, k) {\n    const count = new Map();\n    for(const num of nums) count.set(num, (count.get(num) || 0) + 1);\n    return Array.from(count.keys())\n        .sort((a, b) => count.get(b) - count.get(a))\n        .slice(0, k);\n}"
    },
    functionName: "topKFrequent",
    hints: [
      "First, count the frequencies of all numbers using a hash map.",
      "How can we sort or bucket these frequencies in O(N) time?",
      "Use bucket sort where the index of the bucket array represents the frequency of the elements."
    ],
    testCases: [
      { input: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2], inputString: "nums = [1,1,1,2,2,3], k = 2" }
    ]
  },
  {
    id: "longest-consecutive-sequence",
    title: "Longest Consecutive Sequence",
    difficulty: "Hard",
    topicId: "hashing-hashmap",
    tags: ["Hashing"],
    description: "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence.",
    examples: [{ id: 1, input: "nums = [100,4,200,1,3,2]", output: "4" }],
    constraints: ["0 <= nums.length <= 10^5"],
    defaultTemplates: {
      javascript: "function longestConsecutive(nums) {\n    const set = new Set(nums);\n    let max = 0;\n    for(const num of set) {\n        if(!set.has(num - 1)) {\n            let curr = num;\n            let streak = 1;\n            while(set.has(curr + 1)) {\n                curr++;\n                streak++;\n            }\n            max = Math.max(max, streak);\n        }\n    }\n    return max;\n}"
    },
    functionName: "longestConsecutive",
    hints: [
      "First, store all numbers in a Hash Set to get O(1) query times.",
      "To avoid O(N²) checks, only start counting a consecutive sequence if the current number is the actual start of a sequence (i.e. number - 1 is not in our set).",
      "Increment from the start number and count how long the streak goes."
    ],
    testCases: [
      { input: [[100, 4, 200, 1, 3, 2]], expected: 4, inputString: "nums = [100,4,200,1,3,2]" }
    ]
  },
  {
    id: "happy-number",
    title: "Happy Number",
    difficulty: "Easy",
    topicId: "hashing-hashmap",
    tags: ["Hashing"],
    description: "Write an algorithm to determine if a number `n` is happy.",
    examples: [{ id: 1, input: "n = 19", output: "true" }],
    constraints: ["1 <= n <= 2^31 - 1"],
    defaultTemplates: {
      javascript: "function isHappy(n) {\n    const getNext = (num) => {\n        let sum = 0;\n        while (num > 0) {\n            let d = num % 10;\n            sum += d * d;\n            num = Math.floor(num / 10);\n        }\n        return sum;\n    };\n    let slow = n, fast = getNext(n);\n    while (fast !== 1 && slow !== fast) {\n        slow = getNext(slow);\n        fast = getNext(getNext(fast));\n    }\n    return fast === 1;\n}"
    },
    functionName: "isHappy",
    hints: [
      "If a number is not happy, it will loop endlessly in a cycle of sum of squares.",
      "Use a hash set to keep track of numbers we have already computed to detect a cycle.",
      "Alternatively, solve it with O(1) space using Floyd's Cycle Detection (Tortoise and Hare)."
    ],
    testCases: [
      { input: [19], expected: true, inputString: "n = 19" }
    ]
  },
  {
    id: "isomorphic-strings",
    title: "Isomorphic Strings",
    difficulty: "Easy",
    topicId: "hashing-hashmap",
    tags: ["Hashing"],
    description: "Given two strings `s` and `t`, determine if they are isomorphic.",
    examples: [{ id: 1, input: "s = \"egg\", t = \"add\"", output: "true" }],
    constraints: ["1 <= s.length <= 5 * 10^4"],
    defaultTemplates: {
      javascript: "function isIsomorphic(s, t) {\n    const m1 = {}, m2 = {};\n    for(let i=0; i<s.length; i++) {\n        if (m1[s[i]] !== m2[t[i]]) return false;\n        m1[s[i]] = i + 1;\n        m2[t[i]] = i + 1;\n    }\n    return true;\n}"
    },
    functionName: "isIsomorphic",
    hints: [
      "Isomorphic means we can map each unique character in s to a unique character in t.",
      "You need to make sure the mapping is unique in both directions (one-to-one mapping).",
      "Use two hash maps or keep track of the last seen position of each character."
    ],
    testCases: [
      { input: ["egg", "add"], expected: true, inputString: "s = \"egg\", t = \"add\"" }
    ]
  },

  // ==================== 5. TWO POINTERS ====================
  {
    id: "valid-palindrome",
    title: "Valid Palindrome",
    difficulty: "Easy",
    topicId: "two-pointers",
    tags: ["Two Pointers"],
    description: "Given a string `s`, return `true` if it is a palindrome, or `false` otherwise.",
    examples: [{ id: 1, input: "s = \"A man, a plan, a canal: Panama\"", output: "true" }],
    constraints: ["1 <= s.length <= 2 * 10^5"],
    defaultTemplates: {
      javascript: "function isPalindrome(s) {\n    const str = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n    let l = 0, r = str.length - 1;\n    while(l < r) {\n        if(str[l++] !== str[r--]) return false;\n    }\n    return true;\n}"
    },
    functionName: "isPalindrome",
    hints: [
      "First, normalize the string by removing all non-alphanumeric characters and converting it to lowercase.",
      "Set two pointers: one at the start of the string and one at the end.",
      "Move them towards the center, comparing characters at each step."
    ],
    testCases: [
      { input: ["A man, a plan, a canal: Panama"], expected: true, inputString: "s = \"A man, a plan, a canal: Panama\"" }
    ]
  },
  {
    id: "container-with-most-water",
    title: "Container With Most Water",
    difficulty: "Medium",
    topicId: "two-pointers",
    tags: ["Two Pointers"],
    description: "Find two lines that together with the x-axis form a container, such that the container contains the most water.",
    examples: [{ id: 1, input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" }],
    constraints: ["n == height.length"],
    defaultTemplates: {
      javascript: "function maxArea(height) {\n    let l = 0, r = height.length - 1, max = 0;\n    while(l < r) {\n        const h = Math.min(height[l], height[r]);\n        max = Math.max(max, h * (r - l));\n        if (height[l] < height[r]) l++; else r--;\n    }\n    return max;\n}"
    },
    functionName: "maxArea",
    hints: [
      "Start with pointers at the extreme ends of the array (widest width).",
      "Calculate the area. To potentially find a larger area, should we move the shorter or taller line pointer?",
      "Move the pointer of the shorter line inward, as moving the taller line pointer cannot increase the height bottleneck."
    ],
    testCases: [
      { input: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49, inputString: "height = [1,8,6,2,5,4,8,3,7]" }
    ]
  },
  {
    id: "3sum",
    title: "3Sum",
    difficulty: "Medium",
    topicId: "two-pointers",
    tags: ["Two Pointers"],
    description: "Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that their sum is equal to zero.",
    examples: [{ id: 1, input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" }],
    constraints: ["3 <= nums.length <= 3000"],
    defaultTemplates: {
      javascript: "function threeSum(nums) {\n    nums.sort((a,b) => a - b);\n    const res = [];\n    for(let i=0; i<nums.length-2; i++) {\n        if (i > 0 && nums[i] === nums[i - 1]) continue;\n        let l = i + 1, r = nums.length - 1;\n        while (l < r) {\n            const sum = nums[i] + nums[l] + nums[r];\n            if (sum === 0) {\n                res.push([nums[i], nums[l], nums[r]]);\n                while(l < r && nums[l] === nums[l+1]) l++;\n                while(l < r && nums[r] === nums[r-1]) r--;\n                l++; r--;\n            } else if (sum < 0) l++; else r--;\n        }\n    }\n    return res;\n}"
    },
    functionName: "threeSum",
    hints: [
      "Sorting the array first makes it easy to avoid duplicate triplets.",
      "Fix the first element (i) and then use a standard Two-Pointer technique (left and right) on the remaining suffix to find pairs that sum to -nums[i].",
      "Skip duplicate values of both i, left, and right pointers to prevent adding duplicate triplets."
    ],
    testCases: [
      { input: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]], inputString: "nums = [-1,0,1,2,-1,-4]" }
    ]
  },
  {
    id: "squares-of-a-sorted-array",
    title: "Squares of a Sorted Array",
    difficulty: "Easy",
    topicId: "two-pointers",
    tags: ["Two Pointers"],
    description: "Given an integer array `nums` sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.",
    examples: [{ id: 1, input: "nums = [-4,-1,0,3,10]", output: "[0,1,9,16,100]" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function sortedSquares(nums) {\n    const res = Array(nums.length);\n    let l = 0, r = nums.length - 1;\n    for(let i=nums.length-1; i>=0; i--) {\n        if (Math.abs(nums[l]) > Math.abs(nums[r])) {\n            res[i] = nums[l] * nums[l++];\n        } else {\n            res[i] = nums[r] * nums[r--];\n        }\n    }\n    return res;\n}"
    },
    functionName: "sortedSquares",
    hints: [
      "Since the input is already sorted, the largest squares must reside at either the far left (highly negative numbers) or the far right (highly positive numbers).",
      "Use two pointers (one at the start, one at the end) to compare the absolute values of elements.",
      "Fill your output array from right to left with the larger square value at each comparison step."
    ],
    testCases: [
      { input: [[-4, -1, 0, 3, 10]], expected: [0, 1, 9, 16, 100], inputString: "nums = [-4,-1,0,3,10]" }
    ]
  },
  {
    id: "remove-duplicates-from-sorted-array",
    title: "Remove Duplicates from Sorted Array",
    difficulty: "Easy",
    topicId: "two-pointers",
    tags: ["Two Pointers"],
    description: "Given an integer array `nums` sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once.",
    examples: [{ id: 1, input: "nums = [1,1,2]", output: "2" }],
    constraints: ["1 <= nums.length <= 3 * 10^4"],
    defaultTemplates: {
      javascript: "function removeDuplicates(nums) {\n    if (nums.length === 0) return 0;\n    let i = 0;\n    for (let j = 1; j < nums.length; j++) {\n        if (nums[j] !== nums[i]) {\n            nums[++i] = nums[j];\n        }\n    }\n    return i + 1;\n}"
    },
    functionName: "removeDuplicates",
    hints: [
      "Use a slow-runner and a fast-runner pointer.",
      "The fast pointer scans the array. Whenever it encounters a new unique element, write it to index (slow + 1).",
      "The final length of unique elements will be slow + 1."
    ],
    testCases: [
      { input: [[1, 1, 2]], expected: 2, inputString: "nums = [1,1,2]" }
    ]
  },
  {
    id: "sort-colors",
    title: "Sort Colors",
    difficulty: "Medium",
    topicId: "two-pointers",
    tags: ["Two Pointers"],
    description: "Given an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent.",
    examples: [{ id: 1, input: "nums = [2,0,2,1,1,0]", output: "[0,0,1,1,2,2]" }],
    constraints: ["n == nums.length"],
    defaultTemplates: {
      javascript: "function sortColors(nums) {\n    let l = 0, curr = 0, r = nums.length - 1;\n    while(curr <= r) {\n        if (nums[curr] === 0) {\n            [nums[l], nums[curr]] = [nums[curr], nums[l]];\n            l++; curr++;\n        } else if (nums[curr] === 2) {\n            [nums[curr], nums[r]] = [nums[r], nums[curr]];\n            r--;\n        } else {\n            curr++;\n        }\n    }\n    return nums;\n}"
    },
    functionName: "sortColors",
    hints: [
      "This is a classic Dutch National Flag partitioning problem.",
      "Keep track of three boundaries: low (for 0s), mid (for 1s), and high (for 2s).",
      "Swap 0s with mid/low pointers, and 2s with the high pointer, keeping 1s in place."
    ],
    testCases: [
      { input: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2], inputString: "nums = [2,0,2,1,1,0]" }
    ]
  },

  // ==================== 6. BINARY SEARCH ====================
  {
    id: "binary-search",
    title: "Binary Search",
    difficulty: "Easy",
    topicId: "binary-search",
    tags: ["Binary Search"],
    description: "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`.",
    examples: [{ id: 1, input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function search(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while(l <= r) {\n        const mid = Math.floor((l + r) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[mid] < target) l = mid + 1; else r = mid - 1;\n    }\n    return -1;\n}"
    },
    functionName: "search",
    hints: [
      "Divide the search space in half at each iteration by checking the middle element.",
      "If the target is smaller than mid, look at the left half; if larger, look at the right half.",
      "Confirm boundary limits: low pointer should be <= high pointer to continue searching."
    ],
    testCases: [
      { input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4, inputString: "nums = [-1,0,3,5,9,12], target = 9" }
    ]
  },
  {
    id: "search-insert-position",
    title: "Search Insert Position",
    difficulty: "Easy",
    topicId: "binary-search",
    tags: ["Binary Search"],
    description: "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.",
    examples: [{ id: 1, input: "nums = [1,3,5,6], target = 5", output: "2" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function searchInsert(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while(l <= r) {\n        const mid = Math.floor((l + r) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[mid] < target) l = mid + 1; else r = mid - 1;\n    }\n    return l;\n}"
    },
    functionName: "searchInsert",
    hints: [
      "This is a standard binary search variation.",
      "If the element is found, return its index.",
      "If it's not found, the left boundary pointer (low) will end up at the exact position where the element should be inserted."
    ],
    testCases: [
      { input: [[1, 3, 5, 6], 5], expected: 2, inputString: "nums = [1,3,5,6], target = 5" }
    ]
  },
  {
    id: "search-in-rotated-sorted-array",
    title: "Search in Rotated Sorted Array",
    difficulty: "Medium",
    topicId: "binary-search",
    tags: ["Binary Search"],
    description: "Given the array `nums` after the possible rotation and an integer `target`, return the index of `target` if it is in `nums`, or `-1` if it is not in `nums`.",
    examples: [{ id: 1, input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" }],
    constraints: ["1 <= nums.length <= 5000"],
    defaultTemplates: {
      javascript: "function searchRotated(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while(l <= r) {\n        const mid = Math.floor((l + r) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (target >= nums[l] && target < nums[mid]) r = mid - 1; else l = mid + 1;\n        } else {\n            if (target > nums[mid] && target <= nums[r]) l = mid + 1; else r = mid - 1;\n        }\n    }\n    return -1;\n}"
    },
    functionName: "searchRotated",
    hints: [
      "Even when rotated, at least one half of the array (left or right of mid) is always perfectly sorted.",
      "Determine which half is sorted. Check if the target falls within the boundaries of that sorted half.",
      "If target is in the sorted half, narrow the search space to it; otherwise, search in the other half."
    ],
    testCases: [
      { input: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4, inputString: "nums = [4,5,6,7,0,1,2], target = 0" }
    ]
  },
  {
    id: "find-peak-element",
    title: "Find Peak Element",
    difficulty: "Medium",
    topicId: "binary-search",
    tags: ["Binary Search"],
    description: "A peak element is an element that is strictly greater than its neighbors. Find a peak element and return its index.",
    examples: [{ id: 1, input: "nums = [1,2,3,1]", output: "2" }],
    constraints: ["1 <= nums.length <= 1000"],
    defaultTemplates: {
      javascript: "function findPeakElement(nums) {\n    let l = 0, r = nums.length - 1;\n    while(l < r) {\n        const mid = Math.floor((l + r) / 2);\n        if (nums[mid] > nums[mid + 1]) r = mid; else l = mid + 1;\n    }\n    return l;\n}"
    },
    functionName: "findPeakElement",
    hints: [
      "Can we solve this in O(log N) time using binary search?",
      "If nums[mid] < nums[mid + 1], it means an upward slope exists. There must be a peak to the right.",
      "If nums[mid] > nums[mid + 1], a downward slope exists, indicating a peak is on the left (including mid)."
    ],
    testCases: [
      { input: [[1, 2, 3, 1]], expected: 2, inputString: "nums = [1,2,3,1]" }
    ]
  },
  {
    id: "first-bad-version",
    title: "First Bad Version",
    difficulty: "Easy",
    topicId: "binary-search",
    tags: ["Binary Search"],
    description: "Given `n` versions and a helper API `isBadVersion(version)`, find the first bad one.",
    examples: [{ id: 1, input: "n = 5, bad = 4", output: "4" }],
    constraints: ["1 <= bad <= n <= 2^31 - 1"],
    defaultTemplates: {
      javascript: "function firstBadVersion(n, bad) {\n    const isBadVersion = (v) => v >= bad;\n    let l = 1, r = n;\n    while(l < r) {\n        const mid = Math.floor((l + r) / 2);\n        if (isBadVersion(mid)) r = mid; else l = mid + 1;\n    }\n    return l;\n}"
    },
    functionName: "firstBadVersion",
    hints: [
      "We want to find the boundary where versions switch from good to bad.",
      "If isBadVersion(mid) is true, then mid itself could be the first bad version, or the first bad version is further to the left.",
      "If isBadVersion(mid) is false, the first bad version must be strictly to the right (mid + 1)."
    ],
    testCases: [
      { input: [5, 4], expected: 4, inputString: "n = 5, bad = 4" }
    ]
  },
  {
    id: "koko-eating-bananas",
    title: "Koko Eating Bananas",
    difficulty: "Medium",
    topicId: "binary-search",
    tags: ["Binary Search"],
    description: "Return the minimum integer `k` such that Koko can eat all the bananas within `h` hours.",
    examples: [{ id: 1, input: "piles = [3,6,7,11], h = 8", output: "4" }],
    constraints: ["piles.length <= h <= 10^9"],
    defaultTemplates: {
      javascript: "function minEatingSpeed(piles, h) {\n    let l = 1, r = Math.max(...piles);\n    const possible = (speed) => piles.reduce((a, b) => a + Math.ceil(b / speed), 0) <= h;\n    while(l < r) {\n        const mid = Math.floor((l + r) / 2);\n        if (possible(mid)) r = mid; else l = mid + 1;\n    }\n    return l;\n}"
    },
    functionName: "minEatingSpeed",
    hints: [
      "The eating speed k must lie between 1 and the maximum size of a pile.",
      "Instead of testing every speed sequentially, we can binary search within the range [1, max(piles)].",
      "For a candidate speed mid, compute the total hours required and adjust search boundaries."
    ],
    testCases: [
      { input: [[3, 6, 7, 11], 8], expected: 4, inputString: "piles = [3,6,7,11], h = 8" }
    ]
  },
  {
    id: "capacity-to-ship-packages-within-d-days",
    title: "Capacity To Ship Packages Within D Days",
    difficulty: "Medium",
    topicId: "binary-search",
    tags: ["Binary Search"],
    description: "Return the least weight capacity of the ship that will result in all the packages on the conveyor belt being shipped within `days` days.",
    examples: [{ id: 1, input: "weights = [1,2,3,4,5,6,7,8,9,10], days = 5", output: "15" }],
    constraints: ["1 <= days <= weights.length <= 5 * 10^4"],
    defaultTemplates: {
      javascript: "function shipWithinDays(weights, days) {\n    let l = Math.max(...weights), r = weights.reduce((a, b) => a + b, 0);\n    const possible = (cap) => {\n        let d = 1, curr = 0;\n        for (const w of weights) {\n            if (curr + w > cap) {\n                d++;\n                curr = 0;\n            }\n            curr += w;\n        }\n        return d <= days;\n    };\n    while(l < r) {\n        const mid = Math.floor((l + r) / 2);\n        if (possible(mid)) r = mid; else l = mid + 1;\n    }\n    return l;\n}"
    },
    functionName: "shipWithinDays",
    hints: [
      "The ship capacity must be at least the heaviest single package and at most the sum of all packages.",
      "Binary search the capacity between max(weights) and sum(weights).",
      "For each candidate capacity, greedily count the days needed to ship packages and check if it fits the limit."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5], expected: 15, inputString: "weights = [1,2,3,4,5,6,7,8,9,10], days = 5" }
    ]
  },

  // ==================== 7. STACK ====================
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    topicId: "stack",
    tags: ["Stack"],
    description: "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.",
    examples: [{ id: 1, input: "s = \"()\"", output: "true" }],
    constraints: ["1 <= s.length <= 10^4"],
    defaultTemplates: {
      javascript: "function isValid(s) {\n    const stack = [];\n    const map = { ')': '(', '}': '{', ']': '[' };\n    for (const char of s) {\n        if (char in map) {\n            if (stack.pop() !== map[char]) return false;\n        } else stack.push(char);\n    }\n    return stack.length === 0;\n}"
    },
    functionName: "isValid",
    hints: [
      "A stack is a Last In First Out (LIFO) structure, perfect for matching nested brackets.",
      "Push opening brackets onto the stack.",
      "When encountering a closing bracket, pop the top of the stack and check if they match."
    ],
    testCases: [
      { input: ["()"], expected: true, inputString: "s = \"()\"" }
    ]
  },
  {
    id: "min-stack",
    title: "Min Stack",
    difficulty: "Medium",
    topicId: "stack",
    tags: ["Stack"],
    description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.",
    examples: [{ id: 1, input: "MinStack ops", output: "operations successful" }],
    constraints: ["Methods will be called at most 3 * 10^4 times."],
    defaultTemplates: {
      javascript: "class MinStack {\n    constructor() {\n        this.stack = [];\n        this.minStack = [];\n    }\n    push(val) {\n        this.stack.push(val);\n        if (this.minStack.length === 0 || val <= this.minStack[this.minStack.length - 1]) {\n            this.minStack.push(val);\n        }\n    }\n    pop() {\n        const val = this.stack.pop();\n        if (val === this.minStack[this.minStack.length - 1]) {\n            this.minStack.pop();\n        }\n    }\n    top() {\n        return this.stack[this.stack.length - 1];\n    }\n    getMin() {\n        return this.minStack[this.minStack.length - 1];\n    }\n}"
    },
    functionName: "MinStack",
    hints: [
      "To get the minimum in O(1) time, we need to store extra information during stack operations.",
      "What if we keep a second auxiliary stack that records the minimum value present at each depth of our primary stack?",
      "Push values to the min stack only if they are smaller than or equal to the current minimum."
    ],
    testCases: [
      { input: [["push", "push", "push", "getMin", "pop", "top", "getMin"], [-2, 0, -3, null, null, null, null]], expected: [null, null, null, -3, null, 0, -2], inputString: "MinStack operations" }
    ]
  },
  {
    id: "daily-temperatures",
    title: "Daily Temperatures",
    difficulty: "Medium",
    topicId: "stack",
    tags: ["Stack"],
    description: "Return an array `answer` such that `answer[i]` is the number of days you have to wait after the `i`-th day to get a warmer temperature.",
    examples: [{ id: 1, input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]" }],
    constraints: ["1 <= temperatures.length <= 10^5"],
    defaultTemplates: {
      javascript: "function dailyTemperatures(temperatures) {\n    const res = Array(temperatures.length).fill(0);\n    const stack = [];\n    for(let i=0; i<temperatures.length; i++) {\n        while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {\n            const idx = stack.pop();\n            res[idx] = i - idx;\n        }\n        stack.push(i);\n    }\n    return res;\n}"
    },
    functionName: "dailyTemperatures",
    hints: [
      "Instead of scanning ahead for every day, we can use a monotonic stack.",
      "Maintain a stack of indices whose temperatures are strictly decreasing.",
      "When encountering a warmer temperature, pop indices from the stack and compute index differences."
    ],
    testCases: [
      { input: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0], inputString: "temperatures = [73,74,75,71,69,72,76,73]" }
    ]
  },
  {
    id: "next-greater-element-i",
    title: "Next Greater Element I",
    difficulty: "Easy",
    topicId: "stack",
    tags: ["Stack"],
    description: "Return an array `ans` of length `nums1.length` such that `ans[i]` is the next greater element of `nums1[i]` in `nums2`.",
    examples: [{ id: 1, input: "nums1 = [4,1,2], nums2 = [1,3,4,2]", output: "[-1,3,-1]" }],
    constraints: ["1 <= nums1.length <= nums2.length <= 1000"],
    defaultTemplates: {
      javascript: "function nextGreaterElement(nums1, nums2) {\n    const map = new Map(), stack = [];\n    for (const num of nums2) {\n        while (stack.length > 0 && stack[stack.length - 1] < num) {\n            map.set(stack.pop(), num);\n        }\n        stack.push(num);\n    }\n    return nums1.map(n => map.has(n) ? map.get(n) : -1);\n}"
    },
    functionName: "nextGreaterElement",
    hints: [
      "Find the next greater element for all items in nums2 first.",
      "Use a monotonic stack while iterating over nums2 to find these relations and save them in a hash map.",
      "Then simply map the elements of nums1 to their precomputed answers in the hash map."
    ],
    testCases: [
      { input: [[4, 1, 2], [1, 3, 4, 2]], expected: [-1, 3, -1], inputString: "nums1 = [4,1,2], nums2 = [1,3,4,2]" }
    ]
  },
  {
    id: "largest-rectangle-in-histogram",
    title: "Largest Rectangle in Histogram",
    difficulty: "Hard",
    topicId: "stack",
    tags: ["Stack"],
    description: "Given an array of integers `heights` representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
    examples: [{ id: 1, input: "heights = [2,1,5,6,2,3]", output: "10" }],
    constraints: ["1 <= heights.length <= 10^5"],
    defaultTemplates: {
      javascript: "function largestRectangleArea(heights) {\n    let max = 0;\n    const stack = [];\n    for(let i=0; i<=heights.length; i++) {\n        const h = i === heights.length ? 0 : heights[i];\n        while (stack.length > 0 && h < heights[stack[stack.length - 1]]) {\n            const height = heights[stack.pop()];\n            const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;\n            max = Math.max(max, height * width);\n        }\n        stack.push(i);\n    }\n    return max;\n}"
    },
    functionName: "largestRectangleArea",
    hints: [
      "The height of any candidate rectangle is bottlenecked by the shortest bar inside its boundaries.",
      "Use a monotonic increasing stack of bar indices.",
      "When a shorter bar is found, pop from the stack and compute the width and area using the popped height."
    ],
    testCases: [
      { input: [[2, 1, 5, 6, 2, 3]], expected: 10, inputString: "heights = [2,1,5,6,2,3]" }
    ]
  },
  {
    id: "evaluate-reverse-polish-notation",
    title: "Evaluate Reverse Polish Notation",
    difficulty: "Medium",
    topicId: "stack",
    tags: ["Stack"],
    description: "Evaluate the value of an arithmetic expression in Reverse Polish Notation.",
    examples: [{ id: 1, input: "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]", output: "9" }],
    constraints: ["tokens[i] is an operator or integer."],
    defaultTemplates: {
      javascript: "function evalRPN(tokens) {\n    const stack = [];\n    const ops = {\n        '+': (a, b) => a + b,\n        '-': (a, b) => a - b,\n        '*': (a, b) => a * b,\n        '/': (a, b) => Math.trunc(a / b)\n    };\n    for (const t of tokens) {\n        if (t in ops) {\n            const b = stack.pop();\n            const a = stack.pop();\n            stack.push(ops[t](a, b));\n        } else stack.push(Number(t));\n    }\n    return stack.pop();\n}"
    },
    functionName: "evalRPN",
    hints: [
      "In Reverse Polish Notation, the operators follow their operands.",
      "Use a stack to store values.",
      "When you encounter a number, push it onto the stack. When you see an operator, pop the top two numbers, apply the operation, and push the result back."
    ],
    testCases: [
      { input: [["2", "1", "+", "3", "*"]], expected: 9, inputString: "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]" }
    ]
  },

  // ==================== 8. QUEUE / DEQUE ====================
  {
    id: "implement-queue-using-stacks",
    title: "Implement Queue using Stacks",
    difficulty: "Easy",
    topicId: "queue-deque",
    tags: ["Queue"],
    description: "Implement a first in first out (FIFO) queue using only two stacks.",
    examples: [{ id: 1, input: "MyQueue operations", output: "queue fully operational" }],
    constraints: ["All calls will be valid."],
    defaultTemplates: {
      javascript: "class MyQueue {\n    constructor() {\n        this.s1 = [];\n        this.s2 = [];\n    }\n    push(x) {\n        this.s1.push(x);\n    }\n    pop() {\n        if (this.s2.length === 0) {\n            while (this.s1.length > 0) this.s2.push(this.s1.pop());\n        }\n        return this.s2.pop();\n    }\n    peek() {\n        if (this.s2.length === 0) {\n            while (this.s1.length > 0) this.s2.push(this.s1.pop());\n        }\n        return this.s2[this.s2.length - 1];\n    }\n    empty() {\n        return this.s1.length === 0 && this.s2.length === 0;\n    }\n}"
    },
    functionName: "MyQueue",
    hints: [
      "A stack is LIFO, while a queue is FIFO.",
      "We can reverse the order of elements by pouring them from one stack to another.",
      "Maintain a push stack and a pop stack. Pour elements from the push stack to the pop stack when popping or peeking, if the pop stack is empty."
    ],
    testCases: [
      { input: [["push", "push", "peek", "pop", "empty"], [1, 2, null, null, null]], expected: [null, null, 1, 1, false], inputString: "MyQueue operations" }
    ]
  },
  {
    id: "sliding-window-maximum",
    title: "Sliding Window Maximum",
    difficulty: "Hard",
    topicId: "queue-deque",
    tags: ["Queue"],
    description: "You are given an array of integers `nums`, there is a sliding window of size `k` which is moving from the very left of the array to the very right. Return the max sliding window.",
    examples: [{ id: 1, input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" }],
    constraints: ["1 <= nums.length <= 10^5"],
    defaultTemplates: {
      javascript: "function maxSlidingWindow(nums, k) {\n    const q = [];\n    const res = [];\n    for(let i=0; i<nums.length; i++) {\n        while (q.length > 0 && nums[q[q.length - 1]] <= nums[i]) q.pop();\n        q.push(i);\n        if (q[0] === i - k) q.shift();\n        if (i >= k - 1) res.push(nums[q[0]]);\n    }\n    return res;\n}"
    },
    functionName: "maxSlidingWindow",
    hints: [
      "To solve this in O(N) time, we need a structure that allows pushing and popping from both ends in O(1).",
      "Use a Double-ended Queue (Deque) to store indices of elements in the current window.",
      "Maintain the Deque in monotonic decreasing order of the values of the indices."
    ],
    testCases: [
      { input: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7], inputString: "nums = [1,3,-1,-3,5,3,6,7], k = 3" }
    ]
  },
  {
    id: "number-of-recent-calls",
    title: "Number of Recent Calls",
    difficulty: "Easy",
    topicId: "queue-deque",
    tags: ["Queue"],
    description: "You have a `RecentCounter` class which counts the number of recent requests within a certain time frame.",
    examples: [{ id: 1, input: "RecentCounter ping list", output: "pings registered successfully" }],
    constraints: ["Each test case will call ping with strictly increasing values of t."],
    defaultTemplates: {
      javascript: "class RecentCounter {\n    constructor() {\n        this.q = [];\n    }\n    ping(t) {\n        this.q.push(t);\n        while (this.q[0] < t - 3000) this.q.shift();\n        return this.q.length;\n    }\n}"
    },
    functionName: "RecentCounter",
    hints: [
      "Since the ping times t are strictly increasing, a queue is the perfect data structure.",
      "Enqueue the new request time t.",
      "Dequeue all request times that are strictly older than (t - 3000) and return the size of the queue."
    ],
    testCases: [
      { input: [["ping", "ping", "ping", "ping"], [1, 100, 3001, 3002]], expected: [1, 2, 3, 3], inputString: "RecentCounter pings" }
    ]
  },
  {
    id: "design-circular-queue",
    title: "Design Circular Queue",
    difficulty: "Medium",
    topicId: "queue-deque",
    tags: ["Queue"],
    description: "Design your implementation of the circular queue.",
    examples: [{ id: 1, input: "CircularQueue ops", output: "queue works" }],
    constraints: ["1 <= k <= 1000"],
    defaultTemplates: {
      javascript: "class MyCircularQueue {\n    constructor(k) {\n        this.size = k;\n        this.q = Array(k);\n        this.head = -1;\n        this.tail = -1;\n    }\n    enQueue(value) {\n        if (this.isFull()) return false;\n        if (this.isEmpty()) this.head = 0;\n        this.tail = (this.tail + 1) % this.size;\n        this.q[this.tail] = value;\n        return true;\n    }\n    deQueue() {\n        if (this.isEmpty()) return false;\n        if (this.head === this.tail) {\n            this.head = -1; this.tail = -1;\n        } else {\n            this.head = (this.head + 1) % this.size;\n        }\n        return true;\n    }\n    Front() {\n        return this.isEmpty() ? -1 : this.q[this.head];\n    }\n    Rear() {\n        return this.isEmpty() ? -1 : this.q[this.tail];\n    }\n    isEmpty() {\n        return this.head === -1;\n    }\n    isFull() {\n        return !this.isEmpty() && (this.tail + 1) % this.size === this.head;\n    }\n}"
    },
    functionName: "MyCircularQueue",
    hints: [
      "Use a fixed-size array to store queue elements.",
      "Maintain a head and tail index to perform O(1) enqueue and dequeue operations.",
      "Use modulo arithmetic to wrap boundaries: index = (index + 1) % capacity."
    ],
    testCases: [
      { input: [["enQueue", "enQueue", "Rear", "isFull", "deQueue", "enQueue", "Rear"], [3, 1, 2, null, null, null, 4, null]], expected: [true, true, 2, false, true, true, 4], inputString: "CircularQueue operations" }
    ]
  },

  // ==================== 9. LINKED LIST ====================
  {
    id: "reverse-linked-list",
    title: "Reverse Linked List",
    difficulty: "Easy",
    topicId: "linked-list",
    tags: ["Linked List"],
    description: "Given the `head` of a singly linked list, reverse the list, and return the reversed list.",
    examples: [{ id: 1, input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }],
    constraints: ["Number of nodes is in range [0, 5000]."],
    defaultTemplates: {
      javascript: "function reverseList(head) {\n    let prev = null, curr = head;\n    while(curr) {\n        let next = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = next;\n    }\n    return prev;\n}"
    },
    functionName: "reverseList",
    hints: [
      "Iterate through the list and change node links in-place.",
      "Maintain three pointers: prev, curr, and next.",
      "At each step, store curr.next, point curr.next to prev, and advance prev and curr."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1], inputString: "head = [1,2,3,4,5]" }
    ]
  },
  {
    id: "middle-of-the-linked-list",
    title: "Middle of the Linked List",
    difficulty: "Easy",
    topicId: "linked-list",
    tags: ["Linked List"],
    description: "Given the head of a singly linked list, return the middle node of the linked list.",
    examples: [{ id: 1, input: "head = [1,2,3,4,5]", output: "[3,4,5]" }],
    constraints: ["The number of nodes in the list is in the range [1, 100]."],
    defaultTemplates: {
      javascript: "function middleNode(head) {\n    let slow = head, fast = head;\n    while(fast && fast.next) {\n        slow = slow.next;\n        fast = fast.next.next;\n    }\n    return slow;\n}"
    },
    functionName: "middleNode",
    hints: [
      "Can we solve this in a single pass?",
      "Use two pointers, slow and fast, starting at the head.",
      "Move the fast pointer two steps for every one step the slow pointer moves. When fast reaches the end, slow is in the middle."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [3, 4, 5], inputString: "head = [1,2,3,4,5]" }
    ]
  },
  {
    id: "linked-list-cycle",
    title: "Linked List Cycle",
    difficulty: "Easy",
    topicId: "linked-list",
    tags: ["Linked List"],
    description: "Given `head`, the head of a linked list, determine if the linked list has a cycle in it.",
    examples: [{ id: 1, input: "head = [3,2,0,-4], pos = 1", output: "true" }],
    constraints: ["Number of nodes is in range [0, 10^4]."],
    defaultTemplates: {
      javascript: "function hasCycle(head) {\n    let slow = head, fast = head;\n    while(fast && fast.next) {\n        slow = slow.next;\n        fast = fast.next.next;\n        if (slow === fast) return true;\n    }\n    return false;\n}"
    },
    functionName: "hasCycle",
    hints: [
      "Think about Floyd's Cycle Finding algorithm (Tortoise and Hare).",
      "If a cycle exists, two runners starting at the head with different speeds will eventually meet.",
      "If there is no cycle, the fast pointer will eventually reach null."
    ],
    testCases: [
      { input: [[3, 2, 0, -4], 1], expected: true, inputString: "head = [3,2,0,-4], pos = 1" }
    ]
  },
  {
    id: "merge-two-sorted-lists",
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    topicId: "linked-list",
    tags: ["Linked List"],
    description: "Merge two sorted linked lists and return it as a sorted list.",
    examples: [{ id: 1, input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" }],
    constraints: ["Number of nodes in both lists is in range [0, 50]."],
    defaultTemplates: {
      javascript: "function mergeTwoLists(list1, list2) {\n    if(!list1) return list2;\n    if(!list2) return list1;\n    if (list1.val < list2.val) {\n        list1.next = mergeTwoLists(list1.next, list2);\n        return list1;\n    } else {\n        list2.next = mergeTwoLists(list1, list2.next);\n        return list2;\n    }\n}"
    },
    functionName: "mergeTwoLists",
    hints: [
      "Use a dummy head node to simplify the merging process.",
      "Compare the current node values of both lists and point the dummy tail to the smaller node.",
      "Once one list is empty, link the remaining nodes of the other list directly."
    ],
    testCases: [
      { input: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4], inputString: "list1 = [1,2,4], list2 = [1,3,4]" }
    ]
  },
  {
    id: "remove-nth-node-from-end",
    title: "Remove Nth Node From End",
    difficulty: "Medium",
    topicId: "linked-list",
    tags: ["Linked List"],
    description: "Given the head of a linked list, remove the `n`-th node from the end of the list and return its head.",
    examples: [{ id: 1, input: "head = [1,2,3,4,5], n = 2", output: "[1,2,3,5]" }],
    constraints: ["The number of nodes in the list is sz."],
    defaultTemplates: {
      javascript: "function removeNthFromEnd(head, n) {\n    let dummy = { next: head };\n    let slow = dummy, fast = dummy;\n    for(let i=0; i<=n; i++) fast = fast.next;\n    while(fast) {\n        slow = slow.next;\n        fast = fast.next;\n    }\n    slow.next = slow.next.next;\n    return dummy.next;\n}"
    },
    functionName: "removeNthFromEnd",
    hints: [
      "To remove the Nth node from the end in a single pass, we can use two pointers.",
      "Advance the fast pointer by n steps first.",
      "Then advance both slow and fast pointers together. When fast reaches the end, slow will point to the node just before the target node."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [1, 2, 3, 5], inputString: "head = [1,2,3,4,5], n = 2" }
    ]
  },
  {
    id: "palindrome-linked-list",
    title: "Palindrome Linked List",
    difficulty: "Easy",
    topicId: "linked-list",
    tags: ["Linked List"],
    description: "Given the head of a singly linked list, return `true` if it is a palindrome.",
    examples: [{ id: 1, input: "head = [1,2,2,1]", output: "true" }],
    constraints: ["Number of nodes is in range [1, 10^5]."],
    defaultTemplates: {
      javascript: "function isPalindrome(head) {\n    const vals = [];\n    let curr = head;\n    while(curr) {\n        vals.push(curr.val);\n        curr = curr.next;\n    }\n    let l = 0, r = vals.length - 1;\n    while(l < r) {\n        if (vals[l++] !== vals[r--]) return false;\n    }\n    return true;\n}"
    },
    functionName: "isPalindrome",
    hints: [
      "To solve in O(N) time and O(1) space, we can find the middle of the list first.",
      "Reverse the second half of the linked list.",
      "Compare the node values of the first half and the reversed second half side-by-side."
    ],
    testCases: [
      { input: [[1, 2, 2, 1]], expected: true, inputString: "head = [1,2,2,1]" }
    ]
  },
  {
    id: "intersection-of-two-linked-lists",
    title: "Intersection of Two Linked Lists",
    difficulty: "Easy",
    topicId: "linked-list",
    tags: ["Linked List"],
    description: "Given the heads of two singly linked-lists `headA` and `headB`, return the node at which the two lists intersect.",
    examples: [{ id: 1, input: "listA = [4,1,8,4,5], listB = [5,6,1,8,4,5]", output: "8" }],
    constraints: ["The number of nodes of listA is m."],
    defaultTemplates: {
      javascript: "function getIntersectionNode(headA, headB) {\n    let pA = headA, pB = headB;\n    while(pA !== pB) {\n        pA = pA ? pA.next : headB;\n        pB = pB ? pB.next : headA;\n    }\n    return pA;\n}"
    },
    functionName: "getIntersectionNode",
    hints: [
      "If the two lists intersect, they will have the exact same trailing nodes.",
      "Use two pointers, pA and pB, starting at headA and headB respectively.",
      "When a pointer reaches the end of its list, redirect it to the head of the opposite list. This aligns their lengths."
    ],
    testCases: [
      { input: [[4, 1, 8, 4, 5], [5, 6, 1, 8, 4, 5]], expected: 8, inputString: "listA = [4,1,8,4,5], listB = [5,6,1,8,4,5]" }
    ]
  },

  // ==================== 10. RECURSION & BACKTRACKING ====================
  {
    id: "fibonacci-number",
    title: "Fibonacci Number",
    difficulty: "Easy",
    topicId: "recursion-backtracking",
    tags: ["Recursion"],
    description: "Given `n`, calculate `F(n)`.",
    examples: [{ id: 1, input: "n = 2", output: "1" }],
    constraints: ["0 <= n <= 30"],
    defaultTemplates: {
      javascript: "function fib(n) {\n    if (n < 2) return n;\n    return fib(n - 1) + fib(n - 2);\n}"
    },
    functionName: "fib",
    hints: [
      "F(n) is defined recursively as F(n - 1) + F(n - 2) for n > 1.",
      "The base cases are F(0) = 0 and F(1) = 1.",
      "To avoid exponential recursion overhead, you can memoize results or solve iteratively using DP."
    ],
    testCases: [
      { input: [2], expected: 1, inputString: "n = 2" },
      { input: [4], expected: 3, inputString: "n = 4" }
    ]
  },
  {
    id: "generate-parentheses",
    title: "Generate Parentheses",
    difficulty: "Medium",
    topicId: "recursion-backtracking",
    tags: ["Recursion"],
    description: "Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
    examples: [{ id: 1, input: "n = 3", output: "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]" }],
    constraints: ["1 <= n <= 8"],
    defaultTemplates: {
      javascript: "function generateParenthesis(n) {\n    const res = [];\n    const backtrack = (curr, open, close) => {\n        if (curr.length === 2 * n) {\n            res.push(curr);\n            return;\n        }\n        if (open < n) backtrack(curr + '(', open + 1, close);\n        if (close < open) backtrack(curr + ')', open, close + 1);\n    };\n    backtrack('', 0, 0);\n    return res;\n}"
    },
    functionName: "generateParenthesis",
    hints: [
      "Use backtracking to recursively construct combinations of parentheses.",
      "Maintain counts of open and closed parentheses used so far.",
      "Only append '(' if open < n, and only append ')' if close < open to guarantee validity."
    ],
    testCases: [
      { input: [3], expected: ["((()))", "(()())", "(())()", "()(())", "()()()"], inputString: "n = 3" }
    ]
  },
  {
    id: "subsets",
    title: "Subsets",
    difficulty: "Medium",
    topicId: "recursion-backtracking",
    tags: ["Recursion"],
    description: "Given an integer array `nums` of unique elements, return all possible subsets (the power set).",
    examples: [{ id: 1, input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" }],
    constraints: ["1 <= nums.length <= 10"],
    defaultTemplates: {
      javascript: "function subsets(nums) {\n    const res = [];\n    const backtrack = (start, curr) => {\n        res.push([...curr]);\n        for (let i = start; i < nums.length; i++) {\n            curr.push(nums[i]);\n            backtrack(i + 1, curr);\n            curr.pop();\n        }\n    };\n    backtrack(0, []);\n    return res.sort((a,b) => a.length - b.length);\n}"
    },
    functionName: "subsets",
    hints: [
      "For every element in nums, we can either choose to include it in the subset or exclude it.",
      "This forms a backtracking tree of depth N, producing 2^N possible subsets.",
      "At each step of the search, copy and save the current accumulated path to the output."
    ],
    testCases: [
      { input: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]].sort((a,b) => a.length - b.length), inputString: "nums = [1,2,3]" }
    ]
  },
  {
    id: "permutations",
    title: "Permutations",
    difficulty: "Medium",
    topicId: "recursion-backtracking",
    tags: ["Recursion"],
    description: "Given an array `nums` of distinct integers, return all the possible permutations.",
    examples: [{ id: 1, input: "nums = [1,2,3]", output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]" }],
    constraints: ["1 <= nums.length <= 6"],
    defaultTemplates: {
      javascript: "function permute(nums) {\n    const res = [];\n    const backtrack = (curr, visited) => {\n        if (curr.length === nums.length) {\n            res.push([...curr]);\n            return;\n        }\n        for (let i = 0; i < nums.length; i++) {\n            if (visited[i]) continue;\n            visited[i] = true;\n            curr.push(nums[i]);\n            backtrack(curr, visited);\n            curr.pop();\n            visited[i] = false;\n        }\n    };\n    backtrack([], Array(nums.length).fill(false));\n    return res;\n}"
    },
    functionName: "permute",
    hints: [
      "A permutation is an ordered arrangement of all elements.",
      "Use backtracking along with a visited list or boolean array to track which elements are already in the current permutation path.",
      "Iterate over elements, pick an unvisited one, search recursively, and backtrack by resetting visited flags."
    ],
    testCases: [
      { input: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], inputString: "nums = [1,2,3]" }
    ]
  },
  {
    id: "combination-sum",
    title: "Combination Sum",
    difficulty: "Medium",
    topicId: "recursion-backtracking",
    tags: ["Recursion"],
    description: "Given an array of distinct integers `candidates` and a target integer `target`, return a list of all unique combinations.",
    examples: [{ id: 1, input: "candidates = [2,3,6,7], target = 7", output: "[[2,2,3],[7]]" }],
    constraints: ["1 <= candidates.length <= 30"],
    defaultTemplates: {
      javascript: "function combinationSum(candidates, target) {\n    const res = [];\n    const backtrack = (start, curr, sum) => {\n        if (sum === target) {\n            res.push([...curr]);\n            return;\n        }\n        if (sum > target) return;\n        for (let i = start; i < candidates.length; i++) {\n            curr.push(candidates[i]);\n            backtrack(i, curr, sum + candidates[i]);\n            curr.pop();\n        }\n    };\n    backtrack(0, [], 0);\n    return res;\n}"
    },
    functionName: "combinationSum",
    hints: [
      "We can reuse candidates infinitely. When recursively calling our backtrack helper, don't increment the index.",
      "If the sum equals target, record the solution. If the sum exceeds target, prune the search branch (stop searching).",
      "Sort the candidates first to easily abort early when sum + candidates[i] > target."
    ],
    testCases: [
      { input: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]], inputString: "candidates = [2,3,6,7], target = 7" }
    ]
  },
  {
    id: "letter-combinations-of-a-phone-number",
    title: "Letter Combinations of a Phone Number",
    difficulty: "Medium",
    topicId: "recursion-backtracking",
    tags: ["Recursion"],
    description: "Given a string containing digits from `2-9` inclusive, return all possible letter combinations.",
    examples: [{ id: 1, input: "digits = \"23\"", output: "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]" }],
    constraints: ["0 <= digits.length <= 4"],
    defaultTemplates: {
      javascript: "function letterCombinations(digits) {\n    if (digits.length === 0) return [];\n    const map = {\n        '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',\n        '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'\n    };\n    const res = [];\n    const backtrack = (idx, curr) => {\n        if (idx === digits.length) {\n            res.push(curr);\n            return;\n        }\n        const letters = map[digits[idx]];\n        for (const char of letters) {\n            backtrack(idx + 1, curr + char);\n        }\n    };\n    backtrack(0, '');\n    return res;\n}"
    },
    functionName: "letterCombinations",
    hints: [
      "Map each digit to its corresponding character array using a constant hash map.",
      "Backtrack from digit index 0 to digits.length.",
      "At each step, loop over characters for the current digit and recurse to find combinations."
    ],
    testCases: [
      { input: ["23"], expected: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"], inputString: "digits = \"23\"" }
    ]
  },
  {
    id: "n-queens",
    title: "N-Queens",
    difficulty: "Hard",
    topicId: "recursion-backtracking",
    tags: ["Recursion"],
    description: "The n-queens puzzle is the problem of placing `n` queens on an `n x n` chessboard such that no two queens attack each other.",
    examples: [{ id: 1, input: "n = 4", output: "[[...]]" }],
    constraints: ["1 <= n <= 9"],
    defaultTemplates: {
      javascript: "function solveNQueens(n) {\n    const res = [];\n    const board = Array(n).fill().map(() => Array(n).fill('.'));\n    const cols = new Set(), diag1 = new Set(), diag2 = new Set();\n    const backtrack = (row) => {\n        if (row === n) {\n            res.push(board.map(r => r.join('')));\n            return;\n        }\n        for (let col = 0; col < n; col++) {\n            if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;\n            board[row][col] = 'Q';\n            cols.add(col); diag1.add(row - col); diag2.add(row + col);\n            backtrack(row + 1);\n            board[row][col] = '.';\n            cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);\n        }\n    };\n    backtrack(0);\n    return res;\n}"
    },
    functionName: "solveNQueens",
    hints: [
      "We place exactly one queen per row, and check columns and diagonals to confirm validity.",
      "Use sets to keep track of columns (col), positive diagonals (row + col), and negative diagonals (row - col) already occupied by a queen.",
      "Recursively try placing a queen at each column of the current row, and backtrack if no valid solution lies ahead."
    ],
    testCases: [
      { input: [4], expected: [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]], inputString: "n = 4" }
    ]
  },

  // ==================== 11. TREES ====================
  {
    id: "maximum-depth-of-binary-tree",
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    topicId: "trees",
    tags: ["Trees"],
    description: "Given the root of a binary tree, return its maximum depth.",
    examples: [{ id: 1, input: "root = [3,9,20,null,null,15,7]", output: "3" }],
    constraints: ["The number of nodes in the tree is in the range [0, 10^4]."],
    defaultTemplates: {
      javascript: "function maxDepth(root) {\n    if (!root) return 0;\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}"
    },
    functionName: "maxDepth",
    hints: [
      "The max depth is 1 plus the maximum depth of either the left or right subtrees.",
      "Solve this using simple Depth First Search (DFS) recursion.",
      "Confirm the base case: if the root is null, return 0."
    ],
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: 3, inputString: "root = [3,9,20,null,null,15,7]" }
    ]
  },
  {
    id: "same-tree",
    title: "Same Tree",
    difficulty: "Easy",
    topicId: "trees",
    tags: ["Trees"],
    description: "Given the roots of two binary trees `p` and `q`, write a function to check if they are the same.",
    examples: [{ id: 1, input: "p = [1,2,3], q = [1,2,3]", output: "true" }],
    constraints: ["The number of nodes in both trees is in the range [0, 100]."],
    defaultTemplates: {
      javascript: "function isSameTree(p, q) {\n    if (!p && !q) return true;\n    if (!p || !q) return false;\n    if (p.val !== q.val) return false;\n    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n}"
    },
    functionName: "isSameTree",
    hints: [
      "Two trees are identical if their roots are equal and their left and right subtrees are identical.",
      "Write a base case for when both nodes are null (returns true).",
      "Return false if only one of the nodes is null or their node values do not match."
    ],
    testCases: [
      { input: [[1, 2, 3], [1, 2, 3]], expected: true, inputString: "p = [1,2,3], q = [1,2,3]" }
    ]
  },
  {
    id: "invert-binary-tree",
    title: "Invert Binary Tree",
    difficulty: "Easy",
    topicId: "trees",
    tags: ["Trees"],
    description: "Given the `root` of a binary tree, invert the tree, and return its root.",
    examples: [{ id: 1, input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" }],
    constraints: ["The number of nodes in the tree is in the range [0, 100]."],
    defaultTemplates: {
      javascript: "function invertTree(root) {\n    if (!root) return null;\n    let temp = root.left;\n    root.left = invertTree(root.right);\n    root.right = invertTree(temp);\n    return root;\n}"
    },
    functionName: "invertTree",
    hints: [
      "Inverting a binary tree means swapping the left and right child of every node.",
      "Store a child node in a temp variable before recursing to prevent losing its reference.",
      "Swap children and then run the recursive function on both sides."
    ],
    testCases: [
      { input: [[4, 2, 7, 1, 3, 6, 9]], expected: [4, 7, 2, 9, 6, 3, 1], inputString: "root = [4,2,7,1,3,6,9]" }
    ]
  },
  {
    id: "diameter-of-binary-tree",
    title: "Diameter of Binary Tree",
    difficulty: "Easy",
    topicId: "trees",
    tags: ["Trees"],
    description: "Given the root of a binary tree, return the length of the diameter of the tree.",
    examples: [{ id: 1, input: "root = [1,2,3,4,5]", output: "3" }],
    constraints: ["The number of nodes in the tree is in the range [1, 10^4]."],
    defaultTemplates: {
      javascript: "function diameterOfBinaryTree(root) {\n    let diameter = 0;\n    const dfs = (node) => {\n        if (!node) return 0;\n        let l = dfs(node.left);\n        let r = dfs(node.right);\n        diameter = Math.max(diameter, l + r);\n        return 1 + Math.max(l, r);\n    };\n    dfs(root);\n    return diameter;\n}"
    },
    functionName: "diameterOfBinaryTree",
    hints: [
      "The longest path between any two nodes must pass through a common ancestor.",
      "For any node, the longest path passing through it is (depth of left subtree) + (depth of right subtree).",
      "Traverse the tree, compute heights, and update a global maximum diameter at each node."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 3, inputString: "root = [1,2,3,4,5]" }
    ]
  },
  {
    id: "balanced-binary-tree",
    title: "Balanced Binary Tree",
    difficulty: "Easy",
    topicId: "trees",
    tags: ["Trees"],
    description: "Given a binary tree, determine if it is height-balanced.",
    examples: [{ id: 1, input: "root = [3,9,20,null,null,15,7]", output: "true" }],
    constraints: ["Number of nodes is in range [0, 5000]."],
    defaultTemplates: {
      javascript: "function isBalanced(root) {\n    const check = (node) => {\n        if (!node) return 0;\n        let l = check(node.left);\n        if (l === -1) return -1;\n        let r = check(node.right);\n        if (r === -1) return -1;\n        if (Math.abs(l - r) > 1) return -1;\n        return 1 + Math.max(l, r);\n    };\n    return check(root) !== -1;\n}"
    },
    functionName: "isBalanced",
    hints: [
      "A tree is height-balanced if the absolute height difference between left and right subtrees is at most 1, and both subtrees are also height-balanced.",
      "Use a DFS height-finding helper function.",
      "Return -1 if a subtree is found to be unbalanced to fail early and save computation."
    ],
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: true, inputString: "root = [3,9,20,null,null,15,7]" }
    ]
  },
  {
    id: "binary-tree-level-order-traversal",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    topicId: "trees",
    tags: ["Trees"],
    description: "Given the root of a binary tree, return the level order traversal of its nodes' values.",
    examples: [{ id: 1, input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" }],
    constraints: ["Number of nodes is in range [0, 2000]."],
    defaultTemplates: {
      javascript: "function levelOrder(root) {\n    if(!root) return [];\n    const res = [], q = [root];\n    while(q.length > 0) {\n        let size = q.length, level = [];\n        for(let i=0; i<size; i++) {\n            let curr = q.shift();\n            level.push(curr.val);\n            if (curr.left) q.push(curr.left);\n            if (curr.right) q.push(curr.right);\n        }\n        res.push(level);\n    }\n    return res;\n}"
    },
    functionName: "levelOrder",
    hints: [
      "Level order traversal is equivalent to Breadth First Search (BFS).",
      "Use a queue to track nodes.",
      "Before processing the current queue loop, record its length (size). This represents all nodes present at the current depth."
    ],
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: [[3], [9, 20], [15, 7]], inputString: "root = [3,9,20,null,null,15,7]" }
    ]
  },
  {
    id: "lowest-common-ancestor",
    title: "Lowest Common Ancestor",
    difficulty: "Medium",
    topicId: "trees",
    tags: ["Trees"],
    description: "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree.",
    examples: [{ id: 1, input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1", output: "3" }],
    constraints: ["The number of nodes in the tree is in the range [2, 10^5]."],
    defaultTemplates: {
      javascript: "function lowestCommonAncestor(root, p, q) {\n    if (!root || root.val === p || root.val === q) return root;\n    let l = lowestCommonAncestor(root.left, p, q);\n    let r = lowestCommonAncestor(root.right, p, q);\n    if (l && r) return root;\n    return l || r;\n}"
    },
    functionName: "lowestCommonAncestor",
    hints: [
      "LCA is the deepest node that has both target nodes as descendants.",
      "Recursively search the left and right subtrees for nodes p and q.",
      "If left search finds a node and right search also finds a node, the current node is their lowest common ancestor."
    ],
    testCases: [
      { input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 1], expected: 3, inputString: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1" }
    ]
  },

  // ==================== 12. BINARY SEARCH TREE ====================
  {
    id: "search-in-bst",
    title: "Search in BST",
    difficulty: "Easy",
    topicId: "bst",
    tags: ["BST"],
    description: "Find the node in the BST that the node's value equals val and return the subtree rooted with that node.",
    examples: [{ id: 1, input: "root = [4,2,7,1,3], val = 2", output: "[2,1,3]" }],
    constraints: ["Number of nodes is in range [1, 5000]."],
    defaultTemplates: {
      javascript: "function searchBST(root, val) {\n    if (!root || root.val === val) return root;\n    return val < root.val ? searchBST(root.left, val) : searchBST(root.right, val);\n}"
    },
    functionName: "searchBST",
    hints: [
      "In a Binary Search Tree, all nodes to the left of root are smaller, and all nodes to the right are larger.",
      "If target is smaller than current, recursively search the left child.",
      "If target is larger than current, recursively search the right child."
    ],
    testCases: [
      { input: [[4, 2, 7, 1, 3], 2], expected: [2, 1, 3], inputString: "root = [4,2,7,1,3], val = 2" }
    ]
  },
  {
    id: "validate-bst",
    title: "Validate BST",
    difficulty: "Medium",
    topicId: "bst",
    tags: ["BST"],
    description: "Given the root of a binary tree, determine if it is a valid binary search tree (BST).",
    examples: [{ id: 1, input: "root = [2,1,3]", output: "true" }],
    constraints: ["Number of nodes is in range [1, 10^4]."],
    defaultTemplates: {
      javascript: "function isValidBST(root) {\n    const validate = (node, min, max) => {\n        if (!node) return true;\n        if ((min !== null && node.val <= min) || (max !== null && node.val >= max)) return false;\n        return validate(node.left, min, node.val) && validate(node.right, node.val, max);\n    };\n    return validate(root, null, null);\n}"
    },
    functionName: "isValidBST",
    hints: [
      "A common trap is just comparing a node with its immediate children. A node must be larger than all nodes in its left subtree.",
      "Pass min and max boundaries down through recursive calls.",
      "Confirm that node.val lies strictly between these min and max boundaries, then recurse left and right."
    ],
    testCases: [
      { input: [[2, 1, 3]], expected: true, inputString: "root = [2,1,3]" }
    ]
  },
  {
    id: "lowest-common-ancestor-of-bst",
    title: "Lowest Common Ancestor of BST",
    difficulty: "Easy",
    topicId: "bst",
    tags: ["BST"],
    description: "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes.",
    examples: [{ id: 1, input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8", output: "6" }],
    constraints: ["Number of nodes is in range [2, 10^5]."],
    defaultTemplates: {
      javascript: "function lowestCommonAncestorBST(root, p, q) {\n    if (p.val < root.val && q.val < root.val) return lowestCommonAncestorBST(root.left, p, q);\n    if (p.val > root.val && q.val > root.val) return lowestCommonAncestorBST(root.right, p, q);\n    return root;\n}"
    },
    functionName: "lowestCommonAncestorBST",
    hints: [
      "Leverage the BST property to simplify finding the LCA.",
      "If both target nodes are smaller than the current root, the LCA must be in the left subtree.",
      "If both target nodes are larger, search the right subtree. The first node where targets diverge is their LCA."
    ],
    testCases: [
      { input: [[6, 2, 8, 0, 4, 7, 9], 2, 8], expected: 6, inputString: "root = [6,2,8,0,4,7,9], p = 2, q = 8" }
    ]
  },
  {
    id: "kth-smallest-element-in-bst",
    title: "Kth Smallest Element in BST",
    difficulty: "Medium",
    topicId: "bst",
    tags: ["BST"],
    description: "Given the root of a binary search tree, and an integer `k`, return the `k`-th smallest value (1-indexed).",
    examples: [{ id: 1, input: "root = [3,1,4,null,2], k = 1", output: "1" }],
    constraints: ["1 <= k <= n <= 10^4"],
    defaultTemplates: {
      javascript: "function kthSmallest(root, k) {\n    const list = [];\n    const inorder = (node) => {\n        if (!node) return;\n        inorder(node.left);\n        list.push(node.val);\n        inorder(node.right);\n    };\n    inorder(root);\n    return list[k - 1];\n}"
    },
    functionName: "kthSmallest",
    hints: [
      "Inorder traversal of a BST produces node values in perfectly sorted ascending order.",
      "Perform a standard inorder traversal (left child, root, right child).",
      "Return the K-1 indexed element of the collected inorder list."
    ],
    testCases: [
      { input: [[3, 1, 4, null, 2], 1], expected: 1, inputString: "root = [3,1,4,null,2], k = 1" }
    ]
  },
  {
    id: "convert-sorted-array-to-bst",
    title: "Convert Sorted Array to BST",
    difficulty: "Easy",
    topicId: "bst",
    tags: ["BST"],
    description: "Given an integer array `nums` where the elements are sorted in ascending order, convert it to a height-balanced BST.",
    examples: [{ id: 1, input: "nums = [-10,-3,0,5,9]", output: "[0,-3,9,-10,null,5]" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function sortedArrayToBST(nums) {\n    if (nums.length === 0) return null;\n    const helper = (l, r) => {\n        if (l > r) return null;\n        let mid = Math.floor((l + r) / 2);\n        let root = { val: nums[mid] };\n        root.left = helper(l, mid - 1);\n        root.right = helper(mid + 1, r);\n        return root;\n    };\n    return helper(0, nums.length - 1);\n}"
    },
    functionName: "sortedArrayToBST",
    hints: [
      "To build a height-balanced BST, the root must be the middle element of the sorted list.",
      "The left child will be constructed from the left half of the array, and the right child from the right half.",
      "Recurse using indices to divide the array without creating expensive slices."
    ],
    testCases: [
      { input: [[-10, -3, 0, 5, 9]], expected: [0, -3, 9, -10, null, 5], inputString: "nums = [-10,-3,0,5,9]" }
    ]
  },

  // ==================== 13. HEAP / PRIORITY QUEUE ====================
  {
    id: "kth-largest-element-in-an-array",
    title: "Kth Largest Element in an Array",
    difficulty: "Medium",
    topicId: "heap-priority-queue",
    tags: ["Heap"],
    description: "Given an integer array `nums` and an integer `k`, return the `k`-th largest element in the array.",
    examples: [{ id: 1, input: "nums = [3,2,1,5,6,4], k = 2", output: "5" }],
    constraints: ["1 <= k <= nums.length <= 10^5"],
    defaultTemplates: {
      javascript: "function findKthLargest(nums, k) {\n    nums.sort((a,b) => b - a);\n    return nums[k - 1];\n}"
    },
    functionName: "findKthLargest",
    hints: [
      "Sorting is O(N log N). Can we achieve O(N log K) using a Min-Heap?",
      "Push elements onto a Min-Heap of capacity k.",
      "If the heap size exceeds k, pop the smallest element. At the end, the root of the Min-Heap is the Kth largest element."
    ],
    testCases: [
      { input: [[3, 2, 1, 5, 6, 4], 2], expected: 5, inputString: "nums = [3,2,1,5,6,4], k = 2" }
    ]
  },
  {
    id: "find-median-from-data-stream",
    title: "Find Median from Data Stream",
    difficulty: "Hard",
    topicId: "heap-priority-queue",
    tags: ["Heap"],
    description: "Design a data structure that supports adding integers and finding the median of current data.",
    examples: [{ id: 1, input: "MedianFinder ops", output: "median found" }],
    constraints: ["There will be at most 5 * 10^4 calls."],
    defaultTemplates: {
      javascript: "class MedianFinder {\n    constructor() {\n        this.nums = [];\n    }\n    addNum(num) {\n        let l = 0, r = this.nums.length - 1;\n        while (l <= r) {\n            let mid = Math.floor((l + r) / 2);\n            if (this.nums[mid] < num) l = mid + 1; else r = mid - 1;\n        }\n        this.nums.splice(l, 0, num);\n    }\n    findMedian() {\n        let mid = Math.floor(this.nums.length / 2);\n        return this.nums.length % 2 !== 0 ? this.nums[mid] : (this.nums[mid - 1] + this.nums[mid]) / 2;\n    }\n}"
    },
    functionName: "MedianFinder",
    hints: [
      "To find the median in O(1) time, we need to balance incoming numbers between two halves.",
      "Use two heaps: a Max-Heap for the smaller half of numbers and a Min-Heap for the larger half.",
      "Ensure the size difference between the two heaps is at most 1."
    ],
    testCases: [
      { input: [["addNum", "addNum", "findMedian", "addNum", "findMedian"], [1, 2, null, 3, null]], expected: [null, null, 1.5, null, 2.0], inputString: "MedianFinder operations" }
    ]
  },
  {
    id: "merge-k-sorted-lists",
    title: "Merge k Sorted Lists",
    difficulty: "Hard",
    topicId: "heap-priority-queue",
    tags: ["Heap"],
    description: "Merge k sorted linked-lists and return it as one sorted list.",
    examples: [{ id: 1, input: "lists = [[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]" }],
    constraints: ["k == lists.length"],
    defaultTemplates: {
      javascript: "function mergeKLists(lists) {\n    const flat = [];\n    for(const l of lists) {\n        let curr = l;\n        while(curr) {\n            flat.push(curr.val);\n            curr = curr.next;\n        }\n    }\n    flat.sort((a,b) => a - b);\n    return flat;\n}"
    },
    functionName: "mergeKLists",
    hints: [
      "This is an extension of merging two sorted lists.",
      "Use a Min-Heap to compare the heads of all k lists in O(log k) time.",
      "Pop the smallest head, append it to the result list, and push its next node back onto the heap."
    ],
    testCases: [
      { input: [[[1, 4, 5], [1, 3, 4], [2, 6]]], expected: [1, 1, 2, 3, 4, 4, 5, 6], inputString: "lists = [[1,4,5],[1,3,4],[2,6]]" }
    ]
  },
  {
    id: "last-stone-weight",
    title: "Last Stone Weight",
    difficulty: "Easy",
    topicId: "heap-priority-queue",
    tags: ["Heap"],
    description: "At each turn, we choose the heaviest two stones and smash them. Return the weight of the last stone.",
    examples: [{ id: 1, input: "stones = [2,7,4,1,8,1]", output: "1" }],
    constraints: ["1 <= stones.length <= 30"],
    defaultTemplates: {
      javascript: "function lastStoneWeight(stones) {\n    while(stones.length > 1) {\n        stones.sort((a,b) => a - b);\n        const s1 = stones.pop();\n        const s2 = stones.pop();\n        if (s1 !== s2) stones.push(s1 - s2);\n    }\n    return stones.length === 1 ? stones[0] : 0;\n}"
    },
    functionName: "lastStoneWeight",
    hints: [
      "We always smash the heaviest two stones.",
      "Use a Max-Heap (or sort in ascending order at each step) to access the two largest stones in O(1) time.",
      "Push the difference back onto the heap if they are not identical, and repeat until at most one stone remains."
    ],
    testCases: [
      { input: [[2, 7, 4, 1, 8, 1]], expected: 1, inputString: "stones = [2,7,4,1,8,1]" }
    ]
  },

  // ==================== 14. GREEDY ====================
  {
    id: "assign-cookies",
    title: "Assign Cookies",
    difficulty: "Easy",
    topicId: "greedy",
    tags: ["Greedy"],
    description: "Assign cookies to children such that you satisfy the maximum number of children.",
    examples: [{ id: 1, input: "g = [1,2,3], s = [1,1]", output: "1" }],
    constraints: ["g.length <= 3 * 10^4"],
    defaultTemplates: {
      javascript: "function findContentChildren(g, s) {\n    g.sort((a,b) => a - b);\n    s.sort((a,b) => a - b);\n    let child = 0, cookie = 0;\n    while(child < g.length && cookie < s.length) {\n        if (s[cookie] >= g[child]) child++;\n        cookie++;\n    }\n    return child;\n}"
    },
    functionName: "findContentChildren",
    hints: [
      "To satisfy the maximum number of children, match children with the smallest cookies that satisfy them.",
      "Sort both arrays: child greed factor and cookie sizes.",
      "Iterate over both lists using two pointers, advancing the children pointer only when a child is satisfied."
    ],
    testCases: [
      { input: [[1, 2, 3], [1, 1]], expected: 1, inputString: "g = [1,2,3], s = [1,1]" }
    ]
  },
  {
    id: "jump-game",
    title: "Jump Game",
    difficulty: "Medium",
    topicId: "greedy",
    tags: ["Greedy"],
    description: "Determine if you are able to reach the last index starting from the first position.",
    examples: [{ id: 1, input: "nums = [2,3,1,1,4]", output: "true" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function canJump(nums) {\n    let goal = nums.length - 1;\n    for(let i=nums.length-2; i>=0; i--) {\n        if (i + nums[i] >= goal) goal = i;\n    }\n    return goal === 0;\n}"
    },
    functionName: "canJump",
    hints: [
      "Work backwards from the final destination.",
      "Maintain a goal index representing the leftmost position from which we can reach the end.",
      "If index i + nums[i] >= goal, update the goal index to i. At the end, check if goal reaches index 0."
    ],
    testCases: [
      { input: [[2, 3, 1, 1, 4]], expected: true, inputString: "nums = [2,3,1,1,4]" }
    ]
  },
  {
    id: "jump-game-ii",
    title: "Jump Game II",
    difficulty: "Medium",
    topicId: "greedy",
    tags: ["Greedy"],
    description: "Return the minimum number of jumps to reach the last index.",
    examples: [{ id: 1, input: "nums = [2,3,1,1,4]", output: "2" }],
    constraints: ["1 <= nums.length <= 10^4"],
    defaultTemplates: {
      javascript: "function jump(nums) {\n    let jumps = 0, currEnd = 0, currFarthest = 0;\n    for(let i=0; i<nums.length-1; i++) {\n        currFarthest = Math.max(currFarthest, i + nums[i]);\n        if (i === currEnd) {\n            jumps++;\n            currEnd = currFarthest;\n        }\n    }\n    return jumps;\n}"
    },
    functionName: "jump",
    hints: [
      "Use BFS-like reasoning inside a single pass.",
      "Maintain the farthest index we can reach with the current number of jumps.",
      "When index reaches the current jump boundary, increment jumps and update the boundary to the farthest index."
    ],
    testCases: [
      { input: [[2, 3, 1, 1, 4]], expected: 2, inputString: "nums = [2,3,1,1,4]" }
    ]
  },
  {
    id: "gas-station",
    title: "Gas Station",
    difficulty: "Medium",
    topicId: "greedy",
    tags: ["Greedy"],
    description: "Return the starting gas station's index if you can travel around the circuit once.",
    examples: [{ id: 1, input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]", output: "3" }],
    constraints: ["n == gas.length == cost.length"],
    defaultTemplates: {
      javascript: "function canCompleteCircuit(gas, cost) {\n    let totalGas = 0, totalCost = 0, tank = 0, start = 0;\n    for (let i = 0; i < gas.length; i++) {\n        totalGas += gas[i];\n        totalCost += cost[i];\n        tank += gas[i] - cost[i];\n        if (tank < 0) {\n            start = i + 1;\n            tank = 0;\n        }\n    }\n    return totalGas >= totalCost ? start : -1;\n}"
    },
    functionName: "canCompleteCircuit",
    hints: [
      "If the total sum of gas is less than the total sum of cost, a solution is mathematically impossible (returns -1).",
      "Greedily track your current gas tank balance starting at index 0.",
      "If the tank drops below zero, reset start station to the next index and clear the tank."
    ],
    testCases: [
      { input: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], expected: 3, inputString: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]" }
    ]
  },
  {
    id: "partition-labels",
    title: "Partition Labels",
    difficulty: "Medium",
    topicId: "greedy",
    tags: ["Greedy"],
    description: "Partition the string `s` into as many parts as possible so that each letter appears in at most one part.",
    examples: [{ id: 1, input: "s = \"ababcbacadefegdehijhklij\"", output: "[9,7,8]" }],
    constraints: ["1 <= s.length <= 500"],
    defaultTemplates: {
      javascript: "function partitionLabels(s) {\n    const last = {};\n    for(let i=0; i<s.length; i++) last[s[i]] = i;\n    let anchor = 0, j = 0, res = [];\n    for(let i=0; i<s.length; i++) {\n        j = Math.max(j, last[s[i]]);\n        if (i === j) {\n            res.push(i - anchor + 1);\n            anchor = i + 1;\n        }\n    }\n    return res;\n}"
    },
    functionName: "partitionLabels",
    hints: [
      "To partition letters properly, any letter in a chunk must not exist outside of it.",
      "Precalculate the last occurrence index of every character in the string.",
      "Iterate over the string and keep track of the maximum 'last occurrence' index among all characters encountered in the current chunk."
    ],
    testCases: [
      { input: ["ababcbacadefegdehijhklij"], expected: [9, 7, 8], inputString: "s = \"ababcbacadefegdehijhklij\"" }
    ]
  },
  {
    id: "non-overlapping-intervals",
    title: "Non-overlapping Intervals",
    difficulty: "Medium",
    topicId: "greedy",
    tags: ["Greedy"],
    description: "Return the minimum number of intervals you need to remove to make the rest non-overlapping.",
    examples: [{ id: 1, input: "intervals = [[1,2],[2,3],[3,4],[1,3]]", output: "1" }],
    constraints: ["1 <= intervals.length <= 10^5"],
    defaultTemplates: {
      javascript: "function eraseOverlapIntervals(intervals) {\n    if (intervals.length === 0) return 0;\n    intervals.sort((a,b) => a[1] - b[1]);\n    let end = intervals[0][1], count = 0;\n    for(let i=1; i<intervals.length; i++) {\n        if (intervals[i][0] < end) count++; else end = intervals[i][1];\n    }\n    return count;\n}"
    },
    functionName: "eraseOverlapIntervals",
    hints: [
      "This problem is identical to finding the maximum number of mutually non-overlapping intervals.",
      "Sort intervals by their end times in ascending order.",
      "Select the first interval, and greedily pick the next interval whose start time is >= the end time of the previous selection."
    ],
    testCases: [
      { input: [[[1, 2], [2, 3], [3, 4], [1, 3]]], expected: 1, inputString: "intervals = [[1,2],[2,3],[3,4],[1,3]]" }
    ]
  },

  // ==================== 15. GRAPHS ====================
  {
    id: "find-if-path-exists-in-graph",
    title: "Find if Path Exists in Graph",
    difficulty: "Easy",
    topicId: "graphs",
    tags: ["Graphs"],
    description: "Given `n` nodes, a list of `edges`, and a `source` and `destination`, return `true` if there is a path.",
    examples: [{ id: 1, input: "n = 3, edges = [[0,1],[1,2]], source = 0, destination = 2", output: "true" }],
    constraints: ["1 <= n <= 2 * 10^5"],
    defaultTemplates: {
      javascript: "function validPath(n, edges, source, destination) {\n    const adj = Array(n).fill().map(() => []);\n    for (const [u, v] of edges) {\n        adj[u].push(v); adj[v].push(u);\n    }\n    const visited = new Set([source]), q = [source];\n    while(q.length > 0) {\n        const curr = q.shift();\n        if (curr === destination) return true;\n        for (const neighbor of adj[curr]) {\n            if (!visited.has(neighbor)) {\n                visited.add(neighbor);\n                q.push(neighbor);\n            }\n        }\n    }\n    return false;\n}"
    },
    functionName: "validPath",
    hints: [
      "Build an adjacency list from the undirected edges list first.",
      "Perform a standard search traversal (BFS or DFS) starting from the source.",
      "Maintain a visited set to avoid getting trapped in cycles and abort if you reach the destination."
    ],
    testCases: [
      { input: [3, [[0, 1], [1, 2]], 0, 2], expected: true, inputString: "n = 3, edges = [[0,1],[1,2]], source = 0, destination = 2" }
    ]
  },
  {
    id: "number-of-islands",
    title: "Number of Islands",
    difficulty: "Medium",
    topicId: "graphs",
    tags: ["Graphs"],
    description: "Given an `m x n` 2D binary grid representing land ('1') and water ('0'), return the number of islands.",
    examples: [{ id: 1, input: "grid = [[\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\"],[\"0\",\"0\",\"0\"]]", output: "1" }],
    constraints: ["m == grid.length"],
    defaultTemplates: {
      javascript: "function numIslands(grid) {\n    let count = 0;\n    const dfs = (r, c) => {\n        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] === '0') return;\n        grid[r][c] = '0';\n        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);\n    };\n    for(let r=0; r<grid.length; r++) {\n        for(let c=0; c<grid[0].length; c++) {\n            if (grid[r][c] === '1') {\n                count++;\n                dfs(r, c);\n            }\n        }\n    }\n    return count;\n}"
    },
    functionName: "numIslands",
    hints: [
      "We want to count connected components of '1's in a grid.",
      "When encountering a '1', trigger a grid traversal (DFS or BFS) to visit all adjacent land cells.",
      "Sink visited land by modifying grid values to '0' to avoid double-counting."
    ],
    testCases: [
      { input: [[["1", "1", "0"], ["1", "1", "0"], ["0", "0", "0"]]], expected: 1, inputString: "grid = 3x3 simple land" }
    ]
  },
  {
    id: "clone-graph",
    title: "Clone Graph",
    difficulty: "Medium",
    topicId: "graphs",
    tags: ["Graphs"],
    description: "Return a deep copy (clone) of the connected undirected graph.",
    examples: [{ id: 1, input: "adjList = [[2,4],[1,3]]", output: "cloned successfully" }],
    constraints: ["The number of nodes in the graph is between 0 and 100."],
    defaultTemplates: {
      javascript: "function cloneGraph(node) {\n    const map = new Map();\n    const dfs = (n) => {\n        if (!n) return null;\n        if (map.has(n.val)) return map.get(n.val);\n        const clone = { val: n.val, neighbors: [] };\n        map.set(n.val, clone);\n        for (const neighbor of n.neighbors) {\n            clone.neighbors.push(dfs(neighbor));\n        }\n        return clone;\n    };\n    return dfs(node) ? 'cloned successfully' : null;\n}"
    },
    functionName: "cloneGraph",
    hints: [
      "A deep clone means copy all node references, not just node values.",
      "Use a hash map to map original nodes to their cloned node counterparts.",
      "Perform a DFS or BFS to traverse the graph, creating clones and linking neighbors."
    ],
    testCases: [
      { input: [[2, 4]], expected: "cloned successfully", inputString: "node 1 with adjacent 2 and 4" }
    ]
  },
  {
    id: "course-schedule",
    title: "Course Schedule",
    difficulty: "Medium",
    topicId: "graphs",
    tags: ["Graphs"],
    description: "Return `true` if you can finish all courses given prerequisite links, otherwise return `false`.",
    examples: [{ id: 1, input: "numCourses = 2, prerequisites = [[1,0]]", output: "true" }],
    constraints: ["1 <= numCourses <= 2000"],
    defaultTemplates: {
      javascript: "function canFinish(numCourses, prerequisites) {\n    const adj = Array(numCourses).fill().map(() => []);\n    const inDegree = Array(numCourses).fill(0);\n    for (const [u, v] of prerequisites) {\n        adj[v].push(u);\n        inDegree[u]++;\n    }\n    const q = [];\n    for(let i=0; i<numCourses; i++) if (inDegree[i] === 0) q.push(i);\n    let count = 0;\n    while(q.length > 0) {\n        const curr = q.shift();\n        count++;\n        for (const neighbor of adj[curr]) {\n            if (--inDegree[neighbor] === 0) q.push(neighbor);\n        }\n    }\n    return count === numCourses;\n}"
    },
    functionName: "canFinish",
    hints: [
      "This problem is equivalent to checking if a directed graph contains any cycle.",
      "Can we use topological sort (Kahn's Algorithm)?",
      "Calculate the in-degree of all nodes and run a BFS, removing nodes with 0 in-degree. Check if all nodes are processed."
    ],
    testCases: [
      { input: [2, [[1, 0]]], expected: true, inputString: "numCourses = 2, prerequisites = [[1,0]]" }
    ]
  },
  {
    id: "pacific-atlantic-water-flow",
    title: "Pacific Atlantic Water Flow",
    difficulty: "Medium",
    topicId: "graphs",
    tags: ["Graphs"],
    description: "Find the list of grid coordinates where water can flow to both the Pacific and Atlantic oceans.",
    examples: [{ id: 1, input: "heights = [[1,2],[2,1]]", output: "[[0,0],[0,1],[1,0],[1,1]]" }],
    constraints: ["m == heights.length"],
    defaultTemplates: {
      javascript: "function pacificAtlantic(heights) {\n    if (heights.length === 0) return [];\n    const m = heights.length, n = heights[0].length;\n    const pac = Array(m).fill().map(() => Array(n).fill(false));\n    const atl = Array(m).fill().map(() => Array(n).fill(false));\n    const dfs = (r, c, ocean, prevHeight) => {\n        if (r < 0 || r >= m || c < 0 || c >= n || ocean[r][c] || heights[r][c] < prevHeight) return;\n        ocean[r][c] = true;\n        dfs(r + 1, c, ocean, heights[r][c]);\n        dfs(r - 1, c, ocean, heights[r][c]);\n        dfs(r, c + 1, ocean, heights[r][c]);\n        dfs(r, c - 1, ocean, heights[r][c]);\n    };\n    for (let c = 0; c < n; c++) { dfs(0, c, pac, heights[0][c]); dfs(m - 1, c, atl, heights[m - 1][c]); }\n    for (let r = 0; r < m; r++) { dfs(r, 0, pac, heights[r][0]); dfs(r, n - 1, atl, heights[r][n - 1]); }\n    const res = [];\n    for (let r = 0; r < m; r++) {\n        for (let c = 0; c < n; c++) {\n            if (pac[r][c] && atl[r][c]) res.push([r, c]);\n        }\n    }\n    return res;\n}"
    },
    functionName: "pacificAtlantic",
    hints: [
      "Instead of flowing down from each cell, flow up from the ocean borders.",
      "Run a search starting from all cells touching the Pacific Ocean border, marking visited.",
      "Repeat the same from the Atlantic Ocean border. Find the cells visited in both passes."
    ],
    testCases: [
      { input: [[[1, 2], [2, 1]]], expected: [[0, 0], [0, 1], [1, 0], [1, 1]], inputString: "heights = [[1,2],[2,1]]" }
    ]
  },
  {
    id: "rotting-oranges",
    title: "Rotting Oranges",
    difficulty: "Medium",
    topicId: "graphs",
    tags: ["Graphs"],
    description: "Return the minimum number of minutes that must elapse until no cell has a fresh orange.",
    examples: [{ id: 1, input: "grid = [[2,1,1],[1,1,0],[0,1,1]]", output: "4" }],
    constraints: ["m == grid.length"],
    defaultTemplates: {
      javascript: "function orangesRotting(grid) {\n    const m = grid.length, n = grid[0].length;\n    let fresh = 0, mins = 0, q = [];\n    for(let r=0; r<m; r++) {\n        for(let c=0; c<n; c++) {\n            if (grid[r][c] === 2) q.push([r, c]); else if (grid[r][c] === 1) fresh++;\n        }\n    }\n    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];\n    while(q.length > 0 && fresh > 0) {\n        let size = q.length;\n        for(let i=0; i<size; i++) {\n            const [r, c] = q.shift();\n            for (const [dr, dc] of dirs) {\n                const nr = r + dr, nc = c + dc;\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 1) {\n                    grid[nr][nc] = 2;\n                    fresh--;\n                    q.push([nr, nc]);\n                }\n            }\n        }\n        mins++;\n    }\n    return fresh === 0 ? mins : -1;\n}"
    },
    functionName: "orangesRotting",
    hints: [
      "This represents a multi-source Breadth First Search (BFS) problem.",
      "Initialize a queue with the coordinates of all rotten oranges (2) and count fresh ones.",
      "Process layers of the BFS, converting adjacent fresh oranges to rotten and tracking elapsed minutes."
    ],
    testCases: [
      { input: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 4, inputString: "grid = [[2,1,1],[1,1,0],[0,1,1]]" }
    ]
  },

  // ==================== 16. DYNAMIC PROGRAMMING ====================
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    difficulty: "Easy",
    topicId: "dp",
    tags: ["Beginner DP"],
    description: "Calculate in how many distinct ways can you climb to the top of `n` stairs.",
    examples: [{ id: 1, input: "n = 2", output: "2" }],
    constraints: ["1 <= n <= 45"],
    defaultTemplates: {
      javascript: "function climbStairs(n) {\n    if (n < 3) return n;\n    let a = 1, b = 2;\n    for(let i=3; i<=n; i++) {\n        let c = a + b; a = b; b = c;\n    }\n    return b;\n}"
    },
    functionName: "climbStairs",
    hints: [
      "To reach step n, you must take 1 step from step n-1 or 2 steps from step n-2.",
      "Thus, ways(n) = ways(n-1) + ways(n-2). This is exactly the Fibonacci sequence recurrence relation.",
      "Use iteration and two variables to solve in O(N) time and O(1) space."
    ],
    testCases: [
      { input: [2], expected: 2, inputString: "n = 2" },
      { input: [3], expected: 3, inputString: "n = 3" }
    ]
  },
  {
    id: "house-robber",
    title: "House Robber",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Beginner DP"],
    description: "Return the maximum amount of money you can rob tonight without alerting the police.",
    examples: [{ id: 1, input: "nums = [1,2,3,1]", output: "4" }],
    constraints: ["1 <= nums.length <= 100"],
    defaultTemplates: {
      javascript: "function rob(nums) {\n    let rob1 = 0, rob2 = 0;\n    for(const n of nums) {\n        let temp = Math.max(n + rob1, rob2);\n        rob1 = rob2;\n        rob2 = temp;\n    }\n    return rob2;\n}"
    },
    functionName: "rob",
    hints: [
      "At house i, you can either rob it (money = nums[i] + max_profit_up_to_house_i-2) or skip it (money = max_profit_up_to_house_i-1).",
      "Formulate the DP state transition: dp[i] = max(nums[i] + dp[i-2], dp[i-1]).",
      "We only need the last two states, so optimize space to O(1) using two variables."
    ],
    testCases: [
      { input: [[1, 2, 3, 1]], expected: 4, inputString: "nums = [1,2,3,1]" }
    ]
  },
  {
    id: "house-robber-ii",
    title: "House Robber II",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Beginner DP"],
    description: "Rob houses along a street arranged in a circle. Return the maximum money you can rob.",
    examples: [{ id: 1, input: "nums = [2,3,2]", output: "3" }],
    constraints: ["1 <= nums.length <= 100"],
    defaultTemplates: {
      javascript: "function rob2(nums) {\n    if(nums.length === 1) return nums[0];\n    const helper = (arr) => {\n        let r1 = 0, r2 = 0;\n        for (const n of arr) {\n            let temp = Math.max(n + r1, r2);\n            r1 = r2; r2 = temp;\n        }\n        return r2;\n    };\n    return Math.max(helper(nums.slice(0, -1)), helper(nums.slice(1)));\n}"
    },
    functionName: "rob2",
    hints: [
      "Because houses are in a circle, house 0 and house N-1 are adjacent and cannot both be robbed.",
      "Divide the problem into two separate House Robber I subproblems.",
      "The result is the max of: robbing houses 0 to N-2, or robbing houses 1 to N-1."
    ],
    testCases: [
      { input: [[2, 3, 2]], expected: 3, inputString: "nums = [2,3,2]" }
    ]
  },
  {
    id: "min-cost-climbing-stairs",
    title: "Min Cost Climbing Stairs",
    difficulty: "Easy",
    topicId: "dp",
    tags: ["Beginner DP"],
    description: "Return the minimum cost to reach the top of the floor.",
    examples: [{ id: 1, input: "cost = [10,15,20]", output: "15" }],
    constraints: ["2 <= cost.length <= 1000"],
    defaultTemplates: {
      javascript: "function minCostClimbingStairs(cost) {\n    const dp = [...cost];\n    for(let i=2; i<dp.length; i++) {\n        dp[i] += Math.min(dp[i-1], dp[i-2]);\n    }\n    return Math.min(dp[dp.length - 1], dp[dp.length - 2]);\n}"
    },
    functionName: "minCostClimbingStairs",
    hints: [
      "The minimum cost to reach step i is cost[i] + min(cost_to_step_i-1, cost_to_step_i-2).",
      "Work forward to build up the DP table in-place using the input array.",
      "The final answer is the minimum of the cost to reach the last two steps."
    ],
    testCases: [
      { input: [[10, 15, 20]], expected: 15, inputString: "cost = [10,15,20]" }
    ]
  },
  {
    id: "coin-change",
    title: "Coin Change",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Intermediate DP"],
    description: "Return the fewest number of coins that you need to make up that amount.",
    examples: [{ id: 1, input: "coins = [1,2,5], amount = 11", output: "3" }],
    constraints: ["0 <= amount <= 10^4"],
    defaultTemplates: {
      javascript: "function coinChange(coins, amount) {\n    const dp = Array(amount + 1).fill(Infinity);\n    dp[0] = 0;\n    for(let i=1; i<=amount; i++) {\n        for (const coin of coins) {\n            if (i - coin >= 0) dp[i] = Math.min(dp[i], 1 + dp[i - coin]);\n        }\n    }\n    return dp[amount] === Infinity ? -1 : dp[amount];\n}"
    },
    functionName: "coinChange",
    hints: [
      "Use dynamic programming to build up solutions for small amounts.",
      "Let dp[i] represent the minimum coins required to make amount i.",
      "The transition is dp[i] = min(dp[i], 1 + dp[i - coin]) for all coins in coins."
    ],
    testCases: [
      { input: [[1, 2, 5], 11], expected: 3, inputString: "coins = [1,2,5], amount = 11" }
    ]
  },
  {
    id: "longest-increasing-subsequence",
    title: "Longest Increasing Subsequence",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Intermediate DP"],
    description: "Given an integer array `nums`, return the length of the longest strictly increasing subsequence.",
    examples: [{ id: 1, input: "nums = [10,9,2,5,3,7,101,18]", output: "4" }],
    constraints: ["1 <= nums.length <= 2500"],
    defaultTemplates: {
      javascript: "function lengthOfLIS(nums) {\n    const dp = Array(nums.length).fill(1);\n    let max = 1;\n    for(let i=1; i<nums.length; i++) {\n        for(let j=0; j<i; j++) {\n            if (nums[i] > nums[j]) dp[i] = Math.max(dp[i], 1 + dp[j]);\n        }\n        max = Math.max(max, dp[i]);\n    }\n    return max;\n}"
    },
    functionName: "lengthOfLIS",
    hints: [
      "A classic O(N²) DP approach stores the LIS ending at each index i.",
      "The transition is dp[i] = 1 + max(dp[j]) for all j < i where nums[j] < nums[i].",
      "Can we optimize to O(N log N) using binary search? Look up the patience sorting technique."
    ],
    testCases: [
      { input: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4, inputString: "nums = [10,9,2,5,3,7,101,18]" }
    ]
  },
  {
    id: "partition-equal-subset-sum",
    title: "Partition Equal Subset Sum",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Intermediate DP"],
    description: "Find if the array can be partitioned into two subsets such that the sum of elements in both is equal.",
    examples: [{ id: 1, input: "nums = [1,5,11,5]", output: "true" }],
    constraints: ["1 <= nums.length <= 200"],
    defaultTemplates: {
      javascript: "function canPartition(nums) {\n    const total = nums.reduce((a,b) => a + b, 0);\n    if (total % 2 !== 0) return false;\n    const target = total / 2;\n    let dp = new Set([0]);\n    for (const num of nums) {\n        const next = new Set(dp);\n        for (const val of dp) {\n            if (val + num === target) return true;\n            if (val + num < target) next.add(val + num);\n        }\n        dp = next;\n    }\n    return dp.has(target);\n}"
    },
    functionName: "canPartition",
    hints: [
      "The sum of both partitions must be exactly total_sum / 2. If total_sum is odd, partitioning is impossible.",
      "This is equivalent to the 0-1 Knapsack problem.",
      "Use DP (or a Hash Set of reachable sums) to check if we can choose a subset that sums exactly to target."
    ],
    testCases: [
      { input: [[1, 5, 11, 5]], expected: true, inputString: "nums = [1,5,11,5]" }
    ]
  },
  {
    id: "unique-paths",
    title: "Unique Paths",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Intermediate DP"],
    description: "Find the total number of unique paths to reach the bottom-right corner of an `m x n` grid.",
    examples: [{ id: 1, input: "m = 3, n = 7", output: "28" }],
    constraints: ["m, n <= 100"],
    defaultTemplates: {
      javascript: "function uniquePaths(m, n) {\n    let row = Array(n).fill(1);\n    for(let i=0; i<m-1; i++) {\n        const nextRow = Array(n).fill(1);\n        for(let j=n-2; j>=0; j--) {\n            nextRow[j] = nextRow[j+1] + row[j];\n        }\n        row = nextRow;\n    }\n    return row[0];\n}"
    },
    functionName: "uniquePaths",
    hints: [
      "Since we can only move down or right, paths(r, c) = paths(r + 1, c) + paths(r, c + 1).",
      "We can build up the number of paths from the destination cell back to the start cell.",
      "This can be optimized to O(N) space by only keeping track of the previous row values."
    ],
    testCases: [
      { input: [3, 7], expected: 28, inputString: "m = 3, n = 7" }
    ]
  },
  {
    id: "longest-common-subsequence",
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Advanced DP"],
    description: "Given two strings `text1` and `text2`, return the length of their longest common subsequence.",
    examples: [{ id: 1, input: "text1 = \"abcde\", text2 = \"ace\"", output: "3" }],
    constraints: ["1 <= text1.length, text2.length <= 1000"],
    defaultTemplates: {
      javascript: "function longestCommonSubsequence(text1, text2) {\n    const m = text1.length, n = text2.length;\n    const dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));\n    for(let i=1; i<=m; i++) {\n        for(let j=1; j<=n; j++) {\n            if (text1[i-1] === text2[j-1]) {\n                dp[i][j] = 1 + dp[i-1][j-1];\n            } else {\n                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);\n            }\n        }\n    }\n    return dp[m][n];\n}"
    },
    functionName: "longestCommonSubsequence",
    hints: [
      "Create a 2D grid dp[i][j] representing the LCS between prefixes text1[0...i] and text2[0...j].",
      "If characters text1[i] and text2[j] match, then dp[i][j] = 1 + dp[i-1][j-1].",
      "If they do not match, then dp[i][j] = max(dp[i-1][j], dp[i][j-1])."
    ],
    testCases: [
      { input: ["abcde", "ace"], expected: 3, inputString: "text1 = \"abcde\", text2 = \"ace\"" }
    ]
  },
  {
    id: "edit-distance",
    title: "Edit Distance",
    difficulty: "Hard",
    topicId: "dp",
    tags: ["Advanced DP"],
    description: "Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`.",
    examples: [{ id: 1, input: "word1 = \"horse\", word2 = \"ros\"", output: "3" }],
    constraints: ["0 <= word1.length, word2.length <= 500"],
    defaultTemplates: {
      javascript: "function minDistance(word1, word2) {\n    const m = word1.length, n = word2.length;\n    const dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));\n    for (let i = 0; i <= m; i++) dp[i][0] = i;\n    for (let j = 0; j <= n; j++) dp[0][j] = j;\n    for (let i = 1; i <= m; i++) {\n        for (let j = 1; j <= n; j++) {\n            if (word1[i - 1] === word2[j - 1]) {\n                dp[i][j] = dp[i - 1][j - 1];\n            } else {\n                dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);\n            }\n        }\n    }\n    return dp[m][n];\n}"
    },
    functionName: "minDistance",
    hints: [
      "Let dp[i][j] represent the minimum operations to convert word1[0...i-1] to word2[0...j-1].",
      "If character word1[i-1] === word2[j-1], no edit is required and dp[i][j] = dp[i-1][j-1].",
      "Otherwise, consider three transitions (insert, delete, replace) and pick the minimum of 1 + min(dp[i][j-1], dp[i-1][j], dp[i-1][j-1])."
    ],
    testCases: [
      { input: ["horse", "ros"], expected: 3, inputString: "word1 = \"horse\", word2 = \"ros\"" }
    ]
  },
  {
    id: "decode-ways",
    title: "Decode Ways",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Advanced DP"],
    description: "Given a string `s` containing only digits, return the number of ways to decode it.",
    examples: [{ id: 1, input: "s = \"12\"", output: "2" }],
    constraints: ["1 <= s.length <= 100"],
    defaultTemplates: {
      javascript: "function numDecodings(s) {\n    if (s[0] === '0') return 0;\n    const dp = Array(s.length + 1).fill(0);\n    dp[0] = 1; dp[1] = 1;\n    for(let i=2; i<=s.length; i++) {\n        const one = Number(s.substring(i - 1, i));\n        const two = Number(s.substring(i - 2, i));\n        if (one >= 1 && one <= 9) dp[i] += dp[i - 1];\n        if (two >= 10 && two <= 26) dp[i] += dp[i - 2];\n    }\n    return dp[s.length];\n}"
    },
    functionName: "numDecodings",
    hints: [
      "This is a Fibonacci-like problem with branching constraints.",
      "For index i, check if the single character s[i-1] is a valid code (1-9), and check if the dual-character s[i-2...i-1] is a valid code (10-26).",
      "Accumulate ways if these combinations are valid. Watch out for leading 0s."
    ],
    testCases: [
      { input: ["12"], expected: 2, inputString: "s = \"12\"" }
    ]
  },
  {
    id: "word-break",
    title: "Word Break",
    difficulty: "Medium",
    topicId: "dp",
    tags: ["Advanced DP"],
    description: "Given a string `s` and a dictionary of strings `wordDict`, return `true` if `s` can be segmented into a space-separated sequence.",
    examples: [{ id: 1, input: "s = \"leetcode\", wordDict = [\"leet\",\"code\"]", output: "true" }],
    constraints: ["1 <= s.length <= 300"],
    defaultTemplates: {
      javascript: "function wordBreak(s, wordDict) {\n    const set = new Set(wordDict);\n    const dp = Array(s.length + 1).fill(false);\n    dp[0] = true;\n    for(let i=1; i<=s.length; i++) {\n        for(let j=0; j<i; j++) {\n            if (dp[j] && set.has(s.substring(j, i))) {\n                dp[i] = true;\n                break;\n            }\n        }\n    }\n    return dp[s.length];\n}"
    },
    functionName: "wordBreak",
    hints: [
      "Let dp[i] represent if s[0...i-1] can be segmented into words.",
      "The transition is dp[i] = true if dp[j] is true AND the substring s[j...i-1] exists in the dictionary for some j < i.",
      "Use a Set for the word dictionary to query substring presence in O(1) time."
    ],
    testCases: [
      { input: ["leetcode", ["leet", "code"]], expected: true, inputString: "s = \"leetcode\", wordDict = [\"leet\",\"code\"]" }
    ]
  },

  // ==================== 17. BIT MANIPULATION ====================
  {
    id: "single-number",
    title: "Single Number",
    difficulty: "Easy",
    topicId: "bit-manipulation",
    tags: ["Bit Manipulation"],
    description: "Given a non-empty array of integers `nums`, every element appears twice except for one. Find that single one.",
    examples: [{ id: 1, input: "nums = [2,2,1]", output: "1" }],
    constraints: ["1 <= nums.length <= 3 * 10^4"],
    defaultTemplates: {
      javascript: "function singleNumber(nums) {\n    let res = 0;\n    for (const n of nums) res ^= n;\n    return res;\n}"
    },
    functionName: "singleNumber",
    hints: [
      "We want to solve this in O(N) time and O(1) space. Using a hash map would violate the space constraint.",
      "Think about the XOR (^) bitwise operation.",
      "XORing a number with itself returns 0 (X ^ X = 0) and XORing a number with 0 leaves it unchanged. XOR all elements to isolate the single number."
    ],
    testCases: [
      { input: [[2, 2, 1]], expected: 1, inputString: "nums = [2,2,1]" }
    ]
  },
  {
    id: "number-of-1-bits",
    title: "Number of 1 Bits",
    difficulty: "Easy",
    topicId: "bit-manipulation",
    tags: ["Bit Manipulation"],
    description: "Write a function that takes an unsigned integer and returns the number of '1' bits.",
    examples: [{ id: 1, input: "n = 11", output: "3" }],
    constraints: ["The input must be a binary string of length 32."],
    defaultTemplates: {
      javascript: "function hammingWeight(n) {\n    let count = 0;\n    while(n > 0) {\n        n &= (n - 1);\n        count++;\n    }\n    return count;\n}"
    },
    functionName: "hammingWeight",
    hints: [
      "How do we check if the last bit of a number is 1? Bitwise AND: n & 1.",
      "We can repeatedly check the last bit and shift the number to the right (n >>= 1).",
      "Alternatively, use Brian Kernighan's algorithm: n &= (n - 1) always clears the lowest set bit in O(1) time."
    ],
    testCases: [
      { input: [11], expected: 3, inputString: "n = 11" }
    ]
  },
  {
    id: "counting-bits",
    title: "Counting Bits",
    difficulty: "Easy",
    topicId: "bit-manipulation",
    tags: ["Bit Manipulation"],
    description: "Given an integer `n`, return an array `ans` of length `n + 1` such that `ans[i]` is the number of `1`'s.",
    examples: [{ id: 1, input: "n = 2", output: "[0,1,1]" }],
    constraints: ["0 <= n <= 10^5"],
    defaultTemplates: {
      javascript: "function countBits(n) {\n    const dp = Array(n + 1).fill(0);\n    for(let i=1; i<=n; i++) {\n        dp[i] = dp[i >> 1] + (i & 1);\n    }\n    return dp;\n}"
    },
    functionName: "countBits",
    hints: [
      "Can we solve this in O(N) time using DP?",
      "Think about how the number of set bits of i relates to the number of set bits of i / 2.",
      "The number of set bits of i is equal to (set bits of i >> 1) plus (1 if i is odd, else 0)."
    ],
    testCases: [
      { input: [2], expected: [0, 1, 1], inputString: "n = 2" }
    ]
  },
  {
    id: "reverse-bits",
    title: "Reverse Bits",
    difficulty: "Easy",
    topicId: "bit-manipulation",
    tags: ["Bit Manipulation"],
    description: "Reverse bits of a given 32-bit unsigned integer.",
    examples: [{ id: 1, input: "n = 43261596", output: "964176192" }],
    constraints: ["The input must be a 32-bit unsigned integer."],
    defaultTemplates: {
      javascript: "function reverseBits(n) {\n    let res = 0;\n    for(let i=0; i<32; i++) {\n        res = (res << 1) | (n & 1);\n        n >>= 1;\n    }\n    return res >>> 0;\n}"
    },
    functionName: "reverseBits",
    hints: [
      "Loop exactly 32 times to shift all bit positions.",
      "Extract the rightmost bit of the input number (n & 1), append it to the result, and shift the input right.",
      "Use unsigned right shift (>>>) to ensure numbers stay positive."
    ],
    testCases: [
      { input: [43261596], expected: 964176192, inputString: "n = 43261596" }
    ]
  },
  {
    id: "power-of-two",
    title: "Power of Two",
    difficulty: "Easy",
    topicId: "bit-manipulation",
    tags: ["Bit Manipulation"],
    description: "Given an integer `n`, return `true` if it is a power of two. Otherwise, return `false`.",
    examples: [{ id: 1, input: "n = 16", output: "true" }],
    constraints: ["-2^31 <= n <= 2^31 - 1"],
    defaultTemplates: {
      javascript: "function isPowerOfTwo(n) {\n    return n > 0 && (n & (n - 1)) === 0;\n}"
    },
    functionName: "isPowerOfTwo",
    hints: [
      "A power of two in binary representation contains exactly one '1' bit (e.g. 16 = 10000).",
      "Subtracting 1 from a power of two flips all bits after the single '1' bit (e.g. 15 = 01111).",
      "Therefore, a number n is a power of two if n > 0 AND (n & (n - 1)) === 0."
    ],
    testCases: [
      { input: [16], expected: true, inputString: "n = 16" }
    ]
  },

  // ==================== 18. TRIES ====================
  {
    id: "implement-trie",
    title: "Implement Trie (Prefix Tree)",
    difficulty: "Medium",
    topicId: "tries",
    tags: ["Tries"],
    description: "Implement a trie with insert, search, and startsWith methods.",
    examples: [{ id: 1, input: "Trie operations", output: "operations successful" }],
    constraints: ["At most 3 * 10^4 calls will be made in total."],
    defaultTemplates: {
      javascript: "class Trie {\n    constructor() {\n        this.root = {};\n    }\n    insert(word) {\n        let node = this.root;\n        for (const char of word) {\n            if (!node[char]) node[char] = {};\n            node = node[char];\n        }\n        node.isEnd = true;\n    }\n    search(word) {\n        let node = this.root;\n        for (const char of word) {\n            if (!node[char]) return false;\n            node = node[char];\n        }\n        return !!node.isEnd;\n    }\n    startsWith(prefix) {\n        let node = this.root;\n        for (const char of prefix) {\n            if (!node[char]) return false;\n            node = node[char];\n        }\n        return true;\n    }\n}"
    },
    functionName: "Trie",
    hints: [
      "A Trie node should contain links to child nodes representing characters, and a boolean flag indicating if the node represents the end of a word.",
      "Use a nested JS object or map to represent child links.",
      "To search a word, traverse character nodes. If any character node is missing, return false; otherwise, verify the end-of-word boolean flag."
    ],
    testCases: [
      { input: [["insert", "search", "startsWith"], ["apple", "apple", "app"]], expected: [null, true, true], inputString: "Trie operations" }
    ]
  },
  {
    id: "design-add-and-search-words",
    title: "Design Add and Search Words",
    difficulty: "Medium",
    topicId: "tries",
    tags: ["Tries"],
    description: "Design a data structure that supports adding new words and finding if a string matches any previously added string.",
    examples: [{ id: 1, input: "WordDictionary operations", output: "search success" }],
    constraints: ["word contains only lowercase English letters."],
    defaultTemplates: {
      javascript: "class WordDictionary {\n    constructor() {\n        this.root = {};\n    }\n    addWord(word) {\n        let node = this.root;\n        for (const char of word) {\n            if (!node[char]) node[char] = {};\n            node = node[char];\n        }\n        node.isEnd = true;\n    }\n    search(word) {\n        const dfs = (index, node) => {\n            if (!node) return false;\n            if (index === word.length) return !!node.isEnd;\n            const char = word[index];\n            if (char === '.') {\n                for (const key in node) {\n                    if (key !== 'isEnd' && dfs(index + 1, node[key])) return true;\n                }\n                return false;\n            }\n            return dfs(index + 1, node[char]);\n        };\n        return dfs(0, this.root);\n    }\n}"
    },
    functionName: "WordDictionary",
    hints: [
      "Use a Trie data structure to store and organize words.",
      "The '.' wildcard character can match any character. This requires recursive branch exploration.",
      "If s[i] is '.', iterate over all valid child links of the current Trie node and search recursively."
    ],
    testCases: [
      { input: [["addWord", "addWord", "search", "search"], ["bad", "dad", "pad", "bad"]], expected: [null, null, false, true], inputString: "WordDictionary operations" }
    ]
  },
  {
    id: "word-search-ii",
    title: "Word Search II",
    difficulty: "Hard",
    topicId: "tries",
    tags: ["Tries"],
    description: "Given an `m x n` board of characters and a list of strings `words`, return all words on the board.",
    examples: [{ id: 1, input: "board = [[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], words = [\"oath\",\"pea\"]", output: "[\"oath\"]" }],
    constraints: ["m == board.length"],
    defaultTemplates: {
      javascript: "function findWords(board, words) {\n    const buildTrie = () => {\n        const root = {};\n        for (const w of words) {\n            let node = root;\n            for (const char of w) {\n                if (!node[char]) node[char] = {};\n                node = node[char];\n            }\n            node.word = w;\n        }\n        return root;\n    };\n    const root = buildTrie();\n    const res = [];\n    const m = board.length, n = board[0].length;\n    const dfs = (r, c, node) => {\n        const char = board[r][c];\n        if (!node[char]) return;\n        node = node[char];\n        if (node.word) { res.push(node.word); node.word = null; }\n        board[r][c] = '#';\n        if (r > 0) dfs(r - 1, c, node);\n        if (r < m - 1) dfs(r + 1, c, node);\n        if (c > 0) dfs(r, c - 1, node);\n        if (c < n - 1) dfs(r, c + 1, node);\n        board[r][c] = char;\n    };\n    for(let r=0; r<m; r++) {\n        for(let c=0; c<n; c++) dfs(r, c, root);\n    }\n    return res;\n}"
    },
    functionName: "findWords",
    hints: [
      "Instead of searching every word on the board independently, combine the vocabulary into a Trie.",
      "Perform a DFS search from every cell of the board to explore adjacent paths.",
      "Check if paths correspond to active prefixes in the Trie, and stop search branches if a prefix doesn't match."
    ],
    testCases: [
      { input: [[["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], ["oath", "pea", "eat", "rain"]], expected: ["oath", "eat"], inputString: "board = 4x4, words = [\"oath\",\"pea\",\"eat\",\"rain\"]" }
    ]
  },

  // ==================== 19. UNION FIND ====================
  {
    id: "number-of-provinces",
    title: "Number of Provinces",
    difficulty: "Medium",
    topicId: "union-find",
    tags: ["Union Find"],
    description: "Given an `n x n` matrix `isConnected` where `isConnected[i][j] = 1` if node `i` and node `j` are directly connected, return the total number of provinces.",
    examples: [{ id: 1, input: "isConnected = [[1,1,0],[1,1,0],[0,0,1]]", output: "2" }],
    constraints: ["1 <= n <= 200"],
    defaultTemplates: {
      javascript: "function findCircleNum(isConnected) {\n    const n = isConnected.length;\n    const parent = Array(n).fill().map((_, i) => i);\n    let count = n;\n    const find = (i) => {\n        if (parent[i] === i) return i;\n        return parent[i] = find(parent[i]);\n    };\n    const union = (i, j) => {\n        const root1 = find(i);\n        const root2 = find(j);\n        if (root1 !== root2) {\n            parent[root1] = root2;\n            count--;\n        }\n    };\n    for(let i=0; i<n; i++) {\n        for(let j=0; j<n; j++) {\n            if (isConnected[i][j] === 1) union(i, j);\n        }\n    }\n    return count;\n}"
    },
    functionName: "findCircleNum",
    hints: [
      "We want to find the number of connected components in an undirected graph.",
      "Initialize Union-Find parents array, with size = n, where each node is its own parent.",
      "Union adjacent connected nodes together, decrementing the component count whenever a valid union merges two distinct sets."
    ],
    testCases: [
      { input: [[[1, 1, 0], [1, 1, 0], [0, 0, 1]]], expected: 2, inputString: "isConnected = [[1,1,0],[1,1,0],[0,0,1]]" }
    ]
  },
  {
    id: "redundant-connection",
    title: "Redundant Connection",
    difficulty: "Medium",
    topicId: "union-find",
    tags: ["Union Find"],
    description: "Return an edge that can be removed so that the resulting graph is a tree of n nodes.",
    examples: [{ id: 1, input: "edges = [[1,2],[1,3],[2,3]]", output: "[2,3]" }],
    constraints: ["n == edges.length"],
    defaultTemplates: {
      javascript: "function findRedundantConnection(edges) {\n    const n = edges.length;\n    const parent = Array(n + 1).fill().map((_, i) => i);\n    const find = (i) => {\n        if (parent[i] === i) return i;\n        return parent[i] = find(parent[i]);\n    };\n    const union = (i, j) => {\n        const root1 = find(i);\n        const root2 = find(j);\n        if (root1 === root2) return false;\n        parent[root1] = root2;\n        return true;\n    };\n    for (const [u, v] of edges) {\n        if (!union(u, v)) return [u, v];\n    }\n    return [];\n}"
    },
    functionName: "findRedundantConnection",
    hints: [
      "A tree with n nodes must have exactly n-1 edges and contain no cycles.",
      "Use Union-Find to process edges sequentially.",
      "If the roots of the endpoints of an edge are already identical, adding that edge will create a cycle, designating it as the redundant connection."
    ],
    testCases: [
      { input: [[[1, 2], [1, 3], [2, 3]]], expected: [2, 3], inputString: "edges = [[1,2],[1,3],[2,3]]" }
    ]
  },
  {
    id: "accounts-merge",
    title: "Accounts Merge",
    difficulty: "Medium",
    topicId: "union-find",
    tags: ["Union Find"],
    description: "Given a list of accounts where each element `accounts[i]` is a list of strings, merge the accounts.",
    examples: [{ id: 1, input: "accounts = [[\"John\",\"johnsmith@mail.com\"], [\"John\",\"john00@mail.com\"]]", output: "merged" }],
    constraints: ["1 <= accounts.length <= 1000"],
    defaultTemplates: {
      javascript: "function accountsMerge(accounts) {\n    const parent = {};\n    const emailToName = {};\n    const find = (i) => {\n        if (parent[i] === i) return i;\n        return parent[i] = find(parent[i]);\n    };\n    const union = (i, j) => {\n        const root1 = find(i);\n        const root2 = find(j);\n        if (root1 !== root2) parent[root1] = root2;\n    };\n    for (const [name, ...emails] of accounts) {\n        for (const email of emails) {\n            if (!parent[email]) parent[email] = email;\n            emailToName[email] = name;\n            union(emails[0], email);\n        }\n    }\n    const groups = {};\n    for (const email in parent) {\n        const root = find(email);\n        if (!groups[root]) groups[root] = [];\n        groups[root].push(email);\n    }\n    return Object.entries(groups).map(([root, emails]) => {\n        return [emailToName[root], ...emails.sort()];\n    });\n}"
    },
    functionName: "accountsMerge",
    hints: [
      "Emails represent elements that link accounts together.",
      "Use Union-Find to group overlapping emails together. Treat emails as nodes, and union all emails inside each individual account record.",
      "Finally, map merged email components back to their corresponding username, sort them alphabetically, and format the output list."
    ],
    testCases: [
      { input: [[["John", "johnsmith@mail.com", "john_newyork@mail.com"], ["John", "johnsmith@mail.com", "john00@mail.com"], ["Mary", "mary@mail.com"]]], expected: [["John", "john00@mail.com", "john_newyork@mail.com", "johnsmith@mail.com"], ["Mary", "mary@mail.com"]], inputString: "3 accounts" }
    ]
  }
];

export const getProblemsByTopic = (topicId: string) => {
  return PROBLEMS.filter(p => p.topicId === topicId);
};

export const getProblemById = (problemId: string) => {
  return PROBLEMS.find(p => p.id === problemId);
};
