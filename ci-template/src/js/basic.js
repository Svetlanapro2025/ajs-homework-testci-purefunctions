export default function getHealth(character) {
  let health = character.health;

  if (health > 50) {
    return 'healthy';
  } else if (health <= 50 && health >= 15) {
    return 'wounded';
  } else {
    return 'critical';
  }
}




/*
общая логика

нужно получить значение здоровья в переменную

дальше написать условие, используя&#x20;

1. Здоровье более 50 - зелёный;
2. Здоровье от 50 и до 15 - жёлтый;
3. Менее 15 - красный.

и выводить исходя из этого - `healthy`, `wounded`, `critical`
*/


/*
export default function sum(items) {
  let result = 0;
  for (const item of items) {
    result += item;
  }
  return result;
}
  */
