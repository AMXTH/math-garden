export type WidgetProps<V, P = object> = P & { value: V; onChange: (v: V) => void; readOnly?: boolean };
export type FracValue = { parts: number; shaded: number };
