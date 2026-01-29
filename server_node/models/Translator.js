class Translator {
  static translator = null;

   static async getTranslator() {
    if (this.translator === null) {
      const { pipeline } = await import("@huggingface/transformers")

      this.translator = await pipeline(
        "translation",
        "Xenova/nllb-200-distilled-600M",
        {dtype: "q8"}
      );
    }
  }

  static translate(textEng) {
    return this.getTranslator().then(
      translator => translator(textEng, {
        src_lang: "eng_Latin",
        tgt_lang: "port_Latin"
      }
      )
    )
  }
}

exports.Translator = Translator