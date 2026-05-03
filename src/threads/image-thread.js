// export const imageWorkerCode = `
// self.onmessage = async function (e) {
//   const imagesUrls = e.data;

//   const promises = Object.values(imagesUrls).map((image) => {
//     return new Promise((resolve, reject) => {

//       const response = await fetch(image.url)

//       if (!response.ok) {
//         throw new Error('Network response failed')
//       }

//       const blob = await response.blob()

//       await self.createImageBitmap(blob);

//       resolve(url);

//       // const img = new Image();
//       // console.log("creating new image")
//       // img.src = image.url;
//       // img.onload = resolve;
//       // img.onerror = reject;
//     });
//   });

//   Promise.all(promises)
//   .then(loadedUrls => {
//       self.postMessage({ status: 'complete', urls: loadedUrls })
//     })
//   .catch(err => {
//     self.postMessage({ status: 'error', message: err.message })
//   })
// };`;

export const imageWorkerCode = `
  self.onmessage = async function (e) {
    const imagesUrls = e.data;

    const promises = Object.values(imagesUrls).map(async(image) => {
      try {
      const newUrl = new URL(image.url, self.location.origin).toString()
      const response = await fetch(newUrl)


      if (!response.ok) {
        throw new Error('Network response failed')
      }

      const blob = await response.blob()

      await self.createImageBitmap(blob);

      return image;
      } catch(err) {
        console.error(err)
      }
    })
  }
`;
