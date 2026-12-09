import getHealth from '../basic';

test('should be healthy', () => {
  const result = getHealth({ name: 'Маг', health: 90 });

  expect(result).toBe('healthy');
});

test('should be wounded', () => {
  const result = getHealth({ name: 'Маг', health: 40 });

  expect(result).toBe('wounded');
});

test('should be critical', () => {
  const result = getHealth({ name: 'Лучник', health: 10 });

  expect(result).toBe('critical');
});


