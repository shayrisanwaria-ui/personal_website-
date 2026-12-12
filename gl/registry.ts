/** Registry of DOM elements that the WebGL stage mirrors as planes. DOM components register on mount, unregister on unmount. */
export type PlaneItem = {
  uid: number;
  id: string;
  kind: "image";
  el: HTMLElement;
  src: string | null; // null → flat placeholder (Warm White at 10% on Bluebonnet) drawn to a canvas texture
  label: string;
  focal: [number, number];
};

let items: PlaneItem[] = [];
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

let uid = 0;
export const registerPlane = (input: Omit<PlaneItem, "uid">) => {
  const item: PlaneItem = { ...input, uid: ++uid };
  items = [...items, item];
  emit();
  return () => {
    items = items.filter((i) => i !== item);
    emit();
  };
};
export const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};
export const getItems = () => items;
const none: PlaneItem[] = [];
export const getServerItems = () => none;
