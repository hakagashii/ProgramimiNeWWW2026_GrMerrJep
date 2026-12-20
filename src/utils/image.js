// Zvogëlon një foto të zgjedhur nga përdoruesi dhe e kthen si tekst "data URL".
// Fotot origjinale të telefonit janë disa MB dhe nuk nxënë në localStorage (~5 MB),
// prandaj i vizatojmë në një <canvas> më të vogël dhe i ruajmë si JPEG.
export function resizeImage(file, maxSize = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };
      image.onerror = () => reject(new Error('Fotoja nuk mund të lexohet.'));
      image.src = reader.result;
    };

    reader.onerror = () => reject(new Error('Fotoja nuk mund të lexohet.'));
    reader.readAsDataURL(file);
  });
}
