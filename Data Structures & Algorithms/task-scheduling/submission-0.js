class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {
        let map = new Map();
        for (let task of tasks) {
            map.set(task, (map.get(task) || 0) + 1)
        }
        let heap = new MaxPriorityQueue((item) => item.freq);

        for (let [task, freq] of map.entries()) {
            heap.enqueue({task: task, freq: freq})
        }
        let queue = [];
        let count = 0
        while (!heap.isEmpty() || queue.length) {
            count++;
            if (queue.length && queue[0].availableAt === count) {
                let availableTask = queue.shift()
                heap.enqueue(availableTask)
            }
            if (!heap.isEmpty()) {
                let executedTask = heap.dequeue();  
                executedTask.freq--;
                if (executedTask.freq > 0) {
                    queue.push({...executedTask, availableAt: count + n + 1})
                }
            }
        }
        return count
    }
}
