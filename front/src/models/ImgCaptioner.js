import { pipeline } from "@huggingface/transformers";

// (Sempre que chamar retorna a mesma instância e não cria nova) - Criando Singleton abaixo

export default class ImageCaptioner {
  static captioner = null;

  static async getCaptioner() {
    console.log("Retornando o captioner");    
    if (this.captioner == null) {
      console.log("Entrou");
      this.captioner = await pipeline(
        "image-to-text",
        "Xenova/vit-gpt2-image-captioning",
        {dtype: 'q8'}
      )
      console.log("Modelo carregado");
    }
    return this.captioner
  }

  static async generateCaption(imgSrc) {
    const captioner = await this.getCaptioner();

    const result = await captioner(imgSrc);

    return result[0].generated_text;
  } 
}