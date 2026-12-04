class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let m = grid.length;
        let n = grid[0].length;
        let queue = [];
        let fresh = 0;
        for (let r = 0; r < m; r++) {
            for (let c = 0; c < n; c++) {
                if (grid[r][c] === 2) {
                    queue.push([r, c])
                } else if (grid[r][c] === 1) {
                    fresh++
                }
            }
        }
        if (fresh === 0) return 0;
        let head = 0;
        let minutes = 0;
        let directions = [[0, 1], [0, -1], [1, 0], [-1, 0]]
        while (head < queue.length && fresh > 0) {
            let size = queue.length - head;
            for (let i = 0; i < size; i++) {
                let [r, c] = queue[head++];
                for (let [dr, dc] of directions) {
                    let nr = dr + r;
                    let nc = dc + c;
                    if (nr < 0 || nc < 0 || nr >= m || nc >= n) continue;
                    if (grid[nr][nc] === 1) {
                        grid[nr][nc] = 2;
                        queue.push([nr, nc]);
                        fresh--
                    }
                }
            }
            minutes++
        }
        return fresh === 0 ? minutes : -1 
     }
}
