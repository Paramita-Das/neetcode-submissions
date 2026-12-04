class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        let m = grid.length;
        let n = grid[0].length;
        let inf = 2147483647;
        let queue = [];
        for (let r = 0; r < m; r++) {
            for (let c = 0; c < n; c++) {
                if (grid[r][c] === 0) {
                    queue.push([r, c]);
                }
            }
        }
        let head = 0;
        let directions = [[0, 1], [0, -1], [1, 0], [-1, 0]]
        while (head < queue.length) {
            let size = queue.length - head;
            for (let i = 0; i < size; i++) {
                let [r, c] = queue[head++];
                for (let [dr, dc] of directions) {
                    let nr = dr + r;
                    let nc = dc + c;
                    if (nr < 0 || nc < 0 || nr >= m || nc >= n) continue;
                    if (grid[nr][nc] === inf) {
                        grid[nr][nc] = grid[r][c] + 1
                        queue.push([nr, nc])
                    }
                }
            }
        }
    }
}
