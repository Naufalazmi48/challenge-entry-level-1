export class ImageUtil {
  static loadImages(imagesSource) {
    return new Promise((resolve, reject) => {
      const images = [];
      for (let i = 0; i < imagesSource.length; i++) {
        images.push(new Image());
        images[i].src = imagesSource[i];
        images[i].onload = () => {
          if (images.length === imagesSource.length) {
            resolve(images);
          }
        }
        images[i].onerror = () => {
          reject(new Error("Image failed to load"));
        }
      }
    })
  }
}