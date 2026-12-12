import React, { useState, useEffect } from 'react';
import { resolveAssetVisual } from '../../utils/assetImages';

/**
 * Displays an asset photo matched to the item name/URL,
 * gracefully falling back to an illustrated icon gradient if the remote URL fails.
 */
export const AssetThumbnail = ({
  asset,
  className = 'w-12 h-12',
  iconSize = 'w-5 h-5',
}) => {
  const visual = resolveAssetVisual(asset || {});
  const initialUrl = asset?.image_url?.trim() || visual.url;

  const [imgSrc, setImgSrc] = useState(initialUrl);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(asset?.image_url?.trim() || visual.url);
    setFailed(false);
  }, [asset?.image_url, visual.url]);

  const Icon = visual.icon;

  if (failed || !imgSrc) {
    return (
      <div
        className={`${className} bg-gradient-to-tr ${visual.gradient} text-white flex items-center justify-center flex-shrink-0`}
      >
        <Icon className={iconSize} />
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={asset?.name || 'Aset'}
      onError={() => {
        if (imgSrc !== visual.url) {
          setImgSrc(visual.url);
        } else {
          setFailed(true);
        }
      }}
      className={`${className} object-cover`}
    />
  );
};
