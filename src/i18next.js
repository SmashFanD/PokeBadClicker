class I18next {
    //Note: Not all language should be stored at once, clear this object when switching language is implemented
    i18n = {}
    constructor() {

    }
    t(path, options = {}) {
      const [fileKey, textKey] = path.split('.');
      let text = this.i18n[fileKey]?.[textKey] || path;
  
      return text.replace(/{{(.*?)}}/g, (match, key) => {
        return options[key] || match;
      });
    }
}

export const i18next = new I18next()