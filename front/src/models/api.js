import ImageCaptioner from "./ImgCaptioner";

async function generateCaption(imgSrc) {
  await ImageCaptioner.getCaptioner();
  return ImageCaptioner.generateCaption(imgSrc)
}

async function translate(captionEng) {
  return fetch("http://localhost:3000/translate", {
    method: "POST",
    headers: {
      "Content-type": "application/json"
    },
    body: JSON.stringify({"text": captionEng})
  }).then(
    resp => resp.json()
  )
}

async function convertToAudio(captionPtBr) {
  return fetch("http://localhost:5000/text_to_audio", {
    method: "POST",
    headers: {
      "Content-type": "application/json"
    },
    body: JSON.stringify({"text": captionPtBr})
  }).then(
    resp => resp.json()
  )
}

export { generateCaption, translate, convertToAudio }