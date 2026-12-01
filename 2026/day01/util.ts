export function getCounts(data: string[]): { id: number; count: number }[] {
  const uniqueValues = [...new Set(data)];
  const counts = [];
  for (let value of uniqueValues) {
    counts.push({
      count: data.filter((x) => x == value).length,
      id: Number(value),
    });
  }
  counts.sort((a, b) => b.count - a.count);
  return counts;
}
