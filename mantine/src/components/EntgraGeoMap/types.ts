import type { ReactNode } from 'react';
import type { EntgraPassthroughProps } from '../../utils/sharedTypes';

export type EntgraGeoMarkerTone = 'accent' | 'success' | 'danger' | 'warning' | 'neutral';

export interface EntgraGeoMarker {
  id: string;
  label: ReactNode;
  /** Position as a percentage (0-100) of the map container, left/top. */
  x: number;
  y: number;
  /** Marker + legend dot color. @default 'accent' */
  tone?: EntgraGeoMarkerTone;
  /** Small line under the label in the selected-location card (e.g. "Feeder 04 · 33kV"). */
  meta?: ReactNode;
  /** Extra detail line in the selected-location card (e.g. "Load: 86% · Last inspected 12 Feb"). */
  detail?: ReactNode;
}

export interface EntgraGeoLegendItem {
  label: ReactNode;
  tone: EntgraGeoMarkerTone;
}

export interface EntgraGeoMapProps extends EntgraPassthroughProps {
  title?: ReactNode;
  /** Layer toggle segments (e.g. ['Substations', 'Outages', 'Crews']). Omit to hide the toggle. */
  layers?: string[];
  activeLayer?: string;
  defaultActiveLayer?: string;
  onLayerChange?: (layer: string) => void;

  markers: EntgraGeoMarker[];
  selectedMarkerId?: string;
  onSelectMarker?: (id: string) => void;

  /** Legend rows under the map. Auto-derived from the distinct marker `tone`s present when omitted. */
  legend?: EntgraGeoLegendItem[];

  /** Map canvas height in px. @default 340 */
  height?: number;

  /** Renders your real map provider (Leaflet, Mapbox, Google Maps) in place of the placeholder grid. Markers/legend/selected-card chrome render above it. */
  renderMap?: () => ReactNode;
}
