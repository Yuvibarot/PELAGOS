"""Breadth-first path proposal on a tiny grid. Not a vehicle controller."""

from collections import deque


grid = ["S.......", ".###....", "...#....", "...###..", ".......G"]
start = (0, 0)
goal = (4, 7)
queue = deque([start])
previous = {start: None}
while queue:
    row, column = queue.popleft()
    if (row, column) == goal:
        break
    for d_row, d_column in ((1, 0), (0, 1), (-1, 0), (0, -1)):
        neighbour = (row + d_row, column + d_column)
        n_row, n_column = neighbour
        if not (0 <= n_row < len(grid) and 0 <= n_column < len(grid[0])):
            continue
        if grid[n_row][n_column] == '#' or neighbour in previous:
            continue
        previous[neighbour] = (row, column)
        queue.append(neighbour)

path = []
cursor = goal
while cursor is not None:
    path.append(cursor)
    cursor = previous.get(cursor)
path.reverse()
print("path length:", len(path) - 1 if path and path[0] == start else "no path")
print("path:", path)
print("Boundary: no bathymetry, dynamics, collision assurance, energy model, communications or human authority; not safe for autonomous vehicle operation.")
