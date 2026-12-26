const JPEG = 'image/jpeg'

async function reduire(photo: File, cote: number, qualite: number): Promise<File> {
  try {
    const image = await createImageBitmap(photo)
    const echelle = Math.min(1, cote / Math.max(image.width, image.height))
    const toile = document.createElement('canvas')
    toile.width = Math.round(image.width * echelle)
    toile.height = Math.round(image.height * echelle)
    toile.getContext('2d')!.drawImage(image, 0, 0, toile.width, toile.height)
    image.close()
    const donnees = await new Promise<Blob | null>((fini) =>
      toile.toBlob(fini, JPEG, qualite),
    )
    if (!donnees || donnees.size >= photo.size) return photo
    return new File([donnees], photo.name.replace(/\.\w+$/, '') + '.jpg', { type: JPEG })
  } catch {
    // Format que ce navigateur ne sait pas lire : la photo part telle quelle.
    return photo
  }
}

/** 1600 px suffisent pour juger d'une panne, et cinq photos tiennent dans un seul envoi. */
export async function reduirePhotos(photos: File[]): Promise<File[]> {
  const reduites: File[] = []
  // Une par une : décoder cinq grandes photos à la fois sature la mémoire d'un téléphone.
  for (const photo of photos) reduites.push(await reduire(photo, 1600, 0.75))
  return reduites
}
