function PasswordStrength(password) {
  let hasUpperCase = false;
  let hasLowerCase = false;
  let hasNumber = false;
  let hasSpecialCharacter = false;
  let hasLength = password.length >= 8;

  for (let i = 0; i < password.length; i++) {
    let ch = password[i];
    if (ch >= "A" && ch <= "Z") {
      hasUpperCase = true;
    }
    if (ch >= "a" && ch <= "z") {
      hasLowerCase = true;
    }
    if (ch >= "0" && ch <= "9") {
      hasNumber = true;
    }
    if ("!@#$%^&*()_+{}|~`\\<>?,./;'[]-=".includes(ch)) {
      hasSpecialCharacter = true;
    }
  }

  let score = 0;
  if (hasLength) {
    score = score + 1;
  }
  if (hasUpperCase) {
    score = score + 1;
  }
  if (hasLowerCase) {
    score = score + 1;
  }
  if (hasNumber) {
    score = score + 1;
  }
  if (hasSpecialCharacter) {
    score = score + 1;
  }

  let strength = "";
  if (score <= 1) {
    strength = "Very Weak";
  } else if (score === 2) {
    strength = "Weak";
  } else if (score === 3) {
    strength = "Medium";
  } else if (score === 4) {
    strength = "Strong";
  } else {
    strength = "Very Strong";
  }

  return {
    score: score,
    strength: strength,
    requirements: {
      length: hasLength,
      uppercase: hasUpperCase,
      lowercase: hasLowerCase,
      number: hasNumber,
      specialCharacter: hasSpecialCharacter,
    },
  };
}

console.log(PasswordStrength("abc"));
console.log(PasswordStrength("Abcdefg1!"));
