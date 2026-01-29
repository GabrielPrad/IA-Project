import { useEffect, useState, useRef } from 'react'
import './App.css'
import { generateCaption, translate, convertToAudio } from './models/api';

function App() {

  const [imgSrc, setImgSrc] = useState(null);
  const [caption, setCaption] = useState("<Caption>")
  const [captionPtBr, setCaptionPtBr] = useState("<Legenda>")
  const [audioSrc, setAudioSrc] = useState(null);

  const [captionAudio] = useRef();

  async function addCaption() {
    setCaption("Gerando Legenda...")
    setCaptionPtBr("Traduzindo legenda...")
    const caption = await generateCaption(imgSrc)

    console.log(caption);

    setCaption(caption)

    const captionPtBr = await translate(caption)

    console.log("caption traduzida: ", captionPtBr);

    setCaptionPtBr(captionPtBr[0]["translation_text"])

    const audioEndpoint = await convertToAudio(captionPtBr)
    const audioSrc = 'http://localhost:5000' + audioEndpoint[0]['url']
    setAudioSrc(audioSrc)
  }

  useEffect(()=>{
    if (captionAudio.current && audioSrc) {
      captionAudio.current.pause();
      captionAudio.current.load();
      captionAudio.current.play();
    }
  }, [audioSrc])

  return (
    <>
      <h1>Caption Generator</h1>
      <div className='url-form'>
        <input type="text" onChange={(e) => setImgSrc(e.target.value)} />
        <button onClick={addCaption}>Generate</button>
      </div>
      <div className='captioned-img'>
        <img src={imgSrc} alt="" height={200} width={200} style={{marginBottom: '10px'}} />
        <span>{caption}</span>
        <span>{captionPtBr}</span>
        <audio controls ref={captionAudio}>
          <source src={audioSrc}  />
        </audio>
      </div>
    </>
  )
}

export default App
