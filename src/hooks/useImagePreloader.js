import { useState, useEffect } from "react";
// import { imageWorkerCode } from "../threads/image-thread";

function preloadAssets(assetUrlsObjects) {
  // assetUrlsObjects must be key-value pair
  const promises = Object.values(assetUrlsObjects).map((image) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = image.url;
      img.onload = resolve;
      img.onerror = reject;
    });
  });

  return Promise.all(promises);
}

export function useImagePreloader(images) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    preloadAssets(images).then(() => setIsLoading(false));
  }, [images]);

  // useEffect(() => {
  //   const blob = new Blob([imageWorkerCode], {
  //     type: "text/javascript"
  //   });
  //   const worker = new Worker(URL.createObjectURL(blob));

  //   worker.onmessage = (event) => {
  //     console.log("working...");
  //     if (event.data.status === "complete") {
  //       setIsLoading(false);
  //       console.log("done");
  //     } else if (event.data.status === "error") {
  //       console.log(event.data.message);
  //     }

  //     worker.terminate();
  //   };

  //   worker.postMessage(images);
  //   console.log("posted...");

  //   return () => {
  //     worker.terminate();
  //   };
  // }, [images]);

  return { isLoading, images };
}
