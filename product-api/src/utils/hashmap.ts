interface HashNode<K, V> { key: K; value: V; next: HashNode<K, V> | null; }

export class HashMap<K, V> {
  private buckets: (HashNode<K, V> | null)[] = new Array(16); // Initial size
  private size = 0;

  private hash(key: K): number {
    let hash = 0;
    const strKey = JSON.stringify(key);
    for (let i = 0; i < strKey.length; i++) {
      hash = (hash * 31 + strKey.charCodeAt(i)) % this.buckets.length;
    }
    return hash;
  }

  put(key: K, value: V): void {
    const index = this.hash(key);
    let node = this.buckets[index];
    while (node) {
      if (node.key === key) { node.value = value; return; }
      node = node.next;
    }
    this.buckets[index] = { key, value, next: this.buckets[index] };
    this.size++;
  }

  get(key: K): V | undefined {
    const index = this.hash(key);
    let node = this.buckets[index];
    while (node) {
      if (node.key === key) return node.value;
      node = node.next;
    }
    return undefined;
  }
}