import React, { useEffect, useState } from 'react';
import Lottie from 'react-lottie';

const LottiePlayer = ({ animationData, animationUrl, loop = true, autoplay = true, height = 200, width = 200, style = {} }) => {
  const [loadedData, setLoadedData] = useState(animationData || null);

  useEffect(() => {
    let isMounted = true;
    if (animationUrl && !animationData) {
      fetch(animationUrl)
        .then((res) => res.json())
        .then((json) => {
          if (isMounted) setLoadedData(json);
        })
        .catch(() => {
          if (isMounted) setLoadedData(null);
        });
    }
    return () => {
      isMounted = false;
    };
  }, [animationUrl, animationData]);

  if (!loadedData) return null;

  const options = {
    loop,
    autoplay,
    animationData: loadedData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  return (
    <div style={style}>
      <Lottie options={options} height={height} width={width} />
    </div>
  );
};

export default LottiePlayer;


