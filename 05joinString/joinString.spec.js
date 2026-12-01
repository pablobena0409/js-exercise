const values = require('./joinString')

describe('joinStrings-example', () => {
  test('age is 24', () => {
    expect(values.age).toEqual(24);
  });
  test('fullname is Pablo Benavides', () => {
    expect(values.fullname).toEqual('Pablo Benavides');
  });
  test('greeting is put together correctly', () => {
    expect(values.greeting).toEqual('Hello! My name is Pablo Benavides and I am 24 years old.');
  });
});
