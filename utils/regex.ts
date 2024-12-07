export function InputRegex(f?: 'email' | 'password' | 'text' | 'mongodb_Id') {
  // if (!text) return false
  let regex;
  switch (f) {
    case 'email':
      regex = /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/
      break;
    case 'password':
      regex = /^(?=.*[A-Z].*[A-Z])(?=.*[0-9].*[0-9])(?=.*[a-z].*[a-z]).{8,64}$/ // (?=.*[!@#$&+=,:*_-])
      break;
    case 'text':
      regex = /^[A-Za-z0-9\p{L}À-ú\s:\-~@='+-_,()&\u0621-\u064A]{2,400}$/u
      break;
    case 'mongodb_Id':
      regex = /^[0-9a-fA-F]{24}$/
      break;
    default:
      regex = /.{1,}/
  }
  return regex
}