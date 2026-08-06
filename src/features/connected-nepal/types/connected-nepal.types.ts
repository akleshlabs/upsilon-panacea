export type MapNodeKind = 'core' | 'hub' | 'product';
export type MapEdgeKind = 'backbone' | 'branch' | 'cross';

export interface MapNode {
  id: string;
  label: string;
  kind: MapNodeKind;
  ecosystem?: string;
  x: number;
  y: number;
  labelDx?: number;
  labelDy?: number;
  anchor?: 'start' | 'middle' | 'end';
}

export interface MapEdge {
  id: string;
  from: string;
  to: string;
  kind: MapEdgeKind;
}