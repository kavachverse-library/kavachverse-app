function detectScript(text){
  if(/[\u11380-\u113FF]/.test(text)) return 'Tulu_Tigalari_Unicode_11380';
  if(/[\u0C80-\u0CFF]/.test(text)) return 'Kannada_Script';
  if(/[\u0900-\u097F]/.test(text)) return 'Devanagari';
  if(/[\u0B80-\u0BFF]/.test(text)) return 'Tamil';
  if(/[\u0C00-\u0C7F]/.test(text)) return 'Telugu';
  return 'Latin';
}
