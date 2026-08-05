import React, { useState } from 'react';
import { cx } from '../../utils/cx';
import styles from './styles.module.css';
import type { EntgraGeoMapProps, EntgraGeoMarkerTone, EntgraGeoLegendItem } from './types';

const TONE_LABEL: Record<EntgraGeoMarkerTone, string> = {
  accent: 'Online',
  success: 'Active',
  danger: 'Fault',
  warning: 'Warning',
  neutral: 'Other',
};

function deriveLegend(markers: EntgraGeoMapProps['markers']): EntgraGeoLegendItem[] {
  const tones = Array.from(new Set(markers.map((m) => m.tone ?? 'accent')));
  return tones.map((tone) => ({ label: TONE_LABEL[tone], tone }));
}

/**
 * A map panel for location-bound data — outages, plants, field crews. Owns
 * the surrounding chrome (layer toggle, marker legend, selected-location
 * summary card) and leaves the canvas itself to `renderMap`, ready to wire
 * up a real map provider (Leaflet, Mapbox, Google Maps).
 */
export function EntgraGeoMap({
  title,
  layers,
  activeLayer,
  defaultActiveLayer,
  onLayerChange,
  markers,
  selectedMarkerId,
  onSelectMarker,
  legend,
  height = 340,
  renderMap,
  className,
  style,
}: EntgraGeoMapProps) {
  const [internalLayer, setInternalLayer] = useState(defaultActiveLayer ?? layers?.[0]);
  const currentLayer = activeLayer ?? internalLayer;
  const [internalSelected, setInternalSelected] = useState<string | undefined>(undefined);
  const currentSelected = selectedMarkerId ?? internalSelected;
  const selectedMarker = markers.find((m) => m.id === currentSelected);
  const legendItems = legend ?? deriveLegend(markers);

  const selectMarker = (id: string) => {
    if (selectedMarkerId === undefined) setInternalSelected(id);
    onSelectMarker?.(id);
  };

  return (
    <div className={cx(styles.card, className)} style={style}>
      {(title || layers) && (
        <div className={styles.head}>
          {title && <div className={styles.title}>{title}</div>}
          {layers && layers.length > 0 && (
            <div className={styles.layerToggle}>
              {layers.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={cx(styles.layerBtn, l === currentLayer && styles.layerBtnActive)}
                  onClick={() => {
                    if (activeLayer === undefined) setInternalLayer(l);
                    onLayerChange?.(l);
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className={styles.canvas} style={{ height }}>
        {renderMap ? <div className={styles.mapSlot}>{renderMap()}</div> : <div className={styles.placeholder} />}

        {markers.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-label={typeof m.label === 'string' ? m.label : m.id}
            className={cx(styles.marker, styles[`tone-${m.tone ?? 'accent'}`], m.id === currentSelected && styles.markerSelected)}
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
            onClick={() => selectMarker(m.id)}
          />
        ))}

        {legendItems.length > 0 && (
          <div className={styles.legend}>
            {legendItems.map((item, i) => (
              <span key={i} className={styles.legendItem}>
                <span className={cx(styles.legendDot, styles[`tone-${item.tone}`])} />
                {item.label}
              </span>
            ))}
          </div>
        )}

        {selectedMarker && (
          <div className={styles.selectedCard}>
            <div className={styles.selectedTitle}>{selectedMarker.label}</div>
            {selectedMarker.meta && <div className={styles.selectedMeta}>{selectedMarker.meta}</div>}
            {selectedMarker.detail && <div className={styles.selectedDetail}>{selectedMarker.detail}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

export default EntgraGeoMap;
