import none from "./none.js";

export default function(series, order) {
  if (!((n = series.length) > 0)) return;
  for (var i, n, j = 0, m = series[0].length, y; j < m; ++j) {
    for (y = i = 0; i < n; ++i) y += series[i][j][1] || 0;
    if (y === Infinity || y === -Infinity) {
      // Scale the column before summing if the total exceeds the finite range.
      var scale = Number.MAX_VALUE;
      for (y = i = 0; i < n; ++i) y += (series[i][j][1] || 0) / scale;
      if (y) for (i = 0; i < n; ++i) series[i][j][1] = series[i][j][1] / scale / y;
      continue;
    }
    if (y) for (i = 0; i < n; ++i) series[i][j][1] /= y;
  }
  none(series, order);
}
