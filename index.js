const getInitial = function (name) {
  return name[0] + '.';
};

 export function hideName(name) {
  let lastName = '';

  if (typeof name !== 'string') {
    return ('Input provided is not a valid name.');
  }

  name = name.trim().toUpperCase();

  const maskName = function (namePart) {
    return (
      namePart.slice(0, 2) +
      '*'.repeat(namePart.length - 3) +
      namePart[namePart.length - 1]
    );
  };

  // validate if input is a real name
  if (!name.includes(' ') || /[^\w\s'-]/.test(name) || /\d/.test(name)) {
    return ('Input provided is not a valid name.');
  }

  const parts = name.split(' ');

  let result = '';
  for (let i = 0; i < parts.length - 1; i++) {
    result = result + maskName(parts[i]) + ' ';
  }

  lastName = getInitial(parts[parts.length - 1]);
  result = result + lastName;
  return result;
}

