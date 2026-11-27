class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let m = grid.length;
        let n = grid[0].length;
        function dfs(row, col) {
            if (row < 0 || col < 0 || row >= m || col >= n) return;
            if (grid[row][col] === "0") return;
            grid[row][col] = "0";
            dfs(row + 1, col);
            dfs(row - 1, col);
            dfs(row, col + 1);
            dfs(row, col - 1);
        }
        let count = 0;
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (grid[i][j] === "1") {
                    dfs(i, j);
                    count++
                }
            }
        }
        return count
    }
}
